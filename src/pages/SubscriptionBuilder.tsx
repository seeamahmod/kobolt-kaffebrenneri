import { useRef, useState } from "react";
import { Accordion } from "../components/Accordion";
import { Button } from "../components/Button";
import { Choice } from "../components/fields";
import { Photo } from "../components/Img";
import { PageIntro } from "../components/PageIntro";
import { PlanCard } from "../components/PlanCard";
import { grinds, type Grind } from "../data/coffees";
import { planQuestions, plans, planSteps, tastes, type Plan, type Taste } from "../data/plans";
import { addToBasket } from "../lib/basket";
import { sku } from "../lib/catalogue";
import { nok } from "../lib/money";
import { useLenis } from "../lib/motion";
import { oneOf, useQuery } from "../lib/useQuery";

const planIds = plans.map((p) => p.id);
const grindIds = grinds.map((g) => g.id);
const tasteIds = tastes.map((t) => t.id);

/** Every choice lives in the address, so a finished plan can be bookmarked or shared. */
function Builder({ plan, taste, grind, set }: { plan: Plan; taste: Taste; grind: Grind; set: (changes: Record<string, string>) => void }) {
  const button = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/subscriptions?plan=${plan.id}&taste=${taste}&grind=${grind}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-20">
      <div className="flex flex-col gap-10">
        <h2 className="heading-lg">Put your plan together</h2>
        <Choice legend="Plan" name="plan" options={plans.map((p) => ({ id: p.id, label: p.name, text: p.amount }))} value={plan.id} onChange={(v) => set({ plan: v })} as="cards" />
        <Choice legend="Taste" name="taste" options={tastes} value={taste} onChange={(v) => set({ taste: v })} as="cards" />
        <Choice legend="Grind" name="grind" options={grinds} value={grind} onChange={(v) => set({ grind: v })} />
      </div>
      <aside aria-label="Your plan" className="flex flex-col gap-6 rounded-card bg-ink p-6 text-white md:p-8 lg:sticky lg:top-28">
        <p className="eyebrow text-periwinkle">Your plan</p>
        <h3 className="heading-md">{plan.name}</h3>
        <dl>
          {[
            ["Coffee", plan.amount],
            ["Taste", tastes.find((t) => t.id === taste)?.label],
            ["Grind", grinds.find((g) => g.id === grind)?.label],
            ["Shipping", "Free in Norway"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 border-t border-ink-line py-3.5">
              <dt className="text-ash">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
          <div className="flex items-end justify-between gap-6 border-t border-ink-line pt-5">
            <dt className="text-ash">Per delivery</dt>
            <dd className="font-display text-[32px] leading-none tracking-[-0.02em]">{nok(plan.price)}</dd>
          </div>
        </dl>
        <Button ref={button} look="white" onClick={() => addToBasket(sku.plan(plan.id, taste, grind), 1, button.current)}>Add plan to basket</Button>
        <button type="button" onClick={copy} className="min-h-11 font-semibold text-ash underline underline-offset-4 hover:text-white">
          <span aria-live="polite">{copied ? "Link copied" : "Copy a link to this plan"}</span>
        </button>
      </aside>
    </div>
  );
}

export default function SubscriptionBuilder() {
  const { query, set } = useQuery();
  const lenis = useLenis();
  const planId = oneOf(query.get("plan"), planIds, "duo");
  const plan = plans.find((p) => p.id === planId) ?? plans[1];

  const choose = (id: string) => {
    set({ plan: id });
    if (lenis) lenis.scrollTo("#builder");
    else document.getElementById("builder")?.scrollIntoView();
  };

  return (
    <>
      <PageIntro here="Subscriptions" title="Coffee subscriptions, roasted for your week">
        <p>Choose how much you drink and roughly what you like. We pick the lots, roast on Tuesday and send them the same day. You can stop after one box.</p>
      </PageIntro>
      <section aria-label="Plans" className="wrap grid gap-6 pb-18 md:pb-24 lg:grid-cols-3 lg:pb-32">
        {plans.map((p) => (
          <PlanCard
            key={p.id}
            plan={p}
            action={
              <Button look={p.tag ? "white" : "outline"} aria-pressed={p.id === plan.id} onClick={() => choose(p.id)}>
                {p.id === plan.id ? `${p.name} chosen` : `Choose ${p.name}`}
              </Button>
            }
          />
        ))}
      </section>
      <section id="builder" className="section-y bg-stone">
        <Builder plan={plan} taste={oneOf(query.get("taste"), tasteIds, "surprise")} grind={oneOf(query.get("grind"), grindIds, "whole")} set={set} />
      </section>
      <section className="section-y wrap grid items-center gap-12 lg:grid-cols-[minmax(0,488fr)_minmax(0,736fr)] lg:gap-24">
        <Photo drift={0.95} name="bag-white" position="object-[50%_36%]" alt="White Kobolt bag on a stone block, ready to ship" className="aspect-4/5 max-lg:w-full max-lg:max-w-110" />
        <div className="flex flex-col gap-10">
          <h2 className="heading-lg">From our Monday to your Thursday</h2>
          <ol>
            {planSteps.map((s, i) => (
              <li key={s.title} data-reveal className="flex gap-8 border-t border-line py-8">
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
      <section className="wrap grid gap-10 pb-18 md:pb-24 lg:grid-cols-[392px_1fr] lg:gap-24 lg:pb-32">
        <h2 className="heading-md">Before you subscribe</h2>
        <Accordion items={planQuestions} name="plan-faq" openFirst />
      </section>
    </>
  );
}
