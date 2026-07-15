export type RoomDetail = {
  slug: string;
  name: string;
  tagline: string;
  heroImage: string;
  heroAlt: string;
  heroText: string;
  cardImage: string;
  cardAlt: string;
  cardText: string;
  sightsTitle: string;
  sightsText: string;
  amenitiesImage: string;
  amenitiesAlt: string;
  amenities: string[];
  slides: { image: string; alt: string; caption: string }[];
  quote: string;
  quoteAuthor: string;
};

export const ROOM_DETAILS: RoomDetail[] = [
  {
    slug: "premium-ocean-view",
    name: "Premium Ocean View",
    tagline: "Mediterranean Inspired",
    heroImage:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop",
    heroAlt: "Guest waking up to a panoramic ocean view",
    heroText:
      "Duis eget hendrerit nisl. Cras aliquam ante eu mollis auctor. Cras congue congue sapien, sit amet placerat neque commodo sed. Praesent mattis placerat nulla, sit amet ultrices tortor tristique ut. Donec non mollis felis.",
    cardImage:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop",
    cardAlt: "Guest waking up to a panoramic ocean view",
    cardText:
      "Aliquam erat volutpat aecenas a est eget justo accumsan condimentum orbi ornare malesuada sagittis",
    sightsTitle: "Take in the magnificent sights",
    sightsText:
      "Duis laoreet elit nisl, eget mattis est vulputate quis. Integer lobortis neque et suscipit ultrices. Quisque blandit leo sed lectus tristique euismod. Nulla et ligula vel felis tincidunt rutrum. Nulla sit amet metus blandit, convallis magna vitae, gravida lectus. Nulla facilisi. Maecenas auctor nibh lacus, ut sollicitudin urna lacinia et. Morbi ac condimentum felis.",
    amenitiesImage:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=1200&auto=format&fit=crop",
    amenitiesAlt: "Couple relaxing in bed with their dog",
    amenities: [
      "Toiletries",
      "Personal care",
      "Coffee Kit",
      "Tissue box",
      "Bathrobes and slippers",
      "Free breakfast",
      "Options for pillows",
      "Free WiFi internet access",
      "Premium coffee",
      "Gym or fitness center",
      "CHECK-IN time is 4 p.m.",
      "CHECK-OUT time is 12 noon",
    ],
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1800&auto=format&fit=crop",
        alt: "Private dining table set by a marina window",
        caption: "Every room features a private patio or balcony",
      },
      {
        image:
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1800&auto=format&fit=crop",
        alt: "Bedroom with floor-to-ceiling ocean views",
        caption: "Floor-to-ceiling ocean views",
      },
      {
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1800&auto=format&fit=crop",
        alt: "King bed dressed in soft linens",
        caption: "King bed with premium linens",
      },
      {
        image:
          "https://images.unsplash.com/photo-1552858725-2758b5fb1286?q=80&w=1800&auto=format&fit=crop",
        alt: "Marble bathroom with soaking tub",
        caption: "Marble bath with soaking tub",
      },
      {
        image:
          "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
        alt: "Resort pool overlooking the sea",
        caption: "Steps from the seafront pool",
      },
      {
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
        alt: "Beach at golden hour",
        caption: "Private beach access",
      },
    ],
    quote:
      "We went there to celebrate my wife's birthday. They provide candle light dinner pack and the balcony sitting was very romantic.",
    quoteAuthor: "Albert Flores",
  },
  {
    slug: "poolside-view",
    name: "Poolside View",
    tagline: "Sunlit Serenity",
    heroImage:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1600&auto=format&fit=crop",
    heroAlt: "Bright bedroom with chandelier opening onto the pool terrace",
    heroText:
      "Suspendisse potenti. Quisque sagittis auctor lacus, bibendum pulvinar nibh faucibus ac. Vivamus facilisis gravida sem, eu euismod neque venenatis in. Maecenas in posuere tortor.",
    cardImage:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop",
    cardAlt: "Bright bedroom with chandelier and french doors",
    cardText:
      "Nullam aliquam elit id enim sagittis ut tincidunt augue scelerisque for the ulla at metus nunc",
    sightsTitle: "Mornings that start at the water's edge",
    sightsText:
      "Integer lobortis neque et suscipit ultrices. Quisque blandit leo sed lectus tristique euismod. Nulla et ligula vel felis tincidunt rutrum. Step through your french doors and the pool deck is yours before the resort wakes — morning laps, a slow coffee under the pergola, and afternoons that drift between the water and your shaded terrace.",
    amenitiesImage:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1200&auto=format&fit=crop",
    amenitiesAlt: "Hanging daybed beside the pool gardens",
    amenities: [
      "Toiletries",
      "Personal care",
      "Coffee Kit",
      "Bathrobes and slippers",
      "Direct pool deck access",
      "Poolside cabana service",
      "Free breakfast",
      "Options for pillows",
      "Free WiFi internet access",
      "Premium coffee",
      "CHECK-IN time is 4 p.m.",
      "CHECK-OUT time is 12 noon",
    ],
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1800&auto=format&fit=crop",
        alt: "Resort pool lit at dusk",
        caption: "The pool deck at dusk",
      },
      {
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1800&auto=format&fit=crop",
        alt: "Bedroom with chandelier and french doors",
        caption: "French doors onto the terrace",
      },
      {
        image:
          "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
        alt: "Infinity pool by the sea",
        caption: "Every room is steps from the water",
      },
      {
        image:
          "https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?q=80&w=1800&auto=format&fit=crop",
        alt: "Friends toasting drinks in the pool",
        caption: "Poolside cabana service",
      },
      {
        image:
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1800&auto=format&fit=crop",
        alt: "Crisp white bedding in a bright room",
        caption: "Kings and doubles available",
      },
      {
        image:
          "https://images.unsplash.com/photo-1552858725-2758b5fb1286?q=80&w=1800&auto=format&fit=crop",
        alt: "Bathroom with double vanity",
        caption: "Rainfall shower and double vanity",
      },
    ],
    quote:
      "Our kids lived in the pool the whole trip and we could watch them from the balcony. Easiest holiday we've ever had.",
    quoteAuthor: "Kristin Watson",
  },
  {
    slug: "villas",
    name: "Villas",
    tagline: "Your Private Hideaway",
    heroImage:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop",
    heroAlt: "Villa living room with deep sofas and sea views",
    heroText:
      "Curabitur eu ipsum quam. Feugiat lacinia aliquam anteeu facilisis eros, aecenas sit amet suscipit libero. A whole residence to yourselves — living room, kitchen, private garden — with the resort's service a call away.",
    cardImage:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200&auto=format&fit=crop",
    cardAlt: "Villa living room with navy sofa and sea view",
    cardText:
      "Curabitur eu ipsum quam feugiat lacinia aliquam anteeu facilisis eros aecenas sit amet suscipit libero.",
    sightsTitle: "Room to live, not just to stay",
    sightsText:
      "Quisque blandit leo sed lectus tristique euismod. Each villa is a self-contained home: a full living room for slow evenings, a dining table that seats eight, and a private garden terrace where breakfast is served under the trees. Ideal for families and long stays — unpack once and let the resort come to you.",
    amenitiesImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
    amenitiesAlt: "Villa lounge with warm evening light",
    amenities: [
      "Two & three bedroom layouts",
      "Full kitchen and dining room",
      "Private garden terrace",
      "Daily housekeeping",
      "In-villa dining service",
      "Washer and dryer",
      "Bathrobes and slippers",
      "Free breakfast",
      "Free WiFi internet access",
      "Dedicated parking",
      "CHECK-IN time is 4 p.m.",
      "CHECK-OUT time is 12 noon",
    ],
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop",
        alt: "Villa exterior with private pool at dusk",
        caption: "Private pools with select villas",
      },
      {
        image:
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1800&auto=format&fit=crop",
        alt: "Living room with deep navy sofas",
        caption: "A full living room to come home to",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1800&auto=format&fit=crop",
        alt: "Open-plan villa lounge",
        caption: "Open-plan living and dining",
      },
      {
        image:
          "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1800&auto=format&fit=crop",
        alt: "Villa kitchen with island",
        caption: "Full kitchen, stocked on request",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1800&auto=format&fit=crop",
        alt: "Villa bedroom with garden view",
        caption: "Garden-view master bedrooms",
      },
      {
        image:
          "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
        alt: "Breakfast served on a garden terrace",
        caption: "Breakfast under the trees",
      },
    ],
    quote:
      "Three families, one villa, zero compromises. The kids had the garden, we had the terrace, and nobody fought over bathrooms.",
    quoteAuthor: "Cameron Williamson",
  },
  {
    slug: "distinctive-suites",
    name: "Distinctive Suites",
    tagline: "Quietly Extravagant",
    heroImage:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1600&auto=format&fit=crop",
    heroAlt: "Warmly lit suite with lounge seating",
    heroText:
      "Etiam a bibendum libero. Onec ultrices enim ac laoreet dignissim, libero nulla porta risus, iaculis fermentum lorem ligula. Corner suites on the top floors, each one styled differently, all of them generous.",
    cardImage:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1200&auto=format&fit=crop",
    cardAlt: "Warmly lit distinctive suite interior",
    cardText:
      "Etiam a bibendum libero onec ultrices enim ac laoreet dignissim libero nulla porta risus iaculis fermentum lorem ligula",
    sightsTitle: "Details that make the difference",
    sightsText:
      "Nulla et ligula vel felis tincidunt rutrum. No two suites are alike — a reading nook here, a freestanding tub there — but every one pairs a separate living area with butler service, an espresso bar, and the best sightlines in the resort. For guests who notice the small things.",
    amenitiesImage:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1200&auto=format&fit=crop",
    amenitiesAlt: "Suite bedroom with layered lighting",
    amenities: [
      "Separate living area",
      "Butler service",
      "In-suite espresso bar",
      "Pillow menu",
      "Luxury toiletries",
      "Bathrobes and slippers",
      "Nightly turndown",
      "Free breakfast",
      "Free WiFi internet access",
      "Priority spa booking",
      "CHECK-IN time is 4 p.m.",
      "CHECK-OUT time is 12 noon",
    ],
    slides: [
      {
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1800&auto=format&fit=crop",
        alt: "Suite bedroom with layered lighting",
        caption: "Corner suites on the top floors",
      },
      {
        image:
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1800&auto=format&fit=crop",
        alt: "Warmly lit suite lounge",
        caption: "A separate lounge in every suite",
      },
      {
        image:
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1800&auto=format&fit=crop",
        alt: "Suite with freestanding bathtub",
        caption: "Freestanding tubs in select suites",
      },
      {
        image:
          "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?q=80&w=1800&auto=format&fit=crop",
        alt: "Suite terrace with sunset view",
        caption: "The best sightlines in the resort",
      },
      {
        image:
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1800&auto=format&fit=crop",
        alt: "Styled sitting area with artwork",
        caption: "No two suites styled alike",
      },
      {
        image:
          "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1800&auto=format&fit=crop",
        alt: "Welcome cocktail on arrival",
        caption: "Welcome cocktail on arrival",
      },
    ],
    quote:
      "The relaxed and sophisticated ambiance allowed me to melt into this treatment of royalty.",
    quoteAuthor: "Savannah Nguyen",
  },
];

export function getRoom(slug: string) {
  return ROOM_DETAILS.find((room) => room.slug === slug);
}
