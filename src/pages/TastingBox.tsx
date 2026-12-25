import { useRef, useState } from "react";
import { Button } from "../components/Button";
import { SelectField } from "../components/fields";
import { Img } from "../components/Img";
import { Check, Plus } from "../components/icons";
import { PageIntro } from "../components/PageIntro";
import { coffees, grinds, originLine, type Grind } from "../data/coffees";
import { addToBasket } from "../lib/basket";
import { BOX_PRICE, BOX_SIZE, sku } from "../lib/catalogue";
import { nok } from "../lib/money";

const suggestions = [
  { label: "One of each process", slugs: ["gedeb-halo-beriti", "arbe-hills", "los-cedros-honey"] },
  { label: "Bright and loud", slugs: ["karogoto-aa", "kirimara-peaberry", "el-diviso-pink-bourbon"] },
  { label: "Easy mornings", slugs: ["serra-clara", "la-loma", "murambi-hill"] },
];

export default function TastingBox() {
  const [picked, setPicked] = useState<string[]>([]);
  const [grind, setGrind] = useState<Grind>("whole");
  const button = useRef<HTMLButtonElement>(null);
  const full = picked.length === BOX_SIZE;
  const missing = BOX_SIZE - picked.length;

  const toggle = (slug: string) => setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : p.length < BOX_SIZE ? [...p, slug] : p));

  return (
    <>
      <PageIntro here="Tasting box" title="Build a coffee tasting box">
        <p>Pick three of the nine. You get 100 g of each, enough for about five cups, and one card to write down what you think. {nok(BOX_PRICE)} with free shipping.</p>
      </PageIntro>
      <div className="wrap grid items-start gap-10 pb-18 md:pb-24 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 lg:pb-32">
        <section aria-labelledby="pick" className="flex flex-col gap-6">
          <h2 id="pick" className="heading-md">Pick three</h2>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-slate">Or start with</span>
            {suggestions.map((s) => (
              <button key={s.label} type="button" onClick={() => setPicked(s.slugs)} className="min-h-11 rounded-full border border-line bg-white px-5 font-medium hover:border-ink">
                {s.label}
              </button>
            ))}
          </div>
          <ul className="border-t border-line">
            {coffees.map((c) => {
              const on = picked.includes(c.slug);
              return (
                <li key={c.slug} className="border-b border-line">
                  <button
                    type="button"
                    aria-pressed={on}
                    disabled={full && !on}
                    onClick={() => toggle(c.slug)}
                    className="flex w-full items-center gap-4 py-4 text-left transition-opacity hover:text-cobalt disabled:cursor-not-allowed disabled:opacity-45 md:gap-6"
                  >
                    <span className="size-20 shrink-0 overflow-hidden rounded-card md:size-24">
                      <Img name={c.image} alt="" className="size-full object-cover object-[50%_60%]" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="font-display text-[22px] leading-[1.2] font-medium tracking-[-0.01em]">{c.name}</span>
                      <span className="text-[14px] leading-[1.4] text-slate">{originLine(c)}</span>
                      <span className="font-serif text-[18px] leading-[1.3] text-cobalt italic">{c.notes}</span>
                    </span>
                    <span className={`grid size-11 shrink-0 place-items-center rounded-full border ${on ? "border-cobalt bg-cobalt text-white" : "border-line"}`}>{on ? <Check /> : <Plus />}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
        <aside aria-label="Your box" className="flex flex-col gap-7 rounded-card bg-cobalt p-6 text-white md:p-8 lg:sticky lg:top-28">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="heading-md">Your box</h2>
            <p aria-live="polite" className="text-frost">{picked.length} of {BOX_SIZE}</p>
          </div>
          <ol className="flex flex-col gap-3">
            {Array.from({ length: BOX_SIZE }, (_, i) => {
              const coffee = coffees.find((c) => c.slug === picked[i]);
              return (
                <li key={i} className={`flex min-h-16 items-center rounded-card px-4 ${coffee ? "bg-white font-medium text-ink" : "border border-dashed border-cobalt-field text-frost"}`}>
                  {coffee ? (
                    <>
                      <span className="flex-1">{coffee.name}</span>
                      <button type="button" onClick={() => toggle(coffee.slug)} className="min-h-11 text-[14px] text-cobalt underline underline-offset-4">
                        Remove<span className="sr-only"> {coffee.name}</span>
                      </button>
                    </>
                  ) : (
                    `Coffee ${i + 1}`
                  )}
                </li>
              );
            })}
          </ol>
          <SelectField label="Grind for all three" value={grind} onChange={(e) => setGrind(e.target.value as Grind)}>
            {grinds.map((g) => (
              <option key={g.id} value={g.id}>{g.label}</option>
            ))}
          </SelectField>
          <Button ref={button} look="white" disabled={!full} onClick={() => addToBasket(sku.box(picked, grind), 1, button.current)}>
            {full ? `Add to basket · ${nok(BOX_PRICE)}` : `Pick ${missing} more`}
          </Button>
        </aside>
      </div>
    </>
  );
}
