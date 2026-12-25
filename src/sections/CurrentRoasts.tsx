import { ArrowLink, ButtonLink } from "../components/Button";
import { CoffeeCard } from "../components/CoffeeCard";
import { RailButtons } from "../components/RailButtons";
import { SectionHead } from "../components/SectionHead";
import { coffeeBySlug, coffees, type Coffee } from "../data/coffees";
import { roasts } from "../data/home";
import { useRail } from "../lib/useRail";

const { box } = roasts;
const width = "w-[min(78vw,384px)] shrink-0 snap-start";
const shelf = roasts.order.map(coffeeBySlug).filter((c): c is Coffee => Boolean(c));

const TastingBoxCard = () => (
  <article className={`flex flex-col justify-between gap-10 rounded-card bg-cobalt p-6 text-white md:h-160 md:p-8 ${width}`}>
    <p className="eyebrow text-frost">{box.label}</p>
    <div className="flex flex-col items-start gap-4">
      <h3 className="heading-md">{box.title}</h3>
      <p className="leading-[1.5] text-frost">{box.text}</p>
      <ButtonLink to="/tasting-box" look="white">Build a tasting box</ButtonLink>
    </div>
  </article>
);

export const CurrentRoasts = () => {
  const { rail, ends, move } = useRail();
  const card = (c: Coffee) => <CoffeeCard key={c.slug} coffee={c} className={width} />;
  return (
    <section data-section="05" className="flex flex-col gap-10 bg-stone py-18 md:py-24 lg:gap-14 lg:py-30">
      <div className="wrap">
        <SectionHead
          eyebrow={roasts.eyebrow}
          title={roasts.title}
          link={<ArrowLink to="/coffees">View all {coffees.length} coffees</ArrowLink>}
          buttons={<RailButtons label="Move through the coffees" ends={ends} onMove={move} />}
        />
      </div>
      <div
        ref={rail}
        role="region"
        aria-label="Coffees on the roaster this week"
        tabIndex={0}
        className="no-scrollbar relative flex snap-x snap-proximity scroll-px-5 gap-4 overflow-x-auto px-5 md:scroll-px-8 md:gap-6 md:px-8 lg:scroll-px-10 lg:px-10 desk:scroll-px-[calc((100vw-1320px)/2)] desk:px-[calc((100%-1320px)/2)]"
      >
        {shelf.slice(0, box.after).map(card)}
        <TastingBoxCard />
        {shelf.slice(box.after).map(card)}
      </div>
    </section>
  );
};
