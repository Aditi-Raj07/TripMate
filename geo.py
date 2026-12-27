"""Geo services for TripMate AI — geocoding, routing and nearby places.

Providers (free tiers, no API keys required):
  - Nominatim (OpenStreetMap)  -> geocoding
  - OSRM demo server           -> road/cycle/foot routing
  - Overpass API               -> nearby POIs

The LLM is only used to *extract place names* from itinerary text.
Coordinates always come from Nominatim — never from the model.
"""

import json
import re
import time
import httpx

NOMINATIM_URL = "https://nominatim.openstreetmap.org/search"
OSRM_URL = "https://router.project-osrm.org/route/v1"
OVERPASS_URL = "https://overpass-api.de/api/interpreter"

UA = {"User-Agent": "TripMateAI/1.0 (travel planner; contact: localhost)"}
TIMEOUT = 15

# Simple in-memory geocode cache — place names repeat across requests.
_geocode_cache: dict[str, dict | None] = {}
_last_nominatim = 0.0


def _nominatim_throttle():
    """Nominatim usage policy: max ~1 request/second."""
    global _last_nominatim
    wait = 1.1 - (time.time() - _last_nominatim)
    if wait > 0:
        time.sleep(wait)
    _last_nominatim = time.time()

OSRM_PROFILES = {"driving": "driving", "walking": "walking", "cycling": "cycling"}


def _clean_place_name(name: str) -> str:
    return re.sub(r"\s+", " ", str(name or "")).strip(" .,-")


def extract_places(itinerary_text: str, destination: str, max_places: int = 24) -> list[dict]:
    """Use the existing Groq LLM to pull structured place names out of
    itinerary text. Returns [{name, day, category, note}] — names only,
    no coordinates (those come from Nominatim)."""
    from backend import llm  # reuse the configured ChatGroq instance

    prompt = f"""You extract real-world places from a travel itinerary.

Destination context: {destination or "unknown"}

Itinerary text:
\"\"\"
{str(itinerary_text or "")[:12000]}
\"\"\"

Return ONLY a JSON array (no markdown, no commentary) of up to {max_places} places
that appear in the itinerary, in itinerary order. Each item:
{{"name": "specific place name", "day": 1, "category": "attraction|hotel|restaurant|transport|other", "note": "short context"}}

Rules:
- Use the most specific real name available, preferring official/map names
  (e.g. "Divar Island, Goa" or "Baga Beach" rather than generic descriptions).
- Include the town/region in the name when it helps disambiguate.
- Include hotels, restaurants, attractions, viewpoints, stations mentioned.
- Skip generic words like "hotel", "restaurant", "local cuisine" without a name.
- Day = day number if mentioned, else null.
- If nothing concrete is found, return []."""

    try:
        resp = llm.invoke(prompt)
        text = resp.content if hasattr(resp, "content") else str(resp)
        text = text.strip()
        # Tolerate markdown fences
        text = re.sub(r"^```(?:json)?|```$", "", text, flags=re.MULTILINE).strip()
        m = re.search(r"\[.*\]", text, flags=re.DOTALL)
        places = json.loads(m.group(0) if m else text)
        if not isinstance(places, list):
            return []
        out = []
        for p in places[:max_places]:
            if not isinstance(p, dict):
                continue
            name = _clean_place_name(p.get("name"))
            if not name or len(name) < 3:
                continue
            out.append({
                "name": name,
                "day": p.get("day") if isinstance(p.get("day"), int) else None,
                "category": p.get("category") if p.get("category") in
                    ("attraction", "hotel", "restaurant", "transport", "other") else "other",
                "note": str(p.get("note") or "")[:160],
            })
        return out
    except Exception as e:
        print(f"[geo] place extraction failed: {e}")
        return []


_BAD_TYPES = {"platform", "bus_stop", "station", "halt", "pier"}
_PREFERRED_CLASSES = {"boundary", "place", "leisure", "tourism", "amenity", "natural"}


def _score_result(j: dict) -> int:
    """Higher is better — prefer landmarks/places over transit infrastructure."""
    score = 0
    cls, typ = j.get("class", ""), j.get("type", "")
    if typ in _BAD_TYPES or cls in ("railway", "highway"):
        score -= 10
    if cls in _PREFERRED_CLASSES:
        score += 3
    if typ in ("attraction", "museum", "viewpoint", "beach", "island", "church", "cathedral", "hotel", "restaurant", "cafe", "mall", "marketplace"):
        score += 2
    return score


def _nominatim(q: str) -> dict | None:
    _nominatim_throttle()
    r = httpx.get(
        NOMINATIM_URL,
        params={"q": q, "format": "json", "limit": 5},
        headers=UA,
        timeout=TIMEOUT,
    )
    r.raise_for_status()
    results = r.json()
    if not results:
        return None
    top = max(results, key=_score_result)
    return {
        "lat": float(top["lat"]),
        "lon": float(top["lon"]),
        "display_name": top.get("display_name", q),
    }


