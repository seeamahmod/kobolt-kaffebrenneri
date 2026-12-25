import { ButtonLink } from "../components/Button";
import { Img } from "../components/Img";
import { ArrowRight } from "../components/icons";
import { visit } from "../data/home";

export const Visit = () => (
  <section data-section="08" className="relative flex flex-col lg:h-190 lg:justify-end lg:pb-20">
    <div data-scale className="relative h-90 overflow-hidden bg-frost md:h-130 lg:absolute lg:inset-0 lg:h-auto">
      <Img name="cafe" alt="Bright roastery café with pale wooden tables, cobalt cups on the shelves and snowy Oslo outside the windows" className="absolute inset-0 size-full object-cover" />
    </div>
    <div className="wrap relative -mt-16 lg:mt-0">
      <div data-parallax="1.2" className="flex flex-col gap-6 rounded-card bg-white p-6 md:max-w-110 md:p-9">
        <p className="eyebrow text-cobalt">{visit.eyebrow}</p>
        <h2 className="font-display text-[clamp(27px,2.3vw,32px)] leading-[1.1] tracking-[-0.02em]">{visit.title}</h2>
        <dl className="flex flex-col gap-2.5">
          {visit.rows.map((row) => (
            <div key={row.label} className="flex justify-between gap-4 border-b border-line pb-2.5">
              <dt className="shrink-0 text-slate">{row.label}</dt>
              <dd className="text-right font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>
        <ButtonLink to="/roastery-cafe#directions" look="ink" className="self-start">
          Get directions
          <ArrowRight className="size-5 p-px" />
        </ButtonLink>
      </div>
    </div>
  </section>
);
