import type { ImageName } from "./images";

export const hero = {
  meta: ["Kaffebrenneri · Grünerløkka, Oslo", "Small batch light roasts since 2016", "Roasted every Tuesday"],
  title: "Light roasted specialty coffee from Oslo, delivered fresh across Norway",
  text: "Traceable single origins, roasted in 15 kg batches on Tuesday mornings and at your door within 48 hours. Bright, sweet and clean, the way filter coffee should taste.",
  nextRoast: { label: "Next roast", date: "Tuesday 15 December, 07:00", reserved: 82, bags: 120 },
};

export const origins = ["Sidama, Ethiopia", "Huila, Colombia", "Nyeri, Kenya", "Santa Bárbara, Honduras", "Kayanza, Burundi", "Cerrado, Brazil"];

export const approach = {
  eyebrow: "01 · Our approach",
  statement: "We roast light so you can taste where coffee comes from: the jasmine of a Sidama hillside, the red currant of a Nyeri washing station.",
  accent: "Nothing hidden behind smoke.",
  text: "Kobolt started in 2016 as two people and a 5 kg roaster behind a bike shop on Thorvald Meyers gate. Today we buy directly from 9 producers, pay on average 2.4 times the Fairtrade minimum, and publish every price we pay.",
  stats: [
    { value: "9", label: "partner farms in rotation" },
    { value: "48 h", label: "from roaster to your door" },
    { value: "2.4x", label: "Fairtrade minimum paid" },
    { value: "3,180", label: "home subscribers" },
  ],
};

export const roasts = {
  eyebrow: "02 · On the roaster this week",
  title: "Light roast coffee beans, fresh from Tuesday’s batch",
  order: ["gedeb-halo-beriti", "karogoto-aa", "el-diviso-pink-bourbon", "arbe-hills", "serra-clara", "los-cedros-honey", "la-loma", "murambi-hill", "kirimara-peaberry"],
  box: {
    /** The box sits behind this many coffees. */
    after: 3,
    label: "Tasting box",
    title: "Three origins, 3 x 100 g, one tasting card",
    text: "The easiest way to find your favourite light roast. NOK 279 with free shipping.",
  },
};

export const process = {
  eyebrow: "03 · How we roast",
  title: "From green bean to your cup in four careful steps",
  steps: [
    { title: "Sourcing at origin", text: "We cup every lot ourselves, at origin or from pre-shipment samples, and buy only coffees that score 86 points or higher." },
    { title: "Resting the green coffee", text: "Green beans rest in GrainPro bags at 18 °C in our Grünerløkka warehouse until their moisture settles." },
    { title: "Light roasting on Tuesdays", text: "Each origin gets its own profile on our 15 kg Loring. Development time stays short to keep acidity sweet, never sour." },
    { title: "Cupping and packing", text: "Every batch is cupped before it is packed. Bags are sealed with a one-way valve and shipped the same afternoon." },
  ],
};

export const subscriptions = {
  eyebrow: "04 · Subscriptions",
  title: "A coffee subscription that fits your brewing week",
  text: "Pause, skip or switch origins any time from your account. Free shipping in Norway on every plan.",
};

export const visit = {
  eyebrow: "05 · Visit the roastery café",
  title: "Coffee bar and roastery in Grünerløkka, Oslo",
  rows: [
    { label: "Address", value: "Thorvald Meyers gate 58, 0552 Oslo" },
    { label: "Mon to Fri", value: "07:30 to 17:00" },
    { label: "Sat and Sun", value: "09:00 to 17:00" },
    { label: "Free cupping", value: "Saturdays at 11:00" },
  ],
};

export const guidesIntro = {
  eyebrow: "06 · Brew guides",
  title: "How to brew light roast coffee at home",
};

export const review = {
  eyebrow: "07 · From a subscriber",
  quote: "“I used to think light roasts were sour. Three years into the Duo plan, the Karogoto is the reason I get up before the kids.”",
  name: "Henrik Solberg",
  role: "Duo subscriber since 2023, Bergen",
  rating: "4.9 / 5",
  count: "from 1,214 reviews",
  image: "portrait" as ImageName,
};

export const faqIntro = {
  eyebrow: "08 · Questions",
  title: "Coffee subscription and brewing FAQ",
};

export const newsletter = {
  eyebrow: "Freshly roasted, every other Tuesday",
  title: "Get your first bag of Kobolt coffee with 30% off",
  text: "Join 3,180 subscribers. We also send one short email per roast with tasting notes and brew recipes.",
  button: "Claim 30% off my first bag",
  small: "No spam. Unsubscribe in one click.",
};
