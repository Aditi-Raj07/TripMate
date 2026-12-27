from pathlib import Path
import re
import traceback
import uvicorn

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel

from backend import run_travel_agent
from geo import extract_places, geocode_places, route as geo_route, nearby_places
import nest_asyncio
nest_asyncio.apply()

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(
    title="TripMate AI",
    description="LangGraph Multi-Agent Travel Planner with FastAPI Frontend",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"http://(localhost|127\.0\.0\.1)(:\d+)?",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.mount(
    "/static",
    StaticFiles(directory=str(BASE_DIR / "static")),
    name="static"
)


templates = Jinja2Templates(
    directory=str(BASE_DIR / "templates")
)



class TravelRequest(BaseModel):
    message: str
    thread_id: str | None = None


class TripMapRequest(BaseModel):
    itinerary: str
    destination: str = ""


class RouteRequest(BaseModel):
    coordinates: list[list[float]]  # [[lon, lat], ...]
    profile: str = "driving"         # driving | walking | cycling



@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={}
    )


@app.post("/api/travel")
async def travel_planner(request_data: TravelRequest):
    try:
        user_message = request_data.message.strip()

        if not user_message:
            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "error": "Message cannot be empty."
                }
            )

        result = run_travel_agent(
            user_input=user_message,
            thread_id=request_data.thread_id
        )

        return JSONResponse(
            content={
                "success": True,
                "thread_id": result["thread_id"],
                "answer": result["answer"],
                "flight_results": result["flight_results"],
                "hotel_results": result["hotel_results"],
                "itinerary": result["itinerary"],
                "llm_calls": result["llm_calls"],
            }
        )

    except Exception as e:
        print("ERROR:", e)
        traceback.print_exc()

        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "error": str(e)
            }
        )



@app.post("/api/map/trip")
async def trip_map(request_data: TripMapRequest):
    """Extract places from an itinerary (LLM names only) and geocode them
    via Nominatim. Returns ordered markers for the interactive map."""
    try:
        text = (request_data.itinerary or "").strip()
        if not text:
            return JSONResponse(status_code=400, content={"success": False, "error": "Itinerary text is empty."})

        places = extract_places(text, request_data.destination)

        # Drop entries that are just the destination itself (e.g. "Panjim, Goa")
        _STOP = {"the", "in", "at", "of", "a", "an", "and", "trip", "visit"}
        def _tokens(s):
            return {w for w in re.sub(r"[^a-z0-9 ]", " ", (s or "").lower()).split() if w not in _STOP and len(w) > 2}
        dest_tokens = _tokens(request_data.destination)
        places = [
            p for p in places
            if not (_tokens(p["name"]) and _tokens(p["name"]) <= dest_tokens)
        ]

        markers = geocode_places(places, request_data.destination)

        return JSONResponse(content={
            "success": True,
            "destination": request_data.destination,
            "markers": markers,
            "unresolved": [p["name"] for p in places if p["name"] not in {m["name"] for m in markers}],
        })
    except Exception as e:
        print("ERROR /api/map/trip:", e)
        traceback.print_exc()
        return JSONResponse(status_code=500, content={"success": False, "error": str(e)})


@app.post("/api/map/route")
async def trip_route(request_data: RouteRequest):
    """Road route between ordered [lon, lat] points via OSRM."""
    try:
        coords = request_data.coordinates
        if len(coords) < 2:
            return JSONResponse(status_code=400, content={"success": False, "error": "At least two coordinates required."})
        result = geo_route(coords, request_data.profile)
        return JSONResponse(content={"success": True, **result})
    except Exception as e:
        print("ERROR /api/map/route:", e)
        return JSONResponse(status_code=502, content={"success": False, "error": f"Routing failed: {e}"})


@app.get("/api/map/nearby")
async def nearby(lat: float, lon: float, radius: int = 1500):
    """POIs near a point via Overpass (attractions, food, shopping, hotels)."""
    try:
        radius = max(200, min(radius, 5000))
        places = nearby_places(lat, lon, radius)
        return JSONResponse(content={"success": True, "places": places})
    except Exception as e:
        print("ERROR /api/map/nearby:", e)
        return JSONResponse(status_code=502, content={"success": False, "error": f"Nearby lookup failed: {e}"})


@app.get("/health")
async def health_check():
    return {
        "status": "ok",
        "message": "AI Travel Planner API is running"
    }


@app.get("/favicon.ico")
async def favicon():
    return JSONResponse(content={})



if __name__ == "__main__":
    uvicorn.run(
        "app:app",
        host="127.0.0.1",
        port=8000,
        reload=True
    )