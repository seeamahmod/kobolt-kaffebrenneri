export const wholesaleTypes = [
  { id: "cafe", title: "Cafés and restaurants", text: "A house espresso that works with milk, one rotating filter, and a trainer who picks up the phone.", from: "From 5 kg a week" },
  { id: "office", title: "Offices", text: "Beans that turn up before you run out. We set up the machine you already have, or help you choose one.", from: "From 2 kg a week" },
  { id: "shop", title: "Shops", text: "Retail bags with a roast date, a shelf card for each coffee, and returns on anything older than five weeks.", from: "From 12 bags" },
] as const;

export const wholesaleSteps = [
  { title: "A box of samples", text: "Three coffees picked for your machine, your water and your guests." },
  { title: "A visit", text: "We dial in the grinder with your team and leave a recipe on the wall." },
  { title: "A fixed day", text: "Roasted on Tuesday, on your counter by Thursday, every week." },
  { title: "A check-in", text: "Every quarter we come back, taste what you serve and fix what has drifted." },
];

export const wholesalePrices = [
  { volume: "2 to 9 kg a week", price: "NOK 329 per kg", training: "One session a year" },
  { volume: "10 to 24 kg a week", price: "NOK 299 per kg", training: "Two sessions a year" },
  { volume: "25 kg a week and up", price: "NOK 274 per kg", training: "Every quarter" },
];
