import { Button, ButtonLink } from "../components/Button";
import { CoffeeCard } from "../components/CoffeeCard";
import { SelectField } from "../components/fields";
import { PageIntro } from "../components/PageIntro";
import { brewMethods, coffees, countries, processes, type Coffee } from "../data/coffees";
import { nok } from "../lib/money";
import { oneOf, useQuery } from "../lib/useQuery";

const sorts: Record<string, { label: string; by: (a: Coffee, b: Coffee) => number }> = {
  shelf: { label: "As on the shelf", by: () => 0 },
  low: { label: "Price, low to high", by: (a, b) => a.price - b.price },
  high: { label: "Price, high to low", by: (a, b) => b.price - a.price },
  bright: { label: "Brightest first", by: (a, b) => b.profile.acidity - a.profile.acidity || a.profile.body - b.profile.body },
  score: { label: "Cupping score", by: (a, b) => b.score - a.score },
};

const filters = [
  { key: "process", label: "Process", options: processes as readonly string[], test: (c: Coffee, v: string) => c.process === v },
  { key: "origin", label: "Origin", options: countries, test: (c: Coffee, v: string) => c.country === v },
  { key: "brew", label: "Brew method", options: brewMethods as readonly string[], test: (c: Coffee, v: string) => (c.brews as string[]).includes(v) },
];

export default function Coffees() {
  const { query, set } = useQuery();
  const chosen = filters.map((f) => ({ ...f, value: oneOf(query.get(f.key), f.options, "") }));
  const sort = oneOf(query.get("sort"), Object.keys(sorts), "shelf");
  const shown = coffees.filter((c) => chosen.every((f) => !f.value || f.test(c, f.value))).sort(sorts[sort].by);
  const active = chosen.some((f) => f.value);
  const clear = () => set({ process: null, origin: null, brew: null });

  return (
    <>
      <PageIntro here="Coffees" title="Nine light roast coffees, one Tuesday">
        <p>Every bag on this page comes from one farm or washing station and is roasted the same morning. Prices are for 250 g. They start at {nok(Math.min(...coffees.map((c) => c.price)))}.</p>
      </PageIntro>
      <section aria-label="Coffee list" className="bg-stone pt-10 pb-18 md:pb-24 lg:pt-14 lg:pb-32">
        <div className="wrap flex flex-col gap-10">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {chosen.map((f) => (
              <SelectField key={f.key} label={f.label} value={f.value} onChange={(e) => set({ [f.key]: e.target.value || null })}>
                <option value="">All</option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </SelectField>
            ))}
            <SelectField label="Sort by" value={sort} onChange={(e) => set({ sort: e.target.value === "shelf" ? null : e.target.value })}>
              {Object.entries(sorts).map(([id, s]) => (
                <option key={id} value={id}>{s.label}</option>
              ))}
            </SelectField>
          </div>
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-4">
            <h2 aria-live="polite" className="heading-sm">
              {shown.length === 1 ? "1 coffee" : `${shown.length} coffees`}
            </h2>
            {active && (
              <button type="button" onClick={clear} className="min-h-11 font-semibold text-cobalt underline underline-offset-4 hover:text-ink">Clear filters</button>
            )}
          </div>
          {shown.length ? (
            <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((c) => (
                <li key={c.slug} className="flex">
                  <CoffeeCard coffee={c} className="w-full" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-start gap-5 rounded-card bg-white p-8 md:p-12">
              <h3 className="heading-md">Nothing on the shelf matches all of that</h3>
              <p className="max-w-140 leading-[1.6] text-slate">We only keep nine coffees at a time, so narrow searches run dry quickly. Drop one filter, or let the tasting box decide for you.</p>
              <div className="flex flex-wrap gap-3">
                <Button onClick={clear}>Show all nine</Button>
                <ButtonLink to="/tasting-box" look="outline">Build a tasting box</ButtonLink>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
