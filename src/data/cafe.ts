export const menu: { title: string; items: { name: string; note: string; price: number }[] }[] = [
  {
    title: "Black",
    items: [
      { name: "Batch brew", note: "Changes every Wednesday, free refill", price: 42 },
      { name: "Pour over", note: "Any bag on the shelf, brewed for you", price: 68 },
      { name: "Espresso", note: "Pulled long, served with sparkling water", price: 40 },
      { name: "Iced filter", note: "Hot brewed over ice, all year", price: 58 },
    ],
  },
  {
    title: "With milk",
    items: [
      { name: "Cortado", note: "Serra Clara, equal parts milk", price: 48 },
      { name: "Cappuccino", note: "Whole milk from Gudbrandsdalen or oat", price: 54 },
      { name: "Flat white", note: "Double shot, thin foam", price: 58 },
    ],
  },
  {
    title: "From the oven",
    items: [
      { name: "Cardamom bun", note: "Baked at seven, gone by eleven", price: 49 },
      { name: "Sourdough and brown cheese", note: "With sour cherry jam", price: 72 },
      { name: "Almond cake", note: "Gluten free, not an afterthought", price: 56 },
    ],
  },
];

export const cupping = {
  title: "Free cupping, Saturdays at 11:00",
  text: "Five coffees, a dozen spoons and one long table next to the roaster. We taste whatever came out of Tuesday’s batch, plus one sample we have not decided on yet. You get a vote.",
  facts: [
    { label: "Lasts", value: "45 minutes" },
    { label: "Places", value: "12, first come" },
    { label: "Language", value: "Norwegian and English" },
    { label: "Bring", value: "No perfume, please" },
  ],
};

export type Course = { id: string; name: string; when: string; price: number; text: string; learn: string[] };

export const courses: Course[] = [
  {
    id: "home-filter",
    name: "Better filter coffee at home",
    when: "First Thursday of the month, 17:30 to 19:30",
    price: 690,
    text: "Six people, three brewers and a lot of tasting. Bring the coffee you drink at home and we will find out what it needs.",
    learn: ["Reading a grind setting", "Ratio, heat and time", "Fixing a sour or bitter cup"],
  },
  {
    id: "espresso-basics",
    name: "Espresso basics",
    when: "Second Thursday of the month, 17:30 to 20:30",
    price: 1190,
    text: "Two people per machine. You dial in a light roast from zero and pull at least fifteen shots before you go home, wide awake.",
    learn: ["Dose, yield and time", "Puck preparation", "Tasting for extraction"],
  },
  {
    id: "milk-and-latte-art",
    name: "Milk and latte art",
    when: "Third Thursday of the month, 17:30 to 19:30",
    price: 890,
    text: "Forty litres of milk, no judgement. We start with texture, move on to hearts and end with something that is almost a tulip.",
    learn: ["Stretching and rolling milk", "Pour height and speed", "Cleaning a steam wand well"],
  },
];

export const directions = [
  { by: "Tram", text: "Trams run through Grünerløkka. Check Ruter for the line and stop on the day you travel." },
  { by: "On foot", text: "About 25 minutes from Oslo S. Follow the river Akerselva north and turn right at Grünerløkka." },
  { by: "Bike", text: "There are racks along the street, and a pump behind the bar if you need one." },
  { by: "Step-free", text: "The door is level with the pavement and there is an accessible toilet on the ground floor." },
];

/** A map of the neighbourhood, not a pin on a real business. */
export const mapUrl = "https://www.openstreetmap.org/#map=15/59.9230/10.7580";
