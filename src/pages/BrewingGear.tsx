import { useState } from "react";
import { AddButton } from "../components/AddButton";
import { ArrowLink } from "../components/Button";
import { Photo } from "../components/Img";
import { PageIntro } from "../components/PageIntro";
import { gear, gearKinds, kitSteps } from "../data/gear";
import { sku } from "../lib/catalogue";
import { nok } from "../lib/money";

const kinds = ["Everything", ...gearKinds] as const;

export default function BrewingGear() {
  const [kind, setKind] = useState<(typeof kinds)[number]>("Everything");
  const shown = gear.filter((g) => kind === "Everything" || g.kind === kind);

  return (
    <>
      <PageIntro here="Brewing gear" title="Coffee brewing gear we use ourselves">
        <p>Nine things, all of them on the bar in Grünerløkka right now. If something breaks there, it leaves this page.</p>
      </PageIntro>
      <section aria-label="Gear" className="wrap flex flex-col gap-10 pb-18 md:pb-24 lg:pb-32">
        <div role="group" aria-label="Show" className="flex flex-wrap gap-2">
          {kinds.map((k) => (
            <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)} className={`min-h-11 rounded-full border px-5 font-medium transition-colors ${k === kind ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
              {k}
            </button>
          ))}
        </div>
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((g) => (
            <li key={g.slug} className="flex flex-col gap-5">
              <Photo name={g.image} alt={g.alt} className="aspect-square" />
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-[24px] leading-[1.24] font-medium tracking-[-0.01em]">{g.name}</h2>
                <p className="leading-[1.5] text-slate">{g.text}</p>
              </div>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-line pt-4">
                <p className="leading-[1.2] font-semibold">{nok(g.price)}</p>
                <AddButton code={sku.gear(g.slug)} name={g.name} />
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-stone">
        <div className="section-y wrap grid gap-12 lg:grid-cols-[minmax(0,488fr)_minmax(0,736fr)] lg:gap-24">
          <div className="flex flex-col items-start gap-6">
            <h2 className="heading-lg">Buy it in this order</h2>
            <p className="leading-[1.6] text-slate">Most people start at the wrong end. A beautiful brewer with old, pre-ground coffee still makes old coffee.</p>
            <ArrowLink to="/journal/the-grinder-matters-more-than-the-brewer">Read why the grinder comes first</ArrowLink>
          </div>
          <ol>
            {kitSteps.map((s, i) => (
              <li key={s.title} data-reveal className="flex gap-8 border-t border-line py-9">
                <span aria-hidden="true" className="font-serif text-[32px] leading-none text-cobalt italic">0{i + 1}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="heading-sm">{s.title}</h3>
                  <p className="leading-[1.6] text-slate">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
