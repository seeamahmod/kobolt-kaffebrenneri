import { Photo } from "../components/Img";
import { approach } from "../data/home";

export const Approach = () => (
  <section data-section="04">
    <div className="section-y wrap grid gap-12 md:grid-cols-[2fr_3fr] lg:grid-cols-[392px_1fr] lg:gap-24">
      <Photo drift={0.8} name="barista" alt="Barista in a linen apron pouring water from a steel kettle over a ceramic dripper" className="aspect-392/560 max-md:aspect-4/5 md:self-start" />
      <div className="flex flex-col gap-8 lg:gap-10">
        <p className="eyebrow text-cobalt">{approach.eyebrow}</p>
        <h2 className="font-display text-[clamp(27px,2.78vw,40px)] leading-[1.2] font-light tracking-[-0.02em]">
          {approach.statement} <em className="font-serif font-normal text-cobalt">{approach.accent}</em>
        </h2>
        <p className="text-[18px] leading-[1.6] text-slate">{approach.text}</p>
        <dl className="grid grid-cols-2 gap-y-6 lg:grid-cols-4">
          {approach.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end gap-2 border-t border-line pt-6">
              <dt className="pr-4 text-[14px] leading-[1.4] text-slate">{s.label}</dt>
              <dd className="font-display text-[44px] leading-none tracking-[-0.02em]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);
