import { Trip } from "./types";

export const TRIPS: Trip[] = [
  {
    id: "munnar-tea-valley",
    title: "Munnar Tea Valley Escape",
    tagline: "Experience the lush green tea plantations of the Western Ghats",
    description: "Experience the beauty of Munnar with lush green tea plantations, cascading waterfalls, and breathtaking mountain views. Our curated escape takes you through the heart of the Western Ghats for an unforgettable journey. Wake up to misty mornings, walk through emerald-green valleys, and discover why this is the premier hill station of South India.",
    location: "Kerala, India",
    duration: "2 Days / 1 Night",
    days: 2,
    nights: 1,
    price: 3499,
    currency: "₹",
    rating: 4.9,
    reviewCount: 1200,
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=600",
    carouselImages: [
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=600"
    ],
    category: "Weekend",
    inclusions: [
      "Premium Tea Estate Stay",
      "Organic Food (Breakfast & Dinner)",
      "Local Transportation Guide",
      "Sip & Pluck Tea Tasting Experience",
      "Trekking Permit and Support"
    ],
    highlights: [
      {
        title: "Tea Plantation Visit",
        description: "Guided tour through century-old tea estates with premium tasting sessions.",
        icon: "Leaf"
      },
      {
        title: "Waterfalls & Lakes",
        description: "Visit Attukad waterfalls and Kundala Dam lake for pristine photography.",
        icon: "Waves"
      },
      {
        title: "Adventure Activities",
        description: "Soft trekking and elephant safari in the wild sanctuaries.",
        icon: "Compass"
      }
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Tea Fields Exploration",
        activities: [
          "Check-in to your premium organic cottage nestled in the tea gardens.",
          "Enjoy a traditional home-style lunch prepared with local spices.",
          "Take a guided nature walk through private estates and meet estate workers.",
          "Spectacular sunset viewing from the Chithirapuram viewpoint.",
          "Gather around a campfire for dinner with local stories and acoustic music."
        ]
      },
      {
        day: 2,
        title: "Waterfalls, Lake Boating & Departure",
        activities: [
          "Wake up early to witness Munnar's iconic mist rolling over the hills.",
          "Traditional South Indian breakfast (idlis, steam-pot coffee).",
          "Drive to the spectacular Attukad Waterfalls and Kundala Lake.",
          "Optional speed-boating or traditional shikara ride on the lake.",
          "Shop for fresh cardamom, tea dust, and pure mountain honey.",
          "Departure around 5 PM with sweet memories."
        ]
      }
    ],
    reviews: [
      {
        author: "Ketan Mehta",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
        rating: 5,
        date: "May 20, 2025",
        comment: "Absolutely breathtaking! The tea pluck interaction was lovely and our guide was extremely informative. Strongly recommended for weekend getaways."
      },
      {
        author: "Anjali Sharma",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
        rating: 4.8,
        date: "June 02, 2025",
        comment: "The organic cottage stay was gorgeous. Savoring hot cardamom chai while looking at the rolling mist was a core memory. Everything was fully managed."
      }
    ]
  },
  {
    id: "coorg-getaway",
    title: "Coorg Getaway",
    tagline: "Explore the Scotland of India with majestic coffee plantations",
    description: "Escape to Coorg, pristine mountains enveloped by coffee fragrance, gentle streams, and lush cardamom forests. Relax in premium homestays, taste authentic Kodava food like Pandi Curry, and hike to peak top sunsets. Ideal for a perfect peaceful recharge.",
    location: "Karnataka, India",
    duration: "2 Days / 1 Night",
    days: 2,
    nights: 1,
    price: 3299,
    currency: "₹",
    rating: 4.8,
    reviewCount: 980,
    image: "https://images.unsplash.com/photo-1588598126710-4bf2396e6fb1?auto=format&fit=crop&q=80&w=600",
    carouselImages: [
      "https://images.unsplash.com/photo-1588598126710-4bf2396e6fb1?auto=format&fit=crop&q=80&w=600"
    ],
    category: "Adventure",
    inclusions: [
      "Homestay inside Coffee plantation",
      "Traditional Breakfast & dinner",
      "Coffee plantation trekking manual",
      "Abbey Waterfalls entry card",
      "Sightseeing fuel inclusion"
    ],
    highlights: [
      {
        title: "Coffee Roasting",
        description: "Taste freshly brewed coffee and learn standard harvest techniques.",
        icon: "Coffee"
      },
      {
        title: "Abbey Waterfalls Hike",
        description: "Pass through thick hanging bridges surrounded by misty sprays.",
        icon: "Waves"
      }
    ],
    itinerary: [
      {
        day: 1,
        title: "Coffee Estate Walk & Spice Tasting",
        activities: [
          "Arrive at Madikeri and check-in to your estate wooden cabin.",
          "Sumptuous lunch featuring hand-pounded red rice and standard curries.",
          "Walk with spice experts through pepper, vanilla, and cardamom crops.",
          "Evening visit to Raja’s Seat to view the sunset over standard valleys."
        ]
      },
      {
        day: 2,
        title: "Golden Temple & Waterfalls Trek",
        activities: [
          "Early morning yoga overlooking empty hills.",
          "Visit Namdroling Monastery (Golden Temple) to witness Tibetan murals.",
          "Optional elephant feeding at Dubare camp.",
          "Drive back with a box of standard dark chocolate and premium coffee beans."
        ]
      }
    ],
    reviews: []
  },
  {
    id: "meghamalai-trek",
    title: "Meghamalai Trek",
    tagline: "High waves, tea fields, and cloud lands of Tamil Nadu",
    description: "Experience Meghamalai (High Wavy Mountains), an unexplored paradise of forest-canopied hills, tea gardens, and cardamom plants. Trek to deep valley overlooks, spot wild elephants, and disconnect fully from modern rush.",
    location: "Tamil Nadu, India",
    duration: "2 Days / 1 Night",
    days: 2,
    nights: 1,
    price: 3799,
    currency: "₹",
    rating: 4.9,
    reviewCount: 1300,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600",
    carouselImages: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600"
    ],
    category: "Nature",
    inclusions: [
      "Forest cottage booking",
      "All camp supplies / firewood",
      "Tribal guide assistance",
      "Wild safari jeep fee"
    ],
    highlights: [
      {
        title: "Clouds Gathering",
        description: "Stand 1,500m high right where mist enters your bedroom window.",
        icon: "CloudRain"
      },
      {
        title: "Wild Elephant Sighting",
        description: "Safely watch standard families roaming lakeside grasslands.",
        icon: "Camera"
      }
    ],
    itinerary: [],
    reviews: []
  },
  {
    id: "valley-escape",
    title: "Valley Escape",
    tagline: "Explore Yosemite's towering granite cliffs and ancient giant sequoias",
    description: "Immerse yourself in Yosemite Valley's dramatic scenery. Be surrounded by towering landmarks like El Capitan and Half Dome, experience the powerful spray of standard waterfalls, and stroll through quiet pine groves. A visual and physical adventure to recharge your wanderlust spirit.",
    location: "Yosemite National Park, USA",
    duration: "2 Days / 1 Night",
    days: 2,
    nights: 1,
    price: 450,
    currency: "$",
    rating: 4.9,
    reviewCount: 124,
    image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&q=80&w=600",
    carouselImages: [
      "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&q=80&w=600"
    ],
    category: "Nature",
    inclusions: [
      "Yosemite Valley Lodge Stay",
      "Wilderness permit & entry card",
      "Photography instruction session",
      "Starry evening guide"
    ],
    highlights: [
      {
        title: "Granite Overlooks",
        description: "Stand under standard towering monuments of monolithic granite.",
        icon: "Compass"
      }
    ],
    itinerary: [],
    reviews: []
  },
  {
    id: "coastal-charm",
    title: "Coastal Charm",
    tagline: "Sunset cliffs and lemon groves of Amalfi",
    description: "Journey to Italy's most scenic shoreline. Beautiful multi-colored fishing villages cling asymetrical to steep ocean cliffs. Sail turquoise bays, savor homemade lemon sorbets, and swim along rocky hidden arches.",
    location: "Amalfi Coast, Italy",
    duration: "3 Days / 2 Nights",
    days: 3,
    nights: 2,
    price: 890,
    currency: "$",
    rating: 4.8,
    reviewCount: 412,
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=600",
    carouselImages: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=600"
    ],
    category: "Beach",
    inclusions: [
      "Traditional coastal villa stay",
      "Amalfi boat excursion",
      "Unlimited fresh seafood dining"
    ],
    highlights: [
      {
        title: "Cliff Walks",
        description: "Explore standard hiking paths high above the sparkling Mediterranean.",
        icon: "Compass"
      }
    ],
    itinerary: [],
    reviews: []
  },
  {
    id: "alpine-retreat",
    title: "Alpine Retreat",
    tagline: "Majestic snowy peaks of Zermatt, Switzerland",
    description: "Recharge under the standard silhouette of the legendary Matterhorn. Stroll the car-free mountain village of Zermatt, ride historical cogwheel trains, and enjoy fondue near wood-burning fireplaces.",
    location: "Grindelwald, Switzerland",
    duration: "3 Days / 2 Nights",
    days: 3,
    nights: 2,
    price: 840,
    currency: "$",
    rating: 5.0,
    reviewCount: 380,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600",
    carouselImages: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600"
    ],
    category: "Weekend",
    inclusions: [
      "Luxury Alpine Chalet Booking",
      "Jungfrau Train Pass inclusion",
      "Traditional Cheese Fondue Feast"
    ],
    highlights: [],
    itinerary: [],
    reviews: []
  },
  {
    id: "jungle-sanctuary",
    title: "Jungle Sanctuary",
    tagline: "Serene wellness and tropical rice terraces of Ubud",
    description: "Step into a lush green spiritual haven. Wake up to tropical bird songs, walk along emerald tiered rice terraces, and relax with standard Balinese sound healing and floating pool breakfasts.",
    location: "Ubud, Bali",
    duration: "4 Days / 3 Nights",
    days: 4,
    nights: 3,
    price: 99,
    currency: "$",
    rating: 4.7,
    reviewCount: 79,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=600",
    carouselImages: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=600"
    ],
    category: "Budget",
    inclusions: [
      "Infinity Pool Forest Resort",
      "Vinyasa Yoga sessions daily",
      "Ubud swings free pass card"
    ],
    highlights: [],
    itinerary: [],
    reviews: []
  },
  {
    id: "dolomites-hike",
    title: "Dolomites Peak Hike",
    tagline: "Trek through monumental limestone towers in northern Italy",
    description: "Trek the iconic jagged peaks of Northern Italy. Experience towering cliffs, tranquil lakes, and authentic alpine cabins with warm Tyrolean hospitality.",
    location: "Dolomites, Italy",
    duration: "3 Days / 2 Nights",
    days: 3,
    nights: 2,
    price: 450,
    currency: "$",
    rating: 4.9,
    reviewCount: 124,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=600",
    carouselImages: [
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=600"
    ],
    category: "Adventure",
    inclusions: [
      "Mountain refuge stay with dinners",
      "Via ferrata gear hire",
      "Professional mountain leader guide"
    ],
    highlights: [],
    itinerary: [],
    reviews: []
  },
  {
    id: "tokyo-neon",
    title: "Tokyo Neon Tour",
    tagline: "A futuristic night walk through Tokyo's bright alleyways",
    description: "Immerse yourself in Tokyo's cyberpunk light shows, retro arcades, and secret narrow food stalls of Shinjuku and Akihabara. Perfect for photography enthusiasts.",
    location: "Tokyo, Japan",
    duration: "2 Days / 1 Night",
    days: 2,
    nights: 1,
    price: 320,
    currency: "$",
    rating: 5.0,
    reviewCount: 215,
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=600",
    carouselImages: [
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=600"
    ],
    category: "Budget",
    inclusions: [
      "Neon alley tour guide fee",
      "Traditional ramen tasting ticket",
      "Virtual reality arcade credit"
    ],
    highlights: [],
    itinerary: [],
    reviews: []
  },
  {
    id: "santorini-sunsets",
    title: "Santorini Sunsets",
    tagline: "Spectacular white cliffside towns overlooking deep blue sea",
    description: "Savor the iconic vistas of Santorini's blue domes and whitewashed homes. Settle on a yacht cruise, swim in hot volcanic spring waters, and view standard legendary sunsets.",
    location: "Santorini, Greece",
    duration: "4 Days / 3 Nights",
    days: 4,
    nights: 3,
    price: 650,
    currency: "$",
    rating: 4.7,
    reviewCount: 340,
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=600",
    carouselImages: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=600"
    ],
    category: "Beach",
    inclusions: [
      "Clifftop Cave House booking",
      "Catamaran sunset cruise card",
      "Complimentary Santorini Greek wine"
    ],
    highlights: [],
    itinerary: [],
    reviews: []
  },
  {
    id: "starry-peak",
    title: "Starry Peak Retreat",
    tagline: "Cozy stargazing cabin high above city lights",
    description: "Snuggle inside our custom observation cabin with fully clear glass ceilings. Guided astronomical stargazing, telescope kits, and outdoor campfires with endless s'mores.",
    location: "Colorado, USA",
    duration: "2 Days / 1 Night",
    days: 2,
    nights: 1,
    price: 99,
    currency: "$",
    rating: 4.9,
    reviewCount: 95,
    image: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&q=80&w=600",
    carouselImages: [
      "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&q=80&w=600"
    ],
    category: "Budget",
    inclusions: [
      "Eco A-Frame loft stays",
      "Personal astronomical manual",
      "Firewood and marshmallows"
    ],
    highlights: [],
    itinerary: [],
    reviews: []
  }
];

export const CATEGORIES = [
  { id: "Weekend" as const, name: "Weekend", icon: "Calendar" },
  { id: "Adventure" as const, name: "Adventure", icon: "Compass" },
  { id: "Nature" as const, name: "Nature", icon: "Leaf" },
  { id: "Beach" as const, name: "Beach", icon: "Palmtree" },
  { id: "Budget" as const, name: "Budget", icon: "Banknote" }
];

export const POP_DESTINATIONS = [
  { name: "Munnar", image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=300" },
  { name: "Wayanad", image: "https://images.unsplash.com/photo-1588598126710-4bf2396e6fb1?auto=format&fit=crop&q=80&w=300" },
  { name: "Varkala", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=300" },
  { name: "Alleppey", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=300" }
];
