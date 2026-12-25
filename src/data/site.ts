export type NavLink = { label: string; to: string };

export const company = {
  name: "Kobolt Kaffebrenneri AS",
  email: "hei@koboltkaffe.no",
  address: "Thorvald Meyers gate 58, 0552 Oslo",
};

export const mainNav: NavLink[] = [
  { label: "Coffees", to: "/coffees" },
  { label: "Subscriptions", to: "/subscriptions" },
  { label: "Roastery café", to: "/roastery-cafe" },
  { label: "Brew guides", to: "/brew-guides" },
  { label: "Wholesale", to: "/wholesale" },
];

/** Shown under the main links in the phone menu. */
export const menuExtras: NavLink[] = [
  { label: "Tasting box", to: "/tasting-box" },
  { label: "Brewing gear", to: "/brewing-gear" },
  { label: "Gift cards", to: "/gift-cards" },
  { label: "Our sourcing", to: "/our-sourcing" },
  { label: "Journal", to: "/journal" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "All coffees", to: "/coffees" },
      { label: "Tasting box", to: "/tasting-box" },
      { label: "Subscriptions", to: "/subscriptions" },
      { label: "Brewing gear", to: "/brewing-gear" },
      { label: "Gift cards", to: "/gift-cards" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Roastery café", to: "/roastery-cafe" },
      { label: "Saturday cupping", to: "/roastery-cafe#cupping" },
      { label: "Barista courses", to: "/roastery-cafe#courses" },
      { label: "Wholesale", to: "/wholesale" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our sourcing", to: "/our-sourcing" },
      { label: "Transparency report", to: "/transparency-report" },
      { label: "Journal", to: "/journal" },
      { label: "Careers", to: "/careers" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
  { label: "Shipping and returns", to: "/shipping-and-returns" },
];

export const footerCopy = {
  about: "Kobolt Kaffebrenneri AS. Light roasted specialty coffee, roasted in Oslo since 2016.",
  legal: "© 2026 Kobolt Kaffebrenneri AS · Org. nr. 917 442 086",
  concept: "Concept website. Designed and developed by Seeam. This is not a real shop and nothing can be ordered.",
};
