import { ArrowLink } from "../components/Button";
import { GuideCard } from "../components/GuideCard";
import { SectionHead } from "../components/SectionHead";
import { guides } from "../data/guides";
import { guidesIntro } from "../data/home";

export const BrewGuides = () => (
  <section data-section="09">
    <div className="section-y wrap flex flex-col gap-10 lg:gap-14">
      <SectionHead eyebrow={guidesIntro.eyebrow} title={guidesIntro.title} link={<ArrowLink to="/brew-guides">All brew guides</ArrowLink>} />
      <div data-stagger className="grid gap-x-6 gap-y-12 md:grid-cols-3">
        {guides
          .filter((g) => guidesIntro.featured.includes(g.slug))
          .map((g) => (
            <GuideCard key={g.slug} guide={g} />
          ))}
      </div>
    </div>
  </section>
);
