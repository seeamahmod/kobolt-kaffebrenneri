import { Link } from "react-router-dom";
import { ButtonLink } from "../components/Button";
import { Photo } from "../components/Img";
import { PageIntro } from "../components/PageIntro";
import { coffees, countries } from "../data/coffees";
import { principles } from "../data/sourcing";

export default function Sourcing() {
  return (
    <>
      <PageIntro here="Our sourcing" title="Nine producers we know by first name">
        <p>We buy from six countries and nine partners. That is few enough to visit, call and remember whose daughter just started school.</p>
      </PageIntro>
      <section className="wrap grid items-center gap-10 pb-18 md:grid-cols-[2fr_3fr] md:gap-14 md:pb-24 lg:grid-cols-[488px_1fr] lg:gap-24 lg:pb-32">
        <Photo priority drift={0.85} name="origin-hands" alt="Two hands holding a heap of dried green coffee beans" className="aspect-4/5" />
        <div className="flex flex-col gap-8">
          <h2 className="font-display text-[clamp(27px,2.78vw,40px)] leading-[1.2] font-light tracking-[-0.02em]">
            A light roast hides nothing. If the picking was careless, you taste it. If the drying was rushed, you taste that too. <em className="font-serif text-cobalt">So the work at the farm is the work.</em>
          </h2>
          <p className="text-[18px] leading-[1.6] text-slate">That is why we would rather buy a whole small lot from one family than the best ten bags from a large estate, and why we come back to the same people when a harvest has been difficult.</p>
          <ButtonLink to="/transparency-report" className="self-start">See every price we pay</ButtonLink>
        </div>
      </section>
      <section className="bg-ink text-white">
        <div className="section-y wrap flex flex-col gap-12 lg:gap-16">
          <h2 className="heading-lg max-w-160">Four promises, in writing</h2>
          <ol data-stagger className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <li key={p.title} className="flex flex-col gap-4 border-t border-ink-line pt-6 lg:pr-4">
                <span aria-hidden="true" className="font-serif text-[32px] leading-none text-periwinkle italic">0{i + 1}</span>
                <h3 className="heading-sm">{p.title}</h3>
                <p className="leading-[1.6] text-ash">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section-y wrap flex flex-col gap-10 lg:gap-14">
        <h2 className="heading-lg">The partners</h2>
        <div>
          {countries.map((country) => (
            <div key={country} className="grid gap-4 border-t border-line py-8 md:grid-cols-[240px_1fr] md:gap-10">
              <h3 className="font-display text-[28px] leading-[1.2] font-medium tracking-[-0.01em]">{country}</h3>
              <ul className="flex flex-col gap-8">
                {coffees
                  .filter((c) => c.country === country)
                  .map((c) => (
                    <li key={c.slug} className="grid gap-2 lg:grid-cols-[260px_1fr] lg:gap-10">
                      <div>
                        <p className="font-semibold">{c.farm.name}</p>
                        <p className="text-[14px] leading-[1.5] text-slate">{c.region}, since {c.farm.since}</p>
                      </div>
                      <p className="leading-[1.6] text-slate">
                        {c.farm.altitude}. Harvest {c.farm.harvest}. On the shelf as{" "}
                        <Link to={`/coffees/${c.slug}`} className="inline-block min-h-6 text-cobalt underline underline-offset-4 hover:text-ink">{c.name}</Link>.
                      </p>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
