export type Faq = { q: string; a: string };

/** The five questions on the home page, in the order of the design. */
export const homeFaq: Faq[] = [
  {
    q: "How fresh is the coffee when it arrives?",
    a: "We roast on Tuesday mornings and ship the same afternoon with Posten. Most orders in Norway arrive within 48 hours, so beans reach you 2 to 4 days after roasting. Light roasts taste best from day 7 to day 35.",
  },
  {
    q: "What is the difference between light and dark roast coffee?",
    a: "Time and heat. A light roast leaves the drum shortly after first crack, so the flavours of the farm are still there: fruit, flowers, acidity. A dark roast stays in longer and tastes more of the roast itself, with smoke, bitterness and chocolate.",
  },
  {
    q: "Should I buy whole bean or ground coffee?",
    a: "Whole bean if you own a grinder of any kind, because ground coffee loses most of its aroma within a day or two. If you do not, choose your brewer in the grind menu and we grind the bag right before it is sealed.",
  },
  {
    q: "Can I pause or cancel my subscription?",
    a: "Yes, both. Pause for a holiday, skip a single box or stop altogether. Changes made before Monday at noon count for that week’s roast.",
  },
  {
    q: "Do you ship outside Norway?",
    a: "We ship to Sweden, Denmark and Finland for NOK 129, and it takes 4 to 6 days. We do not ship further, because the coffee would spend its best week in a van.",
  },
];

export const faqGroups: { id: string; title: string; items: Faq[] }[] = [
  { id: "coffee", title: "Coffee and freshness", items: homeFaq.slice(0, 3) },
  {
    id: "subscriptions",
    title: "Subscriptions",
    items: [
      homeFaq[3],
      { q: "What if I do not like the coffee in my box?", a: "Tell us which bag and what you tasted, and the next one is on us. We also adjust the taste setting so the same style does not turn up again." },
      { q: "Can I give a subscription as a gift?", a: "The simplest way is a gift card, since the person can then pick a plan, a grind and a start date that suit them." },
    ],
  },
  {
    id: "orders",
    title: "Orders and delivery",
    items: [
      homeFaq[4],
      { q: "What does shipping cost in Norway?", a: "NOK 59 for orders under NOK 500 and nothing above that. Subscriptions and tasting boxes always ship free." },
      { q: "Can I collect my order at the café?", a: "Yes. Orders are ready on the shelf behind the bar from Wednesday morning. Bring your name, not a printout." },
    ],
  },
  {
    id: "brewing",
    title: "Brewing",
    items: [
      { q: "Why does my light roast taste sour?", a: "Most likely it is under-extracted. Grind a little finer, use hotter water (94 to 96 °C) or brew for twenty seconds longer. Change one thing at a time." },
      { q: "Do I need special water?", a: "Oslo tap water is soft and works very well. If your water leaves scale in the kettle, a simple filter jug makes a clear difference." },
      { q: "How should I store the beans?", a: "In the bag, squeezed flat and closed, in a cupboard. Not in the fridge. If you buy a kilo, freeze half of it in a sealed bag and grind it from frozen." },
    ],
  },
];
