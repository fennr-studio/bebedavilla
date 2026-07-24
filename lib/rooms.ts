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

// NOTE: Mere Bebe Da Villa is a single 3BHK home booked as a whole. The entries
// below describe the villa's individual spaces. All images are still
// placeholders — replace every path with real photographs of the villa.

// Amenities shared across the whole villa.
const VILLA_AMENITIES = [
  "Air conditioning throughout",
  "Free high-speed WiFi",
  "Free private parking on-site",
  "Fully equipped kitchen (fridge, microwave, electric kettle)",
  "Washing machine",
  "Flat-screen TV with streaming services",
  "Balcony and private garden terrace",
  "Children's play area",
  "3 bathrooms with bath and shower",
  "CHECK-IN from 1:00 p.m.",
  "CHECK-OUT until 11:00 a.m.",
];

export const ROOM_DETAILS: RoomDetail[] = [
  {
    slug: "master-bedroom",
    name: "Master Bedroom",
    tagline: "Rest in Air-Conditioned Comfort",
    heroImage: "/img/photo-1618773928121-c32242e63f39.jpg",
    heroAlt: "Bright, airy master bedroom with crisp white bedding",
    heroText:
      "The master bedroom is a calm, fully air-conditioned retreat with a comfortable double bed, plenty of natural light and an attached bathroom. It opens onto the villa's balcony, so mornings start with fresh air and garden views.",
    cardImage: "/img/photo-1618773928121-c32242e63f39.jpg",
    cardAlt: "Bright master bedroom with white linens",
    cardText:
      "A restful, air-conditioned master bedroom with an attached bathroom and balcony access.",
    sightsTitle: "A calm start to every day",
    sightsText:
      "Wake up to soft light and a view over the garden terrace. The master bedroom pairs a generous double bed with blackout curtains, individual air conditioning and an en-suite bathroom, so the whole family can keep their own comfortable rhythm.",
    amenitiesImage: "/img/photo-1583417319070-4a69db38a482.jpg",
    amenitiesAlt: "Attached bathroom with a walk-in shower",
    amenities: VILLA_AMENITIES,
    slides: [
      { image: "/img/photo-1618773928121-c32242e63f39.jpg", alt: "Master bedroom with white bedding", caption: "A comfortable double bed" },
      { image: "/img/photo-1583417319070-4a69db38a482.jpg", alt: "En-suite bathroom", caption: "Attached bathroom with bath and shower" },
      { image: "/img/photo-1519671482749-fd09be7ccebf.jpg", alt: "Balcony with morning light", caption: "Balcony access with garden views" },
      { image: "/img/photo-1552858725-2758b5fb1286.jpg", alt: "Clean, bright bathroom vanity", caption: "Fresh towels and toiletries provided" },
    ],
    quote:
      "Spotless, spacious and exactly as pictured. The whole villa to ourselves made our family trip so easy.",
    quoteAuthor: "Verified guest",
  },
  {
    slug: "second-bedroom",
    name: "Second Bedroom",
    tagline: "Space for the Whole Family",
    heroImage: "/img/photo-1616486338812-3dadae4b4ace.jpg",
    heroAlt: "Warmly lit second bedroom with a large bed",
    heroText:
      "The second bedroom is generously sized and air-conditioned, with a large comfortable bed, ample wardrobe space and a flat-screen TV. It sits beside a shared bathroom and works equally well for couples or children.",
    cardImage: "/img/photo-1616486338812-3dadae4b4ace.jpg",
    cardAlt: "Second bedroom with warm lighting",
    cardText:
      "A spacious, air-conditioned second bedroom with wardrobe space and a comfortable bed.",
    sightsTitle: "Room for everyone to spread out",
    sightsText:
      "With three separate bedrooms and four beds, Mere Bebe Da Villa comfortably hosts families and groups. The second bedroom offers the same air conditioning, storage and quiet you'll find throughout the house — everyone gets their own space.",
    amenitiesImage: "/img/photo-1556911220-bff31c812dba.jpg",
    amenitiesAlt: "Wardrobe and seating in a bright bedroom",
    amenities: VILLA_AMENITIES,
    slides: [
      { image: "/img/photo-1616486338812-3dadae4b4ace.jpg", alt: "Second bedroom", caption: "A large, comfortable bed" },
      { image: "/img/photo-1560448204-e02f11c3d0e2.jpg", alt: "Wardrobe storage", caption: "Ample wardrobe and storage" },
      { image: "/img/photo-1522673607200-164d1b6ce486.jpg", alt: "Reading corner", caption: "A quiet corner to unwind" },
      { image: "/img/photo-1533777857889-4be7c70b33f7.jpg", alt: "Bright window light", caption: "Plenty of natural light" },
    ],
    quote:
      "Great location in Gopal Nagar, very close to the station, and the rooms were cool and clean.",
    quoteAuthor: "Verified guest",
  },
  {
    slug: "third-bedroom",
    name: "Third Bedroom",
    tagline: "Cosy and Private",
    heroImage: "/img/photo-1583417319070-4a69db38a482.jpg",
    heroAlt: "Cosy third bedroom with soft lighting",
    heroText:
      "The third bedroom rounds out the villa with a cosy, air-conditioned space that's perfect for children or a couple. Like the rest of the home, it comes with fresh linens, a flat-screen TV and easy access to a bathroom.",
    cardImage: "/img/photo-1583417319070-4a69db38a482.jpg",
    cardAlt: "Cosy third bedroom",
    cardText:
      "A cosy, air-conditioned third bedroom with fresh linens and TV — ideal for kids or a couple.",
    sightsTitle: "The finishing touch to a full house",
    sightsText:
      "Three bedrooms mean no compromises. The third bedroom keeps the same standard of comfort — individually controlled air conditioning, fresh bedding and a streaming-ready TV — so larger families and groups can all stay together under one roof.",
    amenitiesImage: "/img/photo-1600210492486-724fe5c67fb0.jpg",
    amenitiesAlt: "Soft evening light in a bedroom",
    amenities: VILLA_AMENITIES,
    slides: [
      { image: "/img/photo-1583417319070-4a69db38a482.jpg", alt: "Third bedroom", caption: "Cosy and quiet" },
      { image: "/img/photo-1600210492486-724fe5c67fb0.jpg", alt: "Soft bedroom lighting", caption: "Fresh linens on every bed" },
      { image: "/img/photo-1602002418082-a4443e081dd1.jpg", alt: "Children playing", caption: "Great for children" },
      { image: "/img/photo-1552858725-2758b5fb1286.jpg", alt: "Bathroom nearby", caption: "Bathroom close at hand" },
    ],
    quote:
      "Perfect for our group of three families. The kids loved the play area and the garden.",
    quoteAuthor: "Verified guest",
  },
  {
    slug: "living-and-kitchen",
    name: "Living Room & Kitchen",
    tagline: "The Heart of the Home",
    heroImage: "/img/photo-1493809842364-78817add7ffb.jpg",
    heroAlt: "Spacious living room with comfortable sofas",
    heroText:
      "A large living room with comfortable seating and a flat-screen TV opens onto a fully equipped kitchen — fridge, microwave and electric kettle included. Cook together, gather for meals, and step out to the private garden terrace whenever you like.",
    cardImage: "/img/photo-1493809842364-78817add7ffb.jpg",
    cardAlt: "Living room with sofas and TV",
    cardText:
      "A spacious living room and a full kitchen, opening onto the private garden terrace.",
    sightsTitle: "Room to live, not just to stay",
    sightsText:
      "This is where the villa comes together: a generous living room for slow evenings, a full kitchen to cook your own meals, a washing machine for longer stays, and a garden terrace for morning chai. With free WiFi and streaming TV, it's genuinely a home away from home.",
    amenitiesImage: "/img/photo-1556911220-bff31c812dba.jpg",
    amenitiesAlt: "Fully equipped kitchen with counter space",
    amenities: VILLA_AMENITIES,
    slides: [
      { image: "/img/photo-1493809842364-78817add7ffb.jpg", alt: "Living room with sofas", caption: "A comfortable living room" },
      { image: "/img/photo-1556911220-bff31c812dba.jpg", alt: "Fully equipped kitchen", caption: "Full kitchen with fridge and microwave" },
      { image: "/img/photo-1600585154340-be6161a56a0c.jpg", alt: "Garden terrace", caption: "Private garden terrace" },
      { image: "/img/photo-1544551763-46a013bb70d5.jpg", alt: "Free private parking", caption: "Free private parking on-site" },
    ],
    quote:
      "The kitchen and living room made it feel like our own home. We cooked, relaxed and never wanted to leave.",
    quoteAuthor: "Verified guest",
  },
];

export function getRoom(slug: string) {
  return ROOM_DETAILS.find((room) => room.slug === slug);
}
