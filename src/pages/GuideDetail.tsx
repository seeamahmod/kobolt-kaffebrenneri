import { useState } from "react";
import { useParams } from "react-router-dom";
import { BrewCalculator } from "../components/BrewCalculator";
import { BrewTimer } from "../components/BrewTimer";
import { ArrowLink } from "../components/Button";
import { CoffeeCard } from "../components/CoffeeCard";
import { GuideCard } from "../components/GuideCard";
import { Photo } from "../components/Img";
import { Breadcrumb } from "../components/PageIntro";
import { coffeeBySlug, type Coffee } from "../data/coffees";
import { guideBySlug, guideMeta, guides, type Guide } from "../data/guides";
import NotFound from "./NotFound";

function Recipe({ guide }: { guide: Guide }) {
  const [dose, setDose] = useState(guide.recipe.dose);
  const [ratio, setRatio] = useState(guide.recipe.ratio);
  return (
    <section aria-label="Recipe" className="wrap grid items-start gap-12 pb-18 md:pb-24 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-20 lg:pb-32">
      <div className="lg:sticky lg:top-28">
        <BrewCalculator recipe={guide.recipe} dose={dose} ratio={ratio} onDose={setDose} onRatio={setRatio} />
      </div>
      <div className="flex flex-col gap-6">
        <h2 className="heading-md">Step by step</h2>
        <BrewTimer steps={guide.steps} water={Math.round(dose * ratio)} />
      </div>
    </section>
  );
}

export default function GuideDetail() {
  const guide = guideBySlug(useParams().slug);
  if (!guide) return <NotFound />;
  const at = guides.indexOf(guide);
  const next = [1, 2, 3].map((n) => guides[(at + n) % guides.length]);
  const coffees = guide.coffees.map(coffeeBySlug).filter((c): c is Coffee => Boolean(c));

  return (
    <article>
      <header className="wrap flex flex-col gap-8 pt-6 pb-14 lg:pb-20">
        <Breadcrumb trail={[{ label: "Brew guides", to: "/brew-guides" }]} here={guide.method} />
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-6">
            <p className="font-medium text-slate">{guideMeta(guide)}</p>
            <h1 className="heading-lg">{guide.title}</h1>
            <p className="text-[18px] leading-[1.6] text-slate">{guide.intro}</p>
          </div>
          <Photo priority still name={guide.image} alt={guide.alt} className="aspect-4/3" />
        </div>
      </header>
      <Recipe key={guide.slug} guide={guide} />
      <section className="bg-stone">
        <div className="section-y wrap flex flex-col gap-10 lg:gap-14">
          <h2 className="heading-lg">When it goes wrong</h2>
          <div data-stagger className="grid gap-8 md:grid-cols-3 md:gap-6">
            {guide.why.map((w) => (
              <div key={w.title} className="flex flex-col gap-3 border-t border-line pt-6 md:pr-6">
                <h3 className="heading-sm">{w.title}</h3>
                <p className="leading-[1.6] text-slate">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-y wrap flex flex-col gap-10 lg:gap-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="heading-lg">Coffees that suit this recipe</h2>
          <ArrowLink to="/coffees" className="self-start md:self-auto">View all 9 coffees</ArrowLink>
        </div>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 sm:max-lg:[&>:nth-child(3)]:hidden">
          {coffees.map((c) => (
            <CoffeeCard key={c.slug} coffee={c} />
          ))}
        </div>
      </section>
      <section className="wrap flex flex-col gap-10 pb-18 md:pb-24 lg:gap-14 lg:pb-32">
        <h2 className="heading-md border-t border-line pt-10">More brew guides</h2>
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {next.map((g) => (
            <GuideCard key={g.slug} guide={g} />
          ))}
        </div>
      </section>
    </article>
  );
}