def geocode(place_name: str, context: str = "") -> dict | None:
    """Geocode a place via Nominatim with query fallbacks. Cached.
    Returns {lat, lon, display_name}."""
    key = f"{place_name}|{context}".lower()
    if key in _geocode_cache:
        return _geocode_cache[key]

    name = _clean_place_name(place_name)
    ctx = _clean_place_name(context)
    # Try most specific first, then progressively broader queries.
    queries = []
    if ctx:
        queries.append(f"{name}, {ctx}")
    queries.append(name)
    if ctx:
        queries.append(f"{name}, India")
        # Also try each context segment ("Panjim, Goa" -> "Divar Island, Goa")
        for seg in ctx.split(","):
            seg = seg.strip()
            if seg:
                queries.append(f"{name}, {seg}")

    seen = set()
    for q in queries:
        q = q.strip(", ")
        if not q or q in seen:
            continue
        seen.add(q)
        try:
            out = _nominatim(q)
        except Exception as e:
            print(f"[geo] geocode failed for {q!r}: {e}")
            continue
        if out:
            _geocode_cache[key] = out
            return out

    _geocode_cache[key] = None
    return None


def geocode_places(places: list[dict], context: str = "") -> list[dict]:
    """Geocode a list of extracted places; drops duplicates and ones that
    can't be resolved."""
    markers = []
    seen_names = set()
    for p in places:
        nkey = p["name"].strip().lower()
        if nkey in seen_names:
            continue
        seen_names.add(nkey)
        g = geocode(p["name"], context or "")
        if g:
            markers.append({**p, **g})
    return markers


def route(coords: list[list[float]], profile: str = "driving") -> dict:
    """OSRM route. coords = [[lon, lat], ...] in order.
    Returns {distance_km, duration_min, geometry} or raises."""
    profile = OSRM_PROFILES.get(profile, "driving")
    coord_str = ";".join(f"{lon},{lat}" for lon, lat in coords)
    r = httpx.get(
        f"{OSRM_URL}/{profile}/{coord_str}",
        params={"overview": "full", "geometries": "geojson"},
        headers=UA,
        timeout=30,
    )
    r.raise_for_status()
    data = r.json()
    if data.get("code") != "Ok" or not data.get("routes"):
        raise ValueError(f"OSRM returned {data.get('code')}")
    rt = data["routes"][0]
    return {
        "distance_km": round(rt["distance"] / 1000, 1),
        "duration_min": round(rt["duration"] / 60),
        "geometry": rt["geometry"]["coordinates"],  # [[lon,lat],...]
    }


def nearby_places(lat: float, lon: float, radius_m: int = 1500, limit: int = 40) -> list[dict]:
    """Overpass query for POIs around a point: attractions, food, shops, hotels."""
    query = f"""
    [out:json][timeout:20];
    (
      node["tourism"~"attraction|museum|viewpoint|gallery|zoo|theme_park"](around:{radius_m},{lat},{lon});
      node["amenity"~"restaurant|cafe|fast_food|bar|pub"](around:{radius_m},{lat},{lon});
      node["shop"~"mall|souvenir|clothes|electronics|supermarket|marketplace"](around:{radius_m},{lat},{lon});
      node["tourism"="hotel"](around:{radius_m},{lat},{lon});
    );
    out center {limit};
    """
    elements = []
    last_err = None
    for attempt in range(3):
        try:
            r = httpx.post(OVERPASS_URL, data={"data": query}, headers=UA, timeout=30)
            r.raise_for_status()
            elements = r.json().get("elements", [])
            break
        except Exception as e:
            last_err = e
            print(f"[geo] overpass attempt {attempt + 1} failed: {e}")
    if not elements and last_err:
        print(f"[geo] overpass failed: {last_err}")
        return []

    CATEGORY_TAGS = {
        "food": ("amenity", {"restaurant", "cafe", "fast_food", "bar", "pub"}),
        "shopping": ("shop", None),
        "hotel": ("tourism", {"hotel"}),
    }

    out = []
    for el in elements:
        tags = el.get("tags", {})
        name = tags.get("name") or tags.get("name:en")
        if not name:
            continue
        cat = "attraction"
        for c, (k, vals) in CATEGORY_TAGS.items():
            v = tags.get(k)
            if v and (vals is None or v in vals):
                cat = c
                break
        out.append({
            "name": name,
            "lat": el["lat"],
            "lon": el["lon"],
            "category": cat,
            "subtype": tags.get("tourism") or tags.get("amenity") or tags.get("shop") or "",
        })
    # De-dupe by name+rounded coords
    seen, uniq = set(), []
    for p in out:
        k = (p["name"].lower(), round(p["lat"], 3), round(p["lon"], 3))
        if k not in seen:
            seen.add(k)
            uniq.append(p)
    return uniq[:limit]
