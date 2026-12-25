export type Plan = {
  id: "solo" | "duo" | "studio";
  name: string;
  audience: string;
  price: number;
  amount: string;
  features: string[];
  tag?: string;
};

export const plans: Plan[] = [
  {
    id: "solo",
    name: "Solo",
    audience: "For one filter drinker",
    price: 189,
    amount: "250 g every 2 weeks",
    features: ["Roaster’s choice single origin", "Brew card with recipe", "Pause or skip any time"],
  },
  {
    id: "duo",
    name: "Duo",
    audience: "Most popular for homes",
    price: 349,
    amount: "2 x 250 g every 2 weeks",
    features: ["Two contrasting origins per box", "Early access to limited lots", "10% off café drinks in Oslo", "Pause or skip any time"],
    tag: "Most popular",
  },
  {
    id: "studio",
    name: "Studio",
    audience: "For small offices",
    price: 599,
    amount: "1 kg every week",
    features: ["Whole bean or ground to order", "Free brew training for your team", "Monthly invoice, no card needed"],
  },
];

export const planById = (id: string | null | undefined) => plans.find((p) => p.id === id);

export const tastes = [
  { id: "surprise", label: "Surprise me", text: "Whatever tasted best on the cupping table that week" },
  { id: "bright", label: "Bright and floral", text: "Washed coffees from Ethiopia and Kenya" },
  { id: "round", label: "Sweet and round", text: "Honduras, Brazil and the softer Colombians" },
  { id: "fruity", label: "Wild and fruity", text: "Naturals, with berries and jam" },
] as const;
export type Taste = (typeof tastes)[number]["id"];

export const planSteps = [
  { title: "We pick on Monday", text: "The team cups the week’s lots and matches one to the taste you chose. If a coffee has slipped since last week, it does not go in the box." },
  { title: "We roast on Tuesday", text: "Your bag is roasted, cooled and packed the same morning. The roast date and the batch number are stamped on the back." },
  { title: "It lands by Thursday", text: "Posten carries it to your mailbox. The box is 3 cm high, so you do not have to be home." },
];

export const planQuestions = [
  { q: "How do I skip a delivery?", a: "Every box would come with a reminder on the Friday before. Tap skip and the next roast is cancelled, with no fee and no question about why." },
  { q: "Can I change the grind later?", a: "Yes. Change the grind, the taste or the plan up to Monday at noon, and the following Tuesday’s roast is packed the new way." },
  { q: "Is there a minimum period?", a: "No. One delivery is a perfectly good subscription." },
];
