import { Link } from "react-router-dom";
import { ArrowRight } from "../components/icons";
import { Photo } from "../components/Img";
import { PageIntro } from "../components/PageIntro";
import { guideMeta, guides } from "../data/guides";

export default function Guides() {
  return (
    <>
      <PageIntro here="Brew guides" title="Brew guides for light roast coffee">
        <p>Eight recipes from the bar, each with a calculator that scales it to your cup and a timer that tells you what to do next.</p>
      </PageIntro>
      <section aria-label="All guides" className="wrap pb-18 md:pb-24 lg:pb-32">
        <ul className="border-t border-line">
          {guides.map((g) => (
            <li key={g.slug} data-reveal className="border-b border-line">
              <Link to={`/brew-guides/${g.slug}`} className="group grid gap-6 py-8 md:grid-cols-[280px_1fr] md:items-center md:gap-10 lg:grid-cols-[320px_1fr_auto] lg:gap-16">
                <Photo still name={g.image} alt={g.alt} className="aspect-3/2" />
                <div className="flex flex-col gap-3">
                  <p className="text-[14px] leading-[1.4] font-medium text-slate">{guideMeta(g)}</p>
                  <h2 className="heading-md max-w-150 transition-colors group-hover:text-cobalt">{g.title}</h2>
                  <p className="text-slate">
                    {g.recipe.dose} g coffee, 1:{g.recipe.ratio}, {g.recipe.temp}
                  </p>
                </div>
                <span aria-hidden="true" className="grid size-13 place-items-center rounded-full border border-ink transition-colors group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white max-lg:hidden">
                  <ArrowRight />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
