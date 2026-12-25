import { newsletter } from "../data/home";
import { Newsletter } from "./Newsletter";

/** Blue card with the welcome offer. */
export const NewsletterCta = ({ section }: { section?: string }) => (
  <section data-section={section} className="pb-18 md:pb-24 lg:pb-32">
    <div className="wrap">
      <div className="relative grid items-center gap-10 overflow-hidden rounded-card bg-cobalt px-6 py-12 text-white md:px-10 lg:grid-cols-[1fr_400px] lg:items-end lg:gap-16 lg:px-16 lg:py-18">
        <span data-parallax="0.6" aria-hidden="true" className="absolute -top-45 -right-40 size-130 rounded-full border border-cobalt-line lg:right-10" />
        <div className="relative flex flex-col gap-6">
          <p className="eyebrow text-frost">{newsletter.eyebrow}</p>
          <h2 className="font-display text-[clamp(38px,4.5vw,64px)] leading-none tracking-[-0.03em]">{newsletter.title}</h2>
        </div>
        <div className="relative">
          <Newsletter />
        </div>
      </div>
    </div>
  </section>
);
