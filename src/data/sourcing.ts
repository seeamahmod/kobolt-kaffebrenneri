import { coffees } from "./coffees";

export const principles = [
  { title: "We come back", text: "Once a coffee is on our shelf we aim to buy it for at least five harvests. A single great year helps us. Five good ones help the farm." },
  { title: "We fix the price first", text: "The number is agreed before picking starts, based on what the lot costs to produce, not on the exchange in New York." },
  { title: "We pay quickly", text: "Sixty per cent when the contract is signed and the rest when the coffee is on the ship, not when it is sold in Oslo." },
  { title: "We say no in person", text: "If a lot scores below 86 we do not buy it, but we send the cupping notes and talk through what happened." },
];

/** Reference used in the report: 1.80 USD per lb, in USD per kg. */
export const referenceMinimum = 3.97;
export const averagePaid = coffees.reduce((sum, c) => sum + c.paid, 0) / coffees.length;
export const multiple = (paid: number) => `${(paid / referenceMinimum).toFixed(1)}x`;

/** Where the money goes for one 250 g bag at NOK 189. Adds up to 189. */
export const bagBreakdown = [
  { label: "Green coffee, paid to the producer", nok: 31 },
  { label: "Freight, insurance and storage", nok: 9 },
  { label: "Roasting, packing and the bag", nok: 34 },
  { label: "Wages at the roastery", nok: 47 },
  { label: "Rent, power and everything dull", nok: 29 },
  { label: "Food VAT, 15%", nok: 25 },
  { label: "Left over for next year", nok: 14 },
];

export const reportNotes = [
  "Prices are shown in USD per kilo of green coffee, at the point of export.",
  "The reference is 1.80 USD per lb for washed Arabica, which is 3.97 USD per kilo.",
  "The average is a simple average of the nine lots, not weighted by volume.",
];
