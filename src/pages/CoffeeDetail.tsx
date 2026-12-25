import { useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowLink, Button } from "../components/Button";
import { CoffeeCard, Tag } from "../components/CoffeeCard";
import { Choice } from "../components/fields";
import { Photo } from "../components/Img";
import { Breadcrumb } from "../components/PageIntro";
import { SectionHead } from "../components/SectionHead";
import { Stepper } from "../components/Stepper";
import { TasteScale } from "../components/TasteScale";
import { bagPrice, bagSizes, coffeeBySlug, coffees, grinds, originLine, type BagSize, type Coffee, type Grind } from "../data/coffees";
import { addToBasket, MAX_QTY } from "../lib/basket";
import { sku } from "../lib/catalogue";
import { nok } from "../lib/money";
import NotFound from "./NotFound";

function BuyPanel({ coffee }: { coffee: Coffee }) {
  const [size, setSize] = useState<BagSize>("250");
  const [grind, setGrind] = useState<Grind>("whole");
  const [qty, setQty] = useState(1);
  const button = useRef<HTMLButtonElement>(null);
  const price = bagPrice(coffee, size);

  return (
    <div className="flex flex-col gap-7 border-t border-line pt-8">
      <Choice legend="Bag size" name="size" options={bagSizes} value={size} onChange={setSize} />
      <Choice legend="Grind" name="grind" options={grinds} value={grind} onChange={setGrind} />
      <div className="flex flex-wrap items-center gap-4">
        <Stepper label="Number of bags" value={qty} max={MAX_QTY} onChange={setQty} />
        <Button ref={button} onClick={() => addToBasket(sku.coffee(coffee.slug, size, grind), qty, button.current)} className="flex-1">
          Add to basket · {nok(price * qty)}
        </Button>
      </div>
      <p className="text-[14px] leading-[1.5] text-slate">Roasted on Tuesday, shipped the same afternoon. Best from day 7 to day 35.</p>
    </div>
  );
}

const similar = (coffee: Coffee) =>
  coffees
    .filter((c) => c !== coffee)
    .map((c) => ({ c, distance: (["acidity", "sweetness", "body"] as const).reduce((sum, k) => sum + Math.abs(c.profile[k] - coffee.profile[k]), 0) }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3)
    .map((x) => x.c);

export default function CoffeeDetail() {
  const coffee = coffeeBySlug(useParams().slug);
  if (!coffee) return <NotFound />;
  const { farm, recipe } = coffee;

  const recipeRows = [
    ["Brewer", recipe.method],
    ["Coffee", `${recipe.dose} g`],
    ["Water", `${recipe.water} g at ${recipe.temp} °C`],
    ["Ratio", `1:${(recipe.water / recipe.dose).toFixed(1)}`],
    ["Grind", recipe.grind],
    ["Total time", recipe.time],
  ];
  const farmRows = [
    ["Region", `${coffee.region}, ${coffee.country}`],
    ["Altitude", farm.altitude],
    ["Harvest", farm.harvest],
    ["Variety", coffee.variety],
    ["Cupping score", `${coffee.score} points`],
    ["Partner since", String(farm.since)],
  ];

  return (
    <>
      <div className="wrap flex flex-col gap-8 pt-6 pb-18 md:pb-24 lg:pb-32">
        <Breadcrumb trail={[{ label: "Coffees", to: "/coffees" }]} here={coffee.name} />
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-20">
          <div className="relative lg:sticky lg:top-28">
            <Photo priority still name={coffee.image} alt={coffee.alt} className="aspect-4/5 max-lg:max-h-[70svh] max-lg:w-full" />
            {coffee.tag && (
              <span className="absolute top-4 left-4 flex">
                <Tag>{coffee.tag}</Tag>
              </span>
            )}
          </div>
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <p className="font-medium text-slate">{originLine(coffee)}</p>
              <h1 className="heading-lg">{coffee.name}</h1>
              <p className="font-serif text-[26px] leading-[1.3] text-cobalt italic">{coffee.notes}</p>
              <p className="text-[18px] leading-[1.6] text-slate">{coffee.intro}</p>
            </div>
            <BuyPanel key={coffee.slug} coffee={coffee} />
            <div>
              <h2 className="heading-sm mb-2">How it tastes</h2>
              <dl>
                <TasteScale label="Acidity" value={coffee.profile.acidity} />
                <TasteScale label="Sweetness" value={coffee.profile.sweetness} />
                <TasteScale label="Body" value={coffee.profile.body} />
              </dl>
              <p className="mt-4 text-slate">Good as {coffee.brews.join(", ").replace(/, ([^,]*)$/, " and $1").replace("Pour", "pour").replace("Espresso", "espresso")}.</p>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-ink text-white">
        <div className="section-y wrap grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col gap-6">
            <p className="eyebrow text-periwinkle">The farm</p>
            <h2 className="heading-md">{farm.name}</h2>
            <p className="leading-[1.7] text-ash">{farm.story}</p>
            <dl className="mt-2">
              {farmRows.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-t border-ink-line py-3.5">
                  <dt className="text-ash">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col gap-6 rounded-card bg-cobalt p-6 md:p-10 lg:self-start">
            <p className="eyebrow text-frost">Brew card</p>
            <h2 className="heading-md">How we make it at the bar</h2>
            <dl>
              {recipeRows.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-t border-cobalt-line py-3.5">
                  <dt className="text-frost">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="font-serif text-[22px] leading-[1.35] italic">{recipe.tip}</p>
            <ArrowLink to={`/brew-guides/${recipe.guide}`} className="self-start hover:text-frost">Open the full guide</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section-y wrap flex flex-col gap-10 lg:gap-14">
        <SectionHead eyebrow="Close by in taste" title="If you like this one" link={<ArrowLink to="/coffees">View all 9 coffees</ArrowLink>} />
        <div data-stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 sm:max-lg:[&>:nth-child(3)]:hidden">
          {similar(coffee).map((c) => (
            <CoffeeCard key={c.slug} coffee={c} />
          ))}
        </div>
      </section>
    </>
  );
}
