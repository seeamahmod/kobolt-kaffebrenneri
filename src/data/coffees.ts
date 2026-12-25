import type { ImageName } from "./images";

export const processes = ["Washed", "Natural", "Honey"] as const;
export const brewMethods = ["Pour over", "AeroPress", "French press", "Espresso"] as const;
export type Process = (typeof processes)[number];
export type BrewMethod = (typeof brewMethods)[number];

export type Coffee = {
  slug: string;
  name: string;
  country: string;
  region: string;
  process: Process;
  variety: string;
  notes: string;
  tag?: string;
  /** NOK for 250 g */
  price: number;
  image: ImageName;
  alt: string;
  intro: string;
  /** 1 to 5 */
  profile: { acidity: number; sweetness: number; body: number };
  brews: BrewMethod[];
  score: number;
  farm: { name: string; altitude: string; harvest: string; since: number; story: string };
  /** Concept figure: USD per kg of green coffee paid at export */
  paid: number;
  recipe: { method: BrewMethod; dose: number; water: number; temp: number; grind: string; time: string; tip: string; guide: string };
};

export const coffees: Coffee[] = [
  {
    slug: "gedeb-halo-beriti",
    name: "Gedeb Halo Beriti",
    country: "Ethiopia",
    region: "Gedeb",
    process: "Washed",
    variety: "Heirloom",
    notes: "Jasmine, bergamot, white peach",
    tag: "New lot",
    price: 189,
    image: "bag-white",
    alt: "White coffee bag on a grey stone block with a small pile of light roasted beans",
    intro: "The coffee we hand to people who say they do not like black coffee. It smells of jasmine in the grinder, pours the colour of tea and finishes like the last bite of a white peach.",
    profile: { acidity: 4, sweetness: 4, body: 2 },
    brews: ["Pour over", "AeroPress"],
    score: 88,
    farm: {
      name: "Halo Beriti washing station",
      altitude: "1,950 to 2,150 m",
      harvest: "November to January",
      since: 2019,
      story: "Around 450 families carry their ripe cherries to the station on foot, most from plots smaller than a football pitch. The parchment dries on raised beds for twelve days and is turned by hand every hour the sun is out.",
    },
    paid: 9.6,
    recipe: { method: "Pour over", dose: 15, water: 250, temp: 96, grind: "Medium fine, like table salt", time: "3:00", tip: "Pour gently after the bloom. This coffee gives up its florals quickly and turns flat if you stir too hard.", guide: "pour-over-light-roast" },
  },
  {
    slug: "karogoto-aa",
    name: "Karogoto AA",
    country: "Kenya",
    region: "Nyeri",
    process: "Washed",
    variety: "SL28, SL34",
    notes: "Red currant, rhubarb, cane sugar",
    tag: "Staff pick",
    price: 214,
    image: "bag-pale",
    alt: "Pale blue coffee bag on a linen cloth beside a cobalt mug of black coffee",
    intro: "Sharp in the way red currants are sharp: bright first, then very sweet. Four of the six people who work at the roaster drink this one at home.",
    profile: { acidity: 5, sweetness: 4, body: 3 },
    brews: ["Pour over", "AeroPress", "French press"],
    score: 89,
    farm: {
      name: "Karogoto factory",
      altitude: "1,700 to 1,850 m",
      harvest: "October to December",
      since: 2018,
      story: "In Kenya a factory is a washing station. Karogoto ferments overnight, washes in clean river water and then soaks the beans for another full day, which is where that clean, sparkling cup begins.",
    },
    paid: 12.4,
    recipe: { method: "AeroPress", dose: 16, water: 230, temp: 94, grind: "Medium, like coarse sand", time: "2:15", tip: "Brew it inverted and let the cup cool for five minutes. The rhubarb only shows up below 60 °C.", guide: "inverted-aeropress" },
  },
  {
    slug: "el-diviso-pink-bourbon",
    name: "El Diviso Pink Bourbon",
    country: "Colombia",
    region: "Huila",
    process: "Natural",
    variety: "Pink Bourbon",
    notes: "Raspberry, hibiscus, cocoa nib",
    tag: "Limited, 60 bags",
    price: 246,
    image: "bag-black",
    alt: "Matt black coffee bag with a paper tag, green coffee beans scattered around it",
    intro: "One small lot, one roast, sixty bags. Dried inside the whole cherry, so it tastes of raspberry jam and hibiscus with a dry snap of cocoa at the end.",
    profile: { acidity: 4, sweetness: 5, body: 4 },
    brews: ["Pour over", "Espresso"],
    score: 90,
    farm: {
      name: "El Diviso",
      altitude: "1,750 m",
      harvest: "May to July",
      since: 2021,
      story: "Pink Bourbon is hard to grow and harder to pick, because a ripe cherry is the colour of an unripe one on other trees. The pickers at El Diviso check every cherry with a sugar meter before it goes to the drying room.",
    },
    paid: 15.2,
    recipe: { method: "Espresso", dose: 18, water: 45, temp: 94, grind: "Fine, slightly coarser than a classic espresso", time: "0:28", tip: "Pull it long. A 1:2.5 shot keeps the raspberry and loses the sharp edge.", guide: "light-roast-espresso" },
  },
  {
    slug: "arbe-hills",
    name: "Arbe Hills",
    country: "Ethiopia",
    region: "Sidama",
    process: "Natural",
    variety: "Heirloom",
    notes: "Blueberry, lavender, honey",
    price: 198,
    image: "bag-cobalt",
    alt: "Cobalt blue coffee bag on a grey stone block with light roasted beans",
    intro: "Our namesake bag for a reason. Loud blueberry on the nose, lavender in the middle, and a honey sweetness that stays after the cup is empty.",
    profile: { acidity: 3, sweetness: 5, body: 3 },
    brews: ["Pour over", "AeroPress", "French press"],
    score: 88,
    farm: {
      name: "Arbe Hills smallholders",
      altitude: "2,000 to 2,200 m",
      harvest: "November to February",
      since: 2020,
      story: "The cherries dry whole for almost three weeks on beds that sit just below the ridge. Nights are cold there, so drying slows down after sunset and the fruit never turns boozy.",
    },
    paid: 9.1,
    recipe: { method: "Pour over", dose: 15, water: 240, temp: 93, grind: "Medium, like coarse sand", time: "2:50", tip: "Use slightly cooler water than for a washed coffee. It keeps the fruit clean.", guide: "iced-filter-coffee" },
  },
  {
    slug: "los-cedros-honey",
    name: "Los Cedros Honey",
    country: "Honduras",
    region: "Santa Bárbara",
    process: "Honey",
    variety: "Pacas",
    notes: "Apricot, caramel, orange zest",
    price: 179,
    image: "bag-clay",
    alt: "Clay coloured coffee bag on a grey stone block with light roasted beans",
    intro: "An easy cup with a soft landing. The fruit layer stays on while the bean dries, which turns the sweetness up from sugar to caramel.",
    profile: { acidity: 3, sweetness: 5, body: 3 },
    brews: ["Pour over", "French press", "Espresso"],
    score: 87,
    farm: {
      name: "Finca Los Cedros",
      altitude: "1,550 m",
      harvest: "February to April",
      since: 2017,
      story: "Our longest partnership. The first year we bought three bags. This year the family built a covered drying patio, and we agreed the price before they poured the concrete.",
    },
    paid: 8.4,
    recipe: { method: "French press", dose: 30, water: 500, temp: 95, grind: "Medium coarse, like sea salt", time: "6:00", tip: "Break the crust at four minutes, skim, then leave it alone for two more.", guide: "cleaner-french-press" },
  },
  {
    slug: "murambi-hill",
    name: "Murambi Hill",
    country: "Burundi",
    region: "Kayanza",
    process: "Washed",
    variety: "Red Bourbon",
    notes: "Black tea, fig, brown sugar",
    price: 185,
    image: "bag-sage",
    alt: "Sage green coffee bag on a grey stone block with light roasted beans",
    intro: "Quiet and very good company. Think of a strong black tea with a spoon of brown sugar and something dark and figgy underneath.",
    profile: { acidity: 3, sweetness: 4, body: 3 },
    brews: ["Pour over", "AeroPress", "French press"],
    score: 87,
    farm: {
      name: "Murambi washing station",
      altitude: "1,800 m",
      harvest: "March to June",
      since: 2022,
      story: "The station sits on one hill and buys only from that hill. Growers are paid twice: once when they deliver, and again when the lot has been cupped and sold.",
    },
    paid: 7.9,
    recipe: { method: "Pour over", dose: 16, water: 260, temp: 95, grind: "Medium fine, like table salt", time: "3:10", tip: "A good first coffee for a new grinder. It forgives a setting that is one click off.", guide: "pour-over-light-roast" },
  },
  {
    slug: "serra-clara",
    name: "Serra Clara",
    country: "Brazil",
    region: "Cerrado",
    process: "Natural",
    variety: "Yellow Catuaí",
    notes: "Hazelnut, milk chocolate, dried apple",
    price: 159,
    image: "bag-sand",
    alt: "Sand coloured coffee bag on a linen cloth beside a cobalt mug of black coffee",
    intro: "The roundest coffee on the shelf and the one we use for milk drinks in the café. Low acidity, lots of hazelnut, no bitterness to hide.",
    profile: { acidity: 2, sweetness: 4, body: 5 },
    brews: ["Espresso", "French press"],
    score: 86,
    farm: {
      name: "Fazenda Serra Clara",
      altitude: "1,150 m",
      harvest: "June to August",
      since: 2016,
      story: "The first farm we ever bought from. The Cerrado has a dry harvest, so the cherries can sun dry on open patios without a drop of rain to spoil them.",
    },
    paid: 5.9,
    recipe: { method: "Espresso", dose: 18, water: 40, temp: 93, grind: "Fine, like powdered sugar with some grit", time: "0:30", tip: "Works in a moka pot too. Take it off the heat as soon as it starts to gurgle.", guide: "moka-pot-light-roast" },
  },
  {
    slug: "la-loma",
    name: "La Loma",
    country: "Colombia",
    region: "Huila",
    process: "Washed",
    variety: "Caturra",
    notes: "Red apple, panela, almond",
    price: 174,
    image: "bag-rose",
    alt: "Rose coloured coffee bag on a linen cloth beside a cobalt mug of black coffee",
    intro: "Our everyday filter coffee. Crisp like a red apple, sweet like panela, and steady enough that you can brew it half asleep.",
    profile: { acidity: 3, sweetness: 4, body: 3 },
    brews: ["Pour over", "AeroPress", "French press", "Espresso"],
    score: 86,
    farm: {
      name: "Finca La Loma",
      altitude: "1,680 m",
      harvest: "October to January",
      since: 2019,
      story: "Two sisters run the farm and the tiny wet mill beside the house. They keep one row of trees unpicked each year to study how late a cherry can ripen before it tips over.",
    },
    paid: 8.2,
    recipe: { method: "Pour over", dose: 30, water: 500, temp: 95, grind: "Medium, like coarse sand", time: "4:00", tip: "Scales up well. Use this recipe when you brew for two or fill a flask for the forest.", guide: "pour-over-light-roast" },
  },
  {
    slug: "kirimara-peaberry",
    name: "Kirimara Peaberry",
    country: "Kenya",
    region: "Nyeri",
    process: "Washed",
    variety: "SL28, Ruiru 11",
    notes: "Blackcurrant, tomato leaf, grapefruit",
    price: 209,
    image: "bag-lilac",
    alt: "Lilac coffee bag on a linen cloth beside a cobalt mug of black coffee",
    intro: "Peaberries are the round beans that grow alone in the cherry. This lot is all peaberry, and all blackcurrant, with a green, savoury edge that wakes you up.",
    profile: { acidity: 5, sweetness: 3, body: 3 },
    brews: ["Pour over", "AeroPress"],
    score: 88,
    farm: {
      name: "Kirimara growers",
      altitude: "1,800 m",
      harvest: "November to January",
      since: 2023,
      story: "Peaberries are sorted out by screen size after drying and are often blended away. We asked the growers to keep them apart, and we pay the same premium as for the largest AA grade.",
    },
    paid: 9,
    recipe: { method: "AeroPress", dose: 15, water: 220, temp: 92, grind: "Medium, like coarse sand", time: "2:00", tip: "Round beans roll in the grinder. Give it a tap halfway through so the dose comes out even.", guide: "inverted-aeropress" },
  },
];

export const coffeeBySlug = (slug: string | undefined) => coffees.find((c) => c.slug === slug);
export const originLine = (c: Coffee) => `${c.country} · ${c.process} · ${c.variety}`;
export const countries = [...new Set(coffees.map((c) => c.country))].sort();

export const bagSizes = [
  { id: "250", label: "250 g", factor: 1 },
  { id: "500", label: "500 g", factor: 1.9 },
  { id: "1000", label: "1 kg", factor: 3.6 },
] as const;
export type BagSize = (typeof bagSizes)[number]["id"];

export const grinds = [
  { id: "whole", label: "Whole bean" },
  { id: "espresso", label: "Espresso" },
  { id: "aeropress", label: "AeroPress" },
  { id: "filter", label: "Pour over" },
  { id: "press", label: "French press" },
] as const;
export type Grind = (typeof grinds)[number]["id"];

export const bagPrice = (c: Coffee, size: BagSize) => Math.round(c.price * (bagSizes.find((s) => s.id === size)?.factor ?? 1));
