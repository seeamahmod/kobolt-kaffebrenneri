import type { ImageName } from "./images";

export type GearItem = { slug: string; name: string; price: number; kind: "Brewers" | "Tools" | "Cups and servers"; image: ImageName; alt: string; text: string };

export const gearKinds = ["Brewers", "Tools", "Cups and servers"] as const;

export const gear: GearItem[] = [
  { slug: "cobalt-dripper", name: "Cobalt pour over dripper", price: 329, kind: "Brewers", image: "gear-dripper", alt: "Cobalt blue ceramic pour over dripper on a white table", text: "Glazed ceramic with spiral ribs. Holds enough paper for one to four cups." },
  { slug: "hand-press", name: "Hand coffee press", price: 449, kind: "Brewers", image: "gear-press", alt: "Grey translucent hand press seen from above", text: "The forgiving one. Fits in a backpack and survives a drop on a cabin floor." },
  { slug: "french-press", name: "Steel frame French press", price: 599, kind: "Brewers", image: "gear-french-press", alt: "French press with a steel frame on a pale wooden table", text: "One litre in heat resistant glass, with a mesh fine enough for a clean cup." },
  { slug: "moka-pot", name: "Moka pot, three cups", price: 389, kind: "Brewers", image: "gear-moka", alt: "Black moka pot on a marble tray beside a cobalt mug", text: "Matt black aluminium for the hob. Pair it with Serra Clara." },
  { slug: "hand-grinder", name: "Hand grinder", price: 1190, kind: "Tools", image: "gear-grinder", alt: "White hand grinder with a wooden knob", text: "Steel burrs, clear steps and thirty seconds of work for one cup." },
  { slug: "brew-scale", name: "Brew scale with timer", price: 549, kind: "Tools", image: "gear-scale", alt: "Flat black brew scale on a grey table", text: "Reads to 0.1 g and starts timing at the first drop of water." },
  { slug: "gooseneck-kettle", name: "Gooseneck kettle", price: 899, kind: "Tools", image: "gear-kettle", alt: "Barista pouring from a steel gooseneck kettle", text: "A slow, thin pour you can aim. Works on induction." },
  { slug: "glass-server", name: "Glass server, 600 ml", price: 279, kind: "Cups and servers", image: "gear-server", alt: "Glass coffee server filled with black coffee, seen from above", text: "Thin glass so you can see the colour, and a spout that does not drip." },
  { slug: "cobalt-mug", name: "Cobalt mug", price: 219, kind: "Cups and servers", image: "gear-mug", alt: "Cobalt blue mug with black coffee on a linen cloth", text: "The mug from the café shelves. 300 ml, hand glazed, dishwasher safe." },
];

export const gearBySlug = (slug: string) => gear.find((g) => g.slug === slug);

export const kitSteps = [
  { title: "Start with the grinder", text: "Fresh grinding changes the cup more than any brewer does. If you only buy one thing, buy this." },
  { title: "Add a scale", text: "Coffee is a ratio. Without a scale you are guessing, and light roasts punish guessing." },
  { title: "Pick the brewer last", text: "All of ours make good coffee. Choose the one you would enjoy cleaning." },
];

export const giftAmounts = [250, 500, 1000] as const;
export const giftLimits = { min: 100, max: 5000 };
