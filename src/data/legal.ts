export type LegalSection = { title: string; paragraphs: string[]; list?: string[] };

export const privacy: LegalSection[] = [
  { title: "The short version", paragraphs: ["This website does not collect personal data. There is no account, no analytics, no advertising and no cookie banner, because there are no cookies."] },
  { title: "What stays in your browser", paragraphs: ["When you add something to the basket, the product codes and quantities are saved in your browser’s local storage under the name kobolt-basket. The list never leaves your device. Empty the basket or clear your browser data and it is gone."] },
  {
    title: "Forms",
    paragraphs: ["The newsletter, contact, course and wholesale forms are demonstrations. They check what you typed, show a result on the page and then forget it."],
    list: ["Nothing is sent to a server", "Nothing is stored after you leave the page", "No email will ever arrive"],
  },
  { title: "Hosting", paragraphs: ["The pages are plain files served by a hosting provider. Like every web host, it may keep short technical logs, such as IP addresses and the time of a request, to keep the service safe. We do not read or combine them."] },
  { title: "Links to other sites", paragraphs: ["One link on the café page opens OpenStreetMap in a new tab. From there, their privacy policy applies."] },
];

export const terms: LegalSection[] = [
  { title: "What this website is", paragraphs: ["Kobolt Kaffebrenneri is an imagined company. The website was designed and built as a concept, to show how a small roastery could present itself. You cannot buy anything here, and no contract can be made through it."] },
  { title: "Prices and products", paragraphs: ["Coffees, farms, prices, opening hours, reviews and figures are invented for the design. Some place names are real, but nothing here should be read as a claim about a real farm, washing station or business."] },
  { title: "The basket and the checkout", paragraphs: ["The basket works so that you can try it. The checkout stops before payment on purpose. It never asks for a card number, an address or a phone number. If a page that looks like this one ever does, it is not ours."] },
  { title: "Brew guides", paragraphs: ["The recipes are real and we hope they work for you. Boiling water and pressurised brewers are hot, so take care, and follow the manual of your own equipment when it says something different."] },
  { title: "Photos and code", paragraphs: ["The source code is published under the MIT licence. Photos and the Kobolt name are part of the concept and are not covered by it."] },
];

export const shipping: LegalSection[] = [
  { title: "When we ship", paragraphs: ["Orders placed before Monday at noon are roasted on Tuesday morning and handed to Posten the same afternoon. Gear and gift cards leave within one working day."] },
  { title: "Returns", paragraphs: ["Unopened gear can come back within 14 days, and you pay the return postage. Coffee is food and is roasted to order, so we cannot take it back. If you do not like it, though, write to us. We would rather send you a different bag than have you drink one you regret."] },
  { title: "Late, lost or damaged", paragraphs: ["Tell us if a parcel has not arrived after five working days. We send a new one first and argue with the carrier afterwards. A photo of a damaged box is enough. Please do not post it back."] },
  { title: "Packaging", paragraphs: ["The bags are recyclable as plastic, including the valve. The box is cardboard with paper tape. If you live in Oslo, bring five empty bags to the café and the next batch brew is free."] },
];

export const shippingRates = [
  { to: "Norway, orders under NOK 500", price: "NOK 59", time: "1 to 2 working days" },
  { to: "Norway, NOK 500 and up", price: "Free", time: "1 to 2 working days" },
  { to: "Subscriptions and tasting boxes", price: "Free", time: "1 to 2 working days" },
  { to: "Sweden, Denmark and Finland", price: "NOK 129", time: "4 to 6 working days" },
  { to: "Collect at the café", price: "Free", time: "From Wednesday morning" },
];
