import { Link } from "react-router-dom";
import { CircleInfo } from "../components/icons";
import { PageIntro } from "../components/PageIntro";
import { coffees } from "../data/coffees";
import { averagePaid, bagBreakdown, multiple, referenceMinimum, reportNotes } from "../data/sourcing";
import { nok } from "../lib/money";

const byPrice = [...coffees].sort((a, b) => b.paid - a.paid);
const highest = byPrice[0].paid;
const bagTotal = bagBreakdown.reduce((sum, b) => sum + b.nok, 0);

export default function Transparency() {
  return (
    <>
      <PageIntro
        here="Transparency report"
        trail={[{ label: "Our sourcing", to: "/our-sourcing" }]}
        title="Coffee transparency report 2026"
        aside={
          <p className="flex max-w-88 gap-3 rounded-card bg-frost p-5 text-[14px] leading-[1.5]">
            <CircleInfo className="mt-0.5 shrink-0 text-cobalt" />
            Concept figures. Kobolt is an imagined company, so these prices were made up to show how a report could look.
          </p>
        }
      >
        <p>What we paid for each lot, compared with the Fairtrade minimum, and where the money goes when you buy a bag.</p>
      </PageIntro>
      <section className="bg-cobalt text-white">
        <dl className="wrap grid gap-10 py-14 sm:grid-cols-3 lg:py-20">
          {[
            [multiple(averagePaid), "the Fairtrade minimum, on average"],
            [`$${averagePaid.toFixed(2)}`, "average price per kilo of green coffee"],
            [String(coffees.length), "lots, all of them listed below"],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end gap-3 border-t border-cobalt-line pt-6">
              <dt className="text-frost">{label}</dt>
              <dd className="font-display text-[clamp(56px,7vw,96px)] leading-none tracking-[-0.04em]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="section-y wrap flex flex-col gap-10">
        <h2 className="heading-lg">Lot by lot</h2>
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Concept figures: price paid per kilo of green coffee for each lot</caption>
          <thead>
            <tr className="text-[14px] text-slate">
              <th scope="col" className="pb-3 font-medium">Coffee</th>
              <th scope="col" className="pb-3 font-medium max-md:hidden">Origin</th>
              <th scope="col" className="w-[36%] pb-3 font-medium max-lg:hidden">Paid, compared with the minimum</th>
              <th scope="col" className="pb-3 text-right font-medium">USD per kg</th>
              <th scope="col" className="pb-3 pl-4 text-right font-medium">Multiple</th>
            </tr>
          </thead>
          <tbody>
            {byPrice.map((c) => (
              <tr key={c.slug} className="border-t border-line">
                <th scope="row" className="py-4 pr-4 font-medium">
                  <Link to={`/coffees/${c.slug}`} className="inline-block min-h-6 hover:text-cobalt">{c.name}</Link>
                </th>
                <td className="py-4 pr-4 text-slate max-md:hidden">{c.region}, {c.country}</td>
                <td className="py-4 pr-10 max-lg:hidden">
                  <span aria-hidden="true" className="relative block h-3 rounded-full bg-frost">
                    <span data-fill className="absolute inset-y-0 left-0 rounded-full bg-cobalt" style={{ width: `${(c.paid / highest) * 100}%` }} />
                    <span className="absolute -inset-y-1 w-0.5 bg-ink" style={{ left: `${(referenceMinimum / highest) * 100}%` }} />
                  </span>
                </td>
                <td className="py-4 text-right tabular-nums">{c.paid.toFixed(2)}</td>
                <td className="py-4 pl-4 text-right font-semibold tabular-nums">{multiple(c.paid)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="flex flex-col gap-1.5 text-[14px] leading-[1.6] text-slate">
          {reportNotes.map((n) => (
            <li key={n}>{n}</li>
          ))}
          <li className="max-lg:hidden">The dark mark on each bar shows the minimum.</li>
        </ul>
      </section>
      <section className="bg-stone">
        <div className="section-y wrap grid gap-12 lg:grid-cols-[392px_1fr] lg:gap-24">
          <div className="flex flex-col gap-6">
            <h2 className="heading-lg">Inside one {nok(bagTotal)} bag</h2>
            <p className="leading-[1.6] text-slate">The coffee itself is not the largest cost. People are, on both ends of the journey.</p>
          </div>
          <dl>
            {bagBreakdown.map((b) => (
              <div key={b.label} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 border-t border-line py-4">
                <dt>{b.label}</dt>
                <dd className="font-semibold tabular-nums">{nok(b.nok)}</dd>
                <span aria-hidden="true" className="col-span-full block h-1.5">
                  <span data-fill className="block h-full rounded-full bg-cobalt" style={{ width: `${(b.nok / bagTotal) * 100 * 3}%` }} />
                </span>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
