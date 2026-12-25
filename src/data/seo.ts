import { coffees } from "./coffees";
import { faqGroups, homeFaq, type Faq } from "./faq";
import { guides } from "./guides";
import { articles } from "./journal";

export const site = {
  name: "Kobolt",
  lang: "en",
  dir: "ltr" as const,
  locale: "en_GB",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique, 30 to 60 characters, main keyword first */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects. Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const context = "https://schema.org";
const faqLd = (items: Faq[]) => ({
  "@context": context,
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
const listLd = (name: string, names: string[]) => ({
  "@context": context,
  "@type": "ItemList",
  name,
  itemListElement: names.map((n, i) => ({ "@type": "ListItem", position: i + 1, name: n })),
});

const guideMeta: Record<string, [title: string, description: string]> = {
  "inverted-aeropress": ["Inverted AeroPress recipe for Kenyan coffee | Kobolt", "An inverted AeroPress recipe for bright Kenyan coffee: 16 g of coffee, 224 g of water and a two and a half minute brew, with calculator and timer."],
  "cleaner-french-press": ["French press recipe with a 6 minute steep | Kobolt", "A cleaner French press in six minutes. Get the grind size, the bloom and the skim right, scale it with the calculator and follow the step timer."],
  "light-roast-espresso": ["Light roast espresso: dial in without sourness | Kobolt", "How to dial in light roast espresso: longer ratios, hotter water and a slow start. Includes a ratio calculator and a timer for every step of the shot."],
  "pour-over-light-roast": ["Pour over recipe for light roast coffee | Kobolt", "Three pours, one swirl and three minutes. Our bar recipe for light roast pour over, with a brew ratio calculator, step timer and fixes for slow brews."],
  "iced-filter-coffee": ["Iced filter coffee recipe, brewed over ice | Kobolt", "Brew light roast hot over ice in under three minutes and keep all the fruit. Recipe, calculator and step timer, and why we prefer it to cold brew."],
  "moka-pot-light-roast": ["Moka pot recipe for light roast coffee | Kobolt", "Make moka pot coffee that does not taste burnt: hot water in the base, low heat and an early stop. With a brew ratio calculator and a step timer."],
};

const articleDescriptions: Record<string, [title: string, description: string]> = {
  "what-first-crack-sounds-like": ["What first crack in coffee roasting sounds like | Kobolt", "First crack is the moment coffee beans pop in the drum. Here is what happens inside the bean, and why a light roast ends about ninety seconds later."],
  "how-to-taste-coffee-at-a-cupping": ["Coffee cupping for beginners: how to taste | Kobolt", "Never been to a coffee cupping? Smell twice, slurp loudly and say what you really taste. A short, friendly guide before our free Saturday table."],
  "a-price-agreed-before-the-harvest": ["Fixed coffee prices, agreed before harvest | Kobolt", "Why we agree on a fixed price with coffee growers before picking starts, and what that did for a drying patio at one farm in Santa Bárbara, Honduras."],
  "the-grinder-matters-more-than-the-brewer": ["Coffee grinder or brewer: what to buy first | Kobolt", "Eleven of twelve guests preferred a plastic cone with fresh grounds. Why a burr grinder changes your coffee more than an expensive brewer ever will."],
  "a-small-defence-of-milk": ["Milk in light roast coffee: a small defence | Kobolt", "Light roast bars have a reputation for frowning at milk. We think the skill is in the match, and share how we make a cortado with a round Brazilian."],
};

const originOf = (c: (typeof coffees)[number]) => `${c.region}, ${c.country}`;

/** One entry per real URL. The build pre-renders each one and lists it in the sitemap unless it is noindex. */
export const pages: PageMeta[] = [
  { path: "/", title: "Light roast coffee roastery and café in Oslo | Kobolt", description: "Light roasted specialty coffee from Grünerløkka, Oslo. Traceable single origins, roasted every Tuesday, plus subscriptions, brew guides and a café.", jsonLd: [faqLd(homeFaq)] },
  { path: "/coffees", title: "Light roast coffee beans, roasted weekly | Kobolt", description: "Nine single origin light roasts from Ethiopia, Kenya, Colombia, Honduras, Burundi and Brazil. Filter by process, origin and brew method to find yours.", jsonLd: [listLd("Light roast coffees", coffees.map((c) => c.name))] },
  ...coffees.map((c) => ({
    path: `/coffees/${c.slug}`,
    title: `${c.name}, ${c.country} light roast | Kobolt`,
    description: `${c.name} is a ${c.process.toLowerCase()} light roast from ${originOf(c)}, with notes of ${c.notes.toLowerCase().replace(/, ([^,]*)$/, " and $1")}. See the farm story and brew recipe.`,
  })),
  { path: "/tasting-box", title: "Coffee tasting box with three light roasts | Kobolt", description: "Pick any three of our nine light roasts and get 100 g of each with a tasting card. The easiest way to find the origin and process you like the most." },
  { path: "/subscriptions", title: "Coffee subscription in Norway, light roasts | Kobolt", description: "Choose Solo, Duo or Studio, tell us what you like and how you brew. A coffee subscription roasted on Tuesdays that you can pause or skip any time." },
  { path: "/basket", title: "Your basket of light roast coffee | Kobolt", description: "The coffees, gear and gift cards you have picked. The basket is saved in this browser only, and the shop is a concept, so nothing can be ordered.", noindex: true },
  { path: "/checkout", title: "Checkout for a concept shop | Kobolt", description: "The checkout stops here on purpose. Kobolt is a concept shop, so there is no payment, no address form and no order, only an honest explanation.", noindex: true },
  { path: "/brewing-gear", title: "Coffee brewing gear: grinders and drippers | Kobolt", description: "Drippers, presses, a hand grinder, a scale and the cobalt mug from the café. Nine pieces of brewing gear we use on the bar, and the order to buy them." },
  { path: "/gift-cards", title: "Coffee gift cards for beans and courses | Kobolt", description: "Write a name and a message, choose an amount and see the card change as you type. Good for light roast coffee, brewing gear and barista courses." },
  { path: "/roastery-cafe", title: "Roastery café in Grünerløkka, Oslo | Kobolt", description: "Opening hours, menu and directions for the Kobolt roastery café in Grünerløkka, with free cupping every Saturday at 11 and evening barista courses." },
  { path: "/brew-guides", title: "Brew guides for light roast coffee at home | Kobolt", description: "Six brew guides for AeroPress, French press, espresso, pour over, iced filter and moka pot, each with a brew ratio calculator and a step timer.", jsonLd: [listLd("Brew guides", guides.map((g) => g.title))] },
  ...guides.map((g) => ({
    path: `/brew-guides/${g.slug}`,
    title: guideMeta[g.slug][0],
    description: guideMeta[g.slug][1],
    jsonLd: [{ "@context": context, "@type": "Article", headline: g.title, inLanguage: site.lang }],
  })),
  { path: "/our-sourcing", title: "How we source single origin coffee | Kobolt", description: "Nine producers in six countries, fixed prices agreed before harvest and at least five years together. How a small Oslo roastery buys its green coffee." },
  { path: "/transparency-report", title: "Coffee transparency report 2026 | Kobolt", description: "Concept figures for what we pay per kilo of green coffee, lot by lot, compared with the Fairtrade minimum, and where the money goes in one 250 g bag." },
  { path: "/journal", title: "Coffee journal: roasting and tasting notes | Kobolt", description: "Stories from beside the roaster in Oslo: what first crack sounds like, how to taste at a cupping, and why the grinder matters more than the brewer." },
  ...articles.map((a) => ({
    path: `/journal/${a.slug}`,
    title: articleDescriptions[a.slug][0],
    description: articleDescriptions[a.slug][1],
    jsonLd: [{ "@context": context, "@type": "Article", headline: a.title, datePublished: a.iso, inLanguage: site.lang }],
  })),
  { path: "/wholesale", title: "Wholesale coffee for cafés and offices | Kobolt", description: "Light roast wholesale coffee for cafés, restaurants, offices and shops in Norway. Samples first, training on site and a fixed delivery day every week." },
  { path: "/careers", title: "Coffee jobs in Oslo: roaster and barista | Kobolt", description: "Three open roles at a small Oslo coffee roastery: production roaster, weekend barista and wholesale trainer. Read about the days and the benefits." },
  { path: "/faq", title: "Coffee FAQ: freshness, shipping, brewing | Kobolt", description: "How fresh is the coffee, what does shipping cost, why does my light roast taste sour? Straight answers about beans, subscriptions, orders and brewing.", jsonLd: [faqLd(faqGroups.flatMap((g) => g.items))] },
  { path: "/contact", title: "Contact the roastery in Grünerløkka | Kobolt", description: "Questions about an order, a subscription or a stubborn pour over? Find the opening hours and address, or try the contact form. It is a demo form." },
  { path: "/shipping-and-returns", title: "Coffee shipping and returns in Norway | Kobolt", description: "Shipping rates and delivery times for Norway and the Nordics, what you can return, and what we do when a parcel is late, lost or arrives damaged." },
  { path: "/privacy", title: "Privacy: no cookies, no tracking | Kobolt", description: "This website uses no cookies, no analytics and no accounts. Read what the basket keeps in your own browser and what happens to the demo forms." },
  { path: "/terms", title: "Terms for this concept website | Kobolt", description: "Kobolt Kaffebrenneri is an imagined company. Read what that means for the prices, the basket, the checkout, the brew guides, the photos and the code." },
];

export const notFound: PageMeta = {
  path: "/404",
  title: "Page not found, but the coffee is on | Kobolt",
  description: "This page does not exist or has moved. Go back to the nine light roast coffees on the shelf this week, or start again from the front page.",
  noindex: true,
};

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
