import { Fragment } from "react";
import { origins } from "../data/home";

const Track = ({ copy }: { copy?: boolean }) => (
  <ul aria-hidden={copy} className="flex shrink-0 items-center gap-8 pr-8">
    {origins.map((origin) => (
      <Fragment key={origin}>
        <li className="font-display text-[24px] leading-[1.2] font-light tracking-[-0.01em] whitespace-nowrap md:text-[32px]">{origin}</li>
        <li aria-hidden="true" className="size-2 shrink-0 rounded-full bg-frost" />
      </Fragment>
    ))}
  </ul>
);

export const OriginsMarquee = () => (
  <section data-section="03" aria-label="Where our coffees come from" className="overflow-hidden bg-cobalt py-7 text-white">
    <div className="marquee ml-5 flex w-max lg:ml-10">
      <Track />
      <Track copy />
      <Track copy />
      <Track copy />
    </div>
  </section>
);
