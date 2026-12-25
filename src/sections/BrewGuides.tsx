import { ArrowLink } from "../components/Button";
import { GuideCard } from "../components/GuideCard";
import { RailButtons } from "../components/RailButtons";
import { SectionHead } from "../components/SectionHead";
import { guides } from "../data/guides";
import { guidesIntro } from "../data/home";
import { useRail } from "../lib/useRail";

export const BrewGuides = () => {
  const { rail, ends, move } = useRail();
  return (
    <section data-section="09">
      <div className="section-y wrap flex flex-col gap-10 lg:gap-14">
        <SectionHead
          eyebrow={guidesIntro.eyebrow}
          title={guidesIntro.title}
          link={<ArrowLink to="/brew-guides">All brew guides</ArrowLink>}
          buttons={<RailButtons label="Move through the brew guides" ends={ends} onMove={move} />}
        />
        {/* The 4px of extra room keeps focus rings from being clipped. */}
        <div
          ref={rail}
          role="region"
          aria-label="Brew guides"
          tabIndex={0}
          data-stagger
          className="no-scrollbar relative -mx-5 -my-1 flex snap-x snap-proximity scroll-px-5 gap-4 overflow-x-auto overflow-y-hidden px-5 py-1 md:-mx-8 md:scroll-px-8 md:gap-6 md:px-8 lg:-mx-1 lg:scroll-px-1 lg:px-1"
        >
          {guides.map((g) => (
            <GuideCard key={g.slug} guide={g} className="w-[min(82vw,340px)] shrink-0 snap-start lg:w-[calc((100%-48px)/3)]" />
          ))}
        </div>
      </div>
    </section>
  );
};
