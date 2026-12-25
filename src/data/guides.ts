import type { ImageName } from "./images";

/** `pour` is the share of all the water that is in the brewer when the step ends. */
export type BrewStep = { title: string; text: string; seconds: number; pour?: number };

export type Guide = {
  slug: string;
  title: string;
  method: string;
  minutes: number;
  image: ImageName;
  alt: string;
  intro: string;
  recipe: { dose: number; min: number; max: number; ratio: number; ratios: number[]; temp: string; grind: string };
  steps: BrewStep[];
  why: { title: string; text: string }[];
  coffees: string[];
};

export const guides: Guide[] = [
  {
    slug: "inverted-aeropress",
    title: "The inverted AeroPress recipe we use for Kenyan coffees",
    method: "AeroPress",
    minutes: 4,
    image: "aeropress",
    alt: "AeroPress, glass server and black scale on a pale grey table, seen from above",
    intro: "Kenyan coffees are dense and full of acidity. They need contact time, and a standard AeroPress starts dripping before they get it. Turn the brewer upside down and nothing leaves until you say so.",
    recipe: { dose: 16, min: 10, max: 20, ratio: 14, ratios: [13, 14, 15, 16], temp: "94 °C", grind: "Medium, like coarse sand" },
    steps: [
      { title: "Bloom", text: "Plunger in, brewer upside down on the scale. Add the coffee, pour the first water and stir three times.", seconds: 30, pour: 0.25 },
      { title: "Fill", text: "Pour the rest in one slow stream, right up to a finger below the edge.", seconds: 20, pour: 1 },
      { title: "Steep", text: "Leave it alone. Rinse the paper filter in the cap while you wait.", seconds: 55 },
      { title: "Flip", text: "Screw on the cap, press out the air until you see coffee, and turn it onto a sturdy cup.", seconds: 10 },
      { title: "Press", text: "Slow and even, with the weight of your arm. Stop when it hisses.", seconds: 30 },
    ],
    why: [
      { title: "If it tastes sharp", text: "Give it fifteen more seconds of steeping before you touch the grinder. Kenyan coffees open up late." },
      { title: "If it tastes dry", text: "You pressed too hard or too long. The hiss is the signal to stop, not to push." },
      { title: "Safety first", text: "The flip is the risky part. Use a cup with thick walls, hold both pieces and do it over the sink the first few times." },
    ],
    coffees: ["karogoto-aa", "kirimara-peaberry"],
  },
  {
    slug: "cleaner-french-press",
    title: "A cleaner French press: grind size, bloom and a 6 minute steep",
    method: "French press",
    minutes: 5,
    image: "french-press",
    alt: "French press and two cobalt mugs on a wooden table by a window with snow on the roofs outside",
    intro: "Most French press coffee is muddy because the plunger stirs up everything that had just settled. This version barely uses the plunger at all, and tastes closer to a filter coffee with a heavier coat on.",
    recipe: { dose: 30, min: 15, max: 60, ratio: 16, ratios: [14, 15, 16, 17], temp: "95 °C", grind: "Medium coarse, like sea salt" },
    steps: [
      { title: "Bloom", text: "Pour enough water to wet every ground and give the pot a gentle swirl.", seconds: 40, pour: 0.2 },
      { title: "Fill", text: "Add the rest of the water. A thick crust floats to the top. Do not put the lid on.", seconds: 20, pour: 1 },
      { title: "Steep", text: "Walk away. The crust keeps the heat in.", seconds: 180 },
      { title: "Break and skim", text: "Push the crust down with a spoon, then lift off the pale foam and floating bits.", seconds: 30 },
      { title: "Settle", text: "Wait while the fine grounds sink to the bottom. This is the part everyone skips.", seconds: 90 },
    ],
    why: [
      { title: "Where the plunger goes", text: "Rest it just under the surface as a strainer, then pour. Never push it to the bottom." },
      { title: "Leave the last sip", text: "The bottom centimetre holds the fines. Leave it in the pot and the cup stays clean." },
      { title: "Brewing for four", text: "The timing does not change with the size of the pot. Only the numbers in the calculator do." },
    ],
    coffees: ["los-cedros-honey", "serra-clara", "murambi-hill"],
  },
  {
    slug: "light-roast-espresso",
    title: "Dialling in light roast espresso without the sour shots",
    method: "Espresso",
    minutes: 7,
    image: "espresso",
    alt: "Espresso running from a double spout portafilter into a small white cup",
    intro: "Light beans are harder and less soluble than dark ones, so the classic recipe leaves half the flavour behind in the puck. The fix is more water, more heat and a little patience.",
    recipe: { dose: 18, min: 14, max: 21, ratio: 2.5, ratios: [2, 2.5, 3], temp: "94 °C", grind: "Fine, slightly coarser than your dark roast setting" },
    steps: [
      { title: "Prepare", text: "Break up the clumps, level the bed and tamp once, flat. Flush the group for two seconds.", seconds: 20 },
      { title: "Pre-infuse", text: "Let the puck soak at low pressure until the first drops show.", seconds: 8 },
      { title: "Pull", text: "Go to full pressure and stop the shot by weight, not by colour.", seconds: 22, pour: 1 },
      { title: "Rest", text: "Stir the cup and let it cool for half a minute. Hot espresso hides its sweetness.", seconds: 30 },
    ],
    why: [
      { title: "Sour and thin", text: "Pull a longer shot before you grind finer. Going from 1:2 to 1:2.5 solves it more often than not." },
      { title: "Bitter and dry", text: "The water is finding a crack in the puck. Spend more time on breaking up the clumps." },
      { title: "Give it time", text: "Light roasts are full of gas. Espresso is best from day 14 after the roast date, not day 4." },
    ],
    coffees: ["el-diviso-pink-bourbon", "serra-clara", "la-loma"],
  },
  {
    slug: "pour-over-light-roast",
    title: "A pour over recipe for light roasts you can do half awake",
    method: "Pour over",
    minutes: 4,
    image: "v60-kit",
    alt: "White hand grinder, black scale and cobalt dripper on a white table",
    intro: "Three pours, one swirl, no spirals. We stripped this recipe down for the café, where whoever is on bar has to repeat it eighty times before lunch.",
    recipe: { dose: 15, min: 12, max: 36, ratio: 16.5, ratios: [15, 16, 16.5, 17], temp: "96 °C", grind: "Medium fine, like table salt" },
    steps: [
      { title: "Bloom", text: "Rinse the paper, add the coffee and pour the first water. Swirl until no dry spots are left.", seconds: 45, pour: 0.2 },
      { title: "Second pour", text: "A steady stream in the middle, about the width of a coin.", seconds: 40, pour: 0.6 },
      { title: "Third pour", text: "Same again, up to the final weight. One gentle swirl to flatten the bed.", seconds: 40, pour: 1 },
      { title: "Drain", text: "Let it run dry. A flat bed with no holes means you did it right.", seconds: 55 },
    ],
    why: [
      { title: "It drains too fast", text: "Under two and a half minutes, grind finer. The water had no time to pick anything up." },
      { title: "It stalls", text: "Over four minutes, grind coarser or pour less hard. Fine dust is blocking the paper." },
      { title: "Water matters", text: "Boiling water is fine here. A light roast in a thin plastic or cold ceramic dripper loses heat fast." },
    ],
    coffees: ["gedeb-halo-beriti", "murambi-hill", "la-loma"],
  },
  {
    slug: "iced-filter-coffee",
    title: "Iced filter coffee, brewed hot over ice in three minutes",
    method: "Iced filter",
    minutes: 3,
    image: "iced",
    alt: "Tall glass of iced black coffee on a pale round table in a bright room",
    intro: "Cold brew takes a night and tastes of very little. Brew hot over ice instead: the heat pulls out the fruit, and the ice locks it in before it can escape.",
    recipe: { dose: 20, min: 12, max: 30, ratio: 9, ratios: [8, 9, 10], temp: "96 °C", grind: "Fine for filter, one step finer than your normal pour over" },
    steps: [
      { title: "Load the ice", text: "Fill the server with ice, about as many grams as you will pour in hot water minus a third.", seconds: 15 },
      { title: "Bloom", text: "Pour the first water over the grounds and let them swell.", seconds: 40, pour: 0.25 },
      { title: "Main pour", text: "Slow circles, all the way up. The coffee is strong now and will thin out as the ice melts.", seconds: 70, pour: 1 },
      { title: "Swirl", text: "Swirl the server until it feels cold in your hand, then pour over fresh ice.", seconds: 30 },
    ],
    why: [
      { title: "Use good ice", text: "Ice from the back of the freezer tastes of the freezer. It makes up a third of the drink." },
      { title: "Pick a fruity coffee", text: "Cold mutes sweetness and keeps acidity. Naturals still have plenty of both when they are ice cold." },
      { title: "Skip the milk", text: "Try it with a strip of orange peel first. You can always change your mind." },
    ],
    coffees: ["arbe-hills", "el-diviso-pink-bourbon"],
  },
  {
    slug: "moka-pot-light-roast",
    title: "Light roast in a moka pot: hot water in, heat off early",
    method: "Moka pot",
    minutes: 5,
    image: "moka",
    alt: "Black moka pot on a marble tray beside a cobalt mug in low sunlight",
    intro: "Every Norwegian cabin has a moka pot, and nearly every one of them burns the coffee. Two small changes are enough: start with hot water, and stop before it splutters.",
    recipe: { dose: 16, min: 12, max: 24, ratio: 9, ratios: [8, 9, 10], temp: "Just off the boil", grind: "Between espresso and pour over" },
    steps: [
      { title: "Fill with hot water", text: "Pour hot water up to the valve, so the grounds do not bake while the base heats up.", seconds: 20, pour: 1 },
      { title: "Assemble", text: "Fill the basket level, do not press it down, and screw the top on with a towel.", seconds: 25 },
      { title: "Low heat, lid open", text: "Wait for a slow, honey-like stream. If it jumps, the heat is too high.", seconds: 90 },
      { title: "Stop early", text: "At the first pale foam, take it off and cool the base under the tap.", seconds: 15 },
    ],
    why: [
      { title: "It tastes burnt", text: "Lower the heat and stop sooner. The last ten millilitres hold most of the bitterness." },
      { title: "It is too strong", text: "Add hot water to the cup, not to the pot. The brewer only works when it is full." },
      { title: "Keep it clean", text: "A quick rinse and a dry cloth. The idea that old oil adds flavour is a myth, and a smelly one." },
    ],
    coffees: ["serra-clara", "los-cedros-honey"],
  },
];

export const guideBySlug = (slug: string | undefined) => guides.find((g) => g.slug === slug);
export const guideMeta = (g: Guide) => `${g.method} · ${g.minutes} min read`;
