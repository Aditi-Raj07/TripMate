// Curated destination data for the public discovery experience.
// Imagery via Unsplash CDN.

const u = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

export const DESTINATIONS = [
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    category: 'Island Escape',
    tagline: 'Whitewashed villages above a sapphire caldera.',
    description:
      'Cliffside sunsets, volcanic beaches and slow Cycladic evenings make Santorini the Aegean\u2019s most romantic escape.',
    image: u('photo-1570077188670-e3a8d69ac5ff'),
    bestSeason: 'May – Oct',
    avgBudget: '\u20B925k – \u20B960k / week',
  },
  {
    id: 'switzerland',
    name: 'Switzerland',
    country: 'Europe',
    category: 'Mountains & Rail',
    tagline: 'Alpine lakes, glacier express and chocolate-box towns.',
    description:
      'Ride panoramic trains between Zurich, Lucerne and Zermatt beneath the Matterhorn — Europe\u2019s grandest rail journey.',
    image: u('photo-1531366936337-7c912a4589a7'),
    bestSeason: 'Jun – Sep',
    avgBudget: '\u20B91.2L – \u20B92L / week',
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    category: 'Beach & Culture',
    tagline: 'Terraced rice fields, surf breaks and jungle villas.',
    description:
      'From Ubud\u2019s temples to Uluwatu\u2019s cliffs, Bali blends surf, spirituality and island warmth at unbeatable value.',
    image: u('photo-1537996194471-e657df975ab4'),
    bestSeason: 'Apr – Oct',
    avgBudget: '\u20B960k – \u20B91.5L / week',
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    category: 'City Break',
    tagline: 'Haussmann boulevards, galleries and café terraces.',
    description:
      'The Louvre at dawn, croissants in Le Marais and golden hour on the Seine — Paris never stops charming.',
    image: u('photo-1502602898657-3e91760cbb34'),
    bestSeason: 'Apr – Jun, Sep – Oct',
    avgBudget: '\u20B91L – \u20B92.5L / week',
  },
  {
    id: 'japan',
    name: 'Japan',
    country: 'Asia',
    category: 'Culture & Cities',
    tagline: 'Neon Tokyo, ancient Kyoto and mountain onsen.',
    description:
      'Bullet trains, cherry blossoms and lantern-lit alleys — Japan rewards every careful, curious traveller.',
    image: u('photo-1493976040374-85c8e12f0c0e'),
    bestSeason: 'Mar – May, Oct – Nov',
    avgBudget: '\u20B92L – \u20B94L / week',
  },
  {
    id: 'kashmir',
    name: 'Kashmir',
    country: 'India',
    category: 'Nature & Lakes',
    tagline: 'Dal Lake shikaras, saffron fields and Himalayan peaks.',
    description:
      'Houseboats on Dal, Mughal gardens in Srinagar and Gulmarg\u2019s powder snow — paradise on earth, minutes from Delhi.',
    image: u('photo-1605540436563-5bca919ae766'),
    bestSeason: 'Mar – Oct, Dec – Feb (snow)',
    avgBudget: '\u20B940k – \u20B91L / week',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    category: 'Luxury & City',
    tagline: 'Skyline icons, desert dunes and record-breaking malls.',
    description:
      'Burj Khalifa views, old-town souks and dune dinners — Dubai packs a decade of travel into one futuristic city.',
    image: u('photo-1512453979798-5ea266f8880c'),
    bestSeason: 'Nov – Mar',
    avgBudget: '\u20B91L – \u20B93L / week',
  },
  {
    id: 'manali',
    name: 'Manali',
    country: 'India',
    category: 'Hills & Adventure',
    tagline: 'Snow peaks, cedar forests and paragliding thermals.',
    description:
      'Rohtang\u2019s meadows, Solang\u2019s snow sports and Old Manali\u2019s cafés make this Himalayan town India\u2019s favourite escape.',
    image: u('photo-1626621341517-bbf3d9990a23'),
    bestSeason: 'Oct – Jun',
    avgBudget: '\u20B925k – \u20B970k / week',
  },
  {
    id: 'maldives',
    name: 'Maldives',
    country: 'Indian Ocean',
    category: 'Luxury Islands',
    tagline: 'Overwater villas and glass-floor lagoons.',
    description:
      'Private islands, manta rays and sunset dhoni cruises — the Maldives is the definitive unplugged luxury escape.',
    image: u('photo-1514282401047-d79a71a590e8'),
    bestSeason: 'Nov – Apr',
    avgBudget: '\u20B92.5L – \u20B98L / week',
  },
  {
    id: 'iceland',
    name: 'Iceland',
    country: 'Nordics',
    category: 'Adventure & Nature',
    tagline: 'Glaciers, geysers and dancing auroras.',
    description:
      'The Ring Road, black-sand beaches and hot springs under the northern lights — raw, dramatic and unforgettable.',
    image: u('photo-1504893524553-b855bce32c67'),
    bestSeason: 'Sep – Mar (aurora), Jun – Aug',
    avgBudget: '\u20B92.5L – \u20B95L / week',
  },
  {
    id: 'rome',
    name: 'Rome',
    country: 'Italy',
    category: 'History & Food',
    tagline: 'Ancient ruins, gelato and golden-hour piazzas.',
    description:
      'Colosseum mornings, trattoria dinners and Vatican afternoons — the Eternal City rewards slow wandering.',
    image: u('photo-1552832230-c0197dd311b5'),
    bestSeason: 'Apr – Jun, Sep – Oct',
    avgBudget: '\u20B91.2L – \u20B93L / week',
  },
  {
    id: 'new-zealand',
    name: 'New Zealand',
    country: 'Oceania',
    category: 'Road Trip',
    tagline: 'Fiordland, star trails and Middle-earth landscapes.',
    description:
      'Campervans, Milford Sound and Queenstown adrenaline — New Zealand is nature at its most cinematic.',
    image: u('photo-1469474968028-56623f02e42e'),
    bestSeason: 'Dec – Feb',
    avgBudget: '\u20B93.5L – \u20B96L / week',
  },
]

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2000&auto=format&fit=crop'

// Shown whenever a destination photo fails to load.
export const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop'

export const CATEGORIES = [
  'Beach Escape',
  'Mountains & Adventure',
  'City Break',
  'Cultural Discovery',
  'Luxury Retreat',
  'Budget Explorer',
]
