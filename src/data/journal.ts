import type { ImageName } from "./images";

export type ArticleBlock = { heading?: string; paragraphs: string[]; quote?: string };
export type Article = {
  slug: string;
  title: string;
  kicker: string;
  date: string;
  iso: string;
  minutes: number;
  image: ImageName;
  alt: string;
  summary: string;
  body: ArticleBlock[];
  related: { label: string; to: string }[];
};

export const articles: Article[] = [
  {
    slug: "what-first-crack-sounds-like",
    title: "What first crack sounds like, and why we stop soon after",
    kicker: "Roasting",
    date: "1 December 2026",
    iso: "2026-12-01",
    minutes: 4,
    image: "hero",
    alt: "White drum roaster dropping light roasted beans into the cooling tray",
    summary: "There is a moment in every roast when the beans start popping like slow popcorn. Almost everything we do happens in the ninety seconds that follow.",
    body: [
      {
        paragraphs: [
          "Stand next to the roaster at around the nine minute mark and you will hear it. One pop, then nothing, then three at once, and then a sound like rain on a tin roof. That is first crack: the water trapped inside each bean has turned to steam and has finally forced its way out.",
          "Before that sound the coffee smells of hay and toast. After it, for the first time, it smells of coffee.",
        ],
      },
      {
        heading: "The ninety seconds that decide everything",
        paragraphs: [
          "From first crack we count. The bean is now making its own heat, and it is easy to let it run away. Leave it for three minutes and you taste the roast: cocoa, smoke, burnt sugar. Leave it for thirty seconds and you taste grass.",
          "We usually end somewhere between seventy and ninety seconds. The exact number changes with every lot, which is why each origin gets its own profile and why nobody is allowed to talk to the person at the roaster while the clock is running.",
        ],
        quote: "Leave it for three minutes and you taste the roast. Leave it for thirty seconds and you taste grass.",
      },
      {
        heading: "Listening with a notebook",
        paragraphs: [
          "The machine logs the temperature every second, and the curve is lovely to look at. But the ear is still faster than the probe. We write down the time of the first real pop by hand, on paper, for every batch. When a coffee tastes off on the cupping table, that note is the first thing we look for.",
          "If you visit on a Tuesday morning, come before nine and stand by the window. You will hear it too.",
        ],
      },
    ],
    related: [
      { label: "Visit the roastery café", to: "/roastery-cafe" },
      { label: "See this week’s coffees", to: "/coffees" },
    ],
  },
  {
    slug: "how-to-taste-coffee-at-a-cupping",
    title: "How to taste at a cupping without feeling silly",
    kicker: "Tasting",
    date: "17 November 2026",
    iso: "2026-11-17",
    minutes: 3,
    image: "cups",
    alt: "Three white cups in a row holding whole beans, ground coffee and brewed coffee",
    summary: "Yes, you are supposed to slurp. A short guide for anyone who has thought about coming on a Saturday and then stayed home.",
    body: [
      {
        paragraphs: [
          "Every Saturday at eleven we line up five coffees, hand out spoons and make a lot of noise. It costs nothing and you do not have to know anything. Still, the most common question at the door is: will I look stupid? No. Here is all you need.",
        ],
      },
      {
        heading: "Smell first, twice",
        paragraphs: [
          "Smell the dry grounds, then smell again after the water goes on. Do not search for jasmine. Ask something easier: is this closer to fruit, to nuts or to flowers? That is already a tasting note.",
        ],
      },
      {
        heading: "Slurp like you mean it",
        paragraphs: [
          "Take a spoonful and pull it in with plenty of air, the way children eat soup. It cools the coffee and sprays it across your whole mouth. The louder it is, the better it works, and by the third cup nobody in the room cares.",
          "Go down the line once while it is hot and once more when it is lukewarm. The cup you liked least at first often wins the second round.",
        ],
        quote: "The cup you liked least at first often wins the second round.",
      },
      {
        heading: "Say what you taste, not what you think you should",
        paragraphs: [
          "We have written down wet wool, birthday cake and the inside of a pencil case. All three were useful. Precise words come with practice. Honest ones you have already.",
        ],
      },
    ],
    related: [
      { label: "Saturday cupping", to: "/roastery-cafe#cupping" },
      { label: "Build a tasting box", to: "/tasting-box" },
    ],
  },
  {
    slug: "a-price-agreed-before-the-harvest",
    title: "Why we agree the price before the harvest starts",
    kicker: "Sourcing",
    date: "3 November 2026",
    iso: "2026-11-03",
    minutes: 5,
    image: "origin-hands",
    alt: "Two hands holding a heap of freshly dried green coffee beans",
    summary: "The world market can fall by a third while the cherries are still on the tree. Our growers should not have to watch that chart.",
    body: [
      {
        paragraphs: [
          "Most coffee is priced against an exchange in New York. The number moves every few seconds and has nothing to do with how good a coffee is, or what it cost to grow. A family can do everything right for a year and still sell at a loss because it rained in another country.",
        ],
      },
      {
        heading: "One number, one handshake",
        paragraphs: [
          "We work the other way round. In the months before harvest we ask each partner what it will cost to pick, process and dry the lot, and what they need on top to have a good year. Then we agree on a fixed price. It does not follow the market down, and if the market climbs above it, we sit down again.",
          "It makes our own year harder to plan. We think that is the right side of the table for the difficulty to be on.",
        ],
        quote: "It does not follow the market down, and if the market climbs above it, we sit down again.",
      },
      {
        heading: "What it changes at the farm",
        paragraphs: [
          "At Los Cedros the fixed price meant a loan for a covered drying patio could be signed in September instead of May. That patio is the reason this year’s honey lot tastes the way it does. A price is never only a price.",
          "Everything we pay is listed in the transparency report, lot by lot.",
        ],
      },
    ],
    related: [
      { label: "Read the transparency report", to: "/transparency-report" },
      { label: "Los Cedros Honey", to: "/coffees/los-cedros-honey" },
    ],
  },
  {
    slug: "the-grinder-matters-more-than-the-brewer",
    title: "Buy the grinder first, the fancy brewer later",
    kicker: "Equipment",
    date: "20 October 2026",
    iso: "2026-10-20",
    minutes: 3,
    image: "portafilters",
    alt: "Two portafilters on a white surface, one with whole beans and one with fine grounds",
    summary: "People ask which brewer we recommend. We answer with a question about their grinder, and we are sorry about that.",
    body: [
      {
        paragraphs: [
          "We ran a small test behind the bar. Same coffee, same water, two set-ups. One had an expensive brewer and beans ground three days earlier. The other had a plain plastic cone and beans ground on the spot. Eleven of twelve guests picked the plastic cone.",
        ],
      },
      {
        heading: "Why fresh grinding wins",
        paragraphs: [
          "A whole bean is a tiny sealed jar. Grinding it breaks thousands of lids at once, and most of the aroma is gone within minutes. No brewer can put it back.",
          "The second reason is size. Blade grinders chop beans into boulders and dust. The dust turns bitter while the boulders stay sour, and you get both in one cup. Burrs cut everything to roughly the same size, so it all finishes at the same time.",
        ],
      },
      {
        heading: "What we would buy",
        paragraphs: [
          "A hand grinder with steel burrs costs about as much as six bags of coffee and lasts for years. It takes thirty seconds a cup. Put on a song.",
        ],
        quote: "No brewer can put the aroma back.",
      },
    ],
    related: [
      { label: "Brewing gear", to: "/brewing-gear" },
      { label: "Pour over guide", to: "/brew-guides/pour-over-light-roast" },
    ],
  },
  {
    slug: "a-small-defence-of-milk",
    title: "A small defence of milk, from people who love black coffee",
    kicker: "In the café",
    date: "6 October 2026",
    iso: "2026-10-06",
    minutes: 3,
    image: "cortado",
    alt: "Espresso being poured over milk in a small glass on a terrazzo counter by a window",
    summary: "Nobody at Kobolt will sigh when you order a cortado. We have a coffee on the shelf that was bought for exactly that glass.",
    body: [
      {
        paragraphs: [
          "Light roast bars have a reputation. You ask for milk and somebody looks at you as if you had asked for ketchup. We think that is bad manners, and also bad thinking.",
        ],
      },
      {
        heading: "Milk is a flavour too",
        paragraphs: [
          "Warm milk is sweet, a little nutty and very soft. Put it with a bright Kenyan and the two fight. Put it with a round, chocolatey Brazilian and each makes the other better. The skill is in the match, not in saying no.",
          "That is why Serra Clara is always on our second grinder. It is roasted a touch longer than the rest, just enough to stand up to 100 ml of milk.",
        ],
        quote: "The skill is in the match, not in saying no.",
      },
      {
        heading: "How we make a cortado",
        paragraphs: [
          "Eighteen grams in, forty out, and the same amount of milk again, warmed to 58 °C. No warmer: past 65 °C the milk loses its sweetness and starts to smell of egg. Served in a glass, because it is nice to see the line between the two before you stir it away.",
        ],
      },
    ],
    related: [
      { label: "Serra Clara", to: "/coffees/serra-clara" },
      { label: "Café menu", to: "/roastery-cafe#menu" },
    ],
  },
];

export const articleBySlug = (slug: string | undefined) => articles.find((a) => a.slug === slug);
export const articleMeta = (a: Article) => `${a.kicker} · ${a.minutes} min read`;
