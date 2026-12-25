import { Photo } from "../components/Img";
import { review } from "../data/home";

export const Review = () => (
  <section data-section="10" className="bg-frost">
    <div className="section-y wrap grid items-center gap-10 md:grid-cols-[240px_1fr] md:gap-14 lg:grid-cols-[288px_1fr] lg:gap-24">
      <Photo drift={0.97} name={review.image} alt="Henrik Solberg, smiling, in a navy knitted jumper" className="aspect-288/344 max-md:max-w-60" />
      <figure className="flex flex-col gap-7 lg:gap-9">
        <h2 className="eyebrow text-cobalt">{review.eyebrow}</h2>
        <blockquote className="font-serif text-[clamp(31px,3.4vw,48px)] leading-[1.14] tracking-[-0.01em]">{review.quote}</blockquote>
        <figcaption className="flex flex-wrap items-center gap-4">
          <span className="flex flex-col gap-0.5">
            <span className="font-semibold">{review.name}</span>
            <span className="text-slate">{review.role}</span>
          </span>
          <span className="flex items-center gap-2 border-frost-deep sm:max-md:border-l sm:max-md:pl-6 lg:border-l lg:pl-6">
            <span className="font-display text-[24px] leading-none font-medium text-cobalt">{review.rating}</span>
            <span className="text-[14px] leading-[1.4] text-slate">{review.count}</span>
          </span>
        </figcaption>
      </figure>
    </div>
  </section>
);
