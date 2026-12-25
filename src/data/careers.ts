export type Job = { id: string; title: string; hours: string; place: string; intro: string; tasks: string[]; you: string[] };

export const jobs: Job[] = [
  {
    id: "production-roaster",
    title: "Production roaster",
    hours: "Full time, Monday to Friday",
    place: "Roastery, Grünerløkka",
    intro: "You run the Tuesday roast from first batch to last and own the profile for each lot. The other days are for sample roasting, cupping and keeping the machine clean enough to eat from.",
    tasks: ["Roast about 300 kg on a normal week", "Lead the Monday cupping", "Write the brew notes on the bag"],
    you: ["Two years at a roaster of any size", "Comfortable lifting 25 kg", "Curious, and calm at 05:30"],
  },
  {
    id: "weekend-barista",
    title: "Weekend barista",
    hours: "Part time, Saturday and Sunday",
    place: "Café, Grünerløkka",
    intro: "You make coffee for families, runners and people who have just moved to the street. On Saturdays you help host the cupping at eleven.",
    tasks: ["Work the bar and the brew station", "Host the table at the free cupping", "Close the café with one colleague"],
    you: ["You like people before noon", "Bar experience helps, kindness helps more", "English is fine, Norwegian is a plus"],
  },
  {
    id: "wholesale-trainer",
    title: "Wholesale trainer",
    hours: "80%, flexible days",
    place: "Oslo and Bergen",
    intro: "You visit the offices and restaurants that serve our coffee, fix what tastes wrong and teach the team until they can do it without you.",
    tasks: ["Train eight to ten new customers a month", "Dial in machines on site", "Teach one public course a month"],
    you: ["Strong espresso skills", "Driving licence", "You explain things without jargon"],
  },
];

export const benefits = [
  "Half a kilo of coffee a week, and permission to be picky about it",
  "One origin trip every second year for everyone, not only for buyers",
  "The same hourly rate for the same job, listed on the wall by the coat rack",
  "Closed between Christmas and New Year",
];
