import { useEffect, useRef } from "react";
import { Bean } from "../components/Bean";
import { Photo } from "../components/Img";
import { process } from "../data/home";
import { gsap, prefersReducedMotion } from "../lib/motion";

/** Colours of the bean on its way down: green, drying, light roast. */
const stages = ["text-bean-green", "text-bean-yellow", "text-bean-roast"];

/** A bean that travels past the four steps, roasts as it goes and jumps at first crack, in step three. */
function TravellingBean() {
  const lane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = lane.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const [bean] = gsap.utils.toArray<HTMLElement>("[data-bean]");
      const [, yellow, roast] = gsap.utils.toArray<HTMLElement>("[data-stage]");
      gsap.set(bean, { opacity: 1 });
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top 62%", end: "bottom 62%", scrub: 0.6, invalidateOnRefresh: true } })
        .to(bean, { y: () => el.offsetHeight - bean.offsetHeight, rotation: 540, duration: 1 }, 0)
        .to(yellow, { opacity: 1, duration: 0.2 }, 0.3)
        .to(roast, { opacity: 1, duration: 0.14 }, 0.58)
        .to(bean, { scale: 1.5, duration: 0.03, ease: "power2.out" }, 0.62)
        .to(bean, { scale: 1, duration: 0.06, ease: "bounce.out" }, 0.65);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={lane} aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-4 w-3 md:-left-6 md:w-4 lg:-left-15 lg:w-6">
      <div data-bean className="relative aspect-square w-full opacity-0">
        {stages.map((colour, i) => (
          <span key={colour} data-stage className={`absolute inset-0 ${colour} ${i ? "opacity-0" : ""}`}>
            <Bean className="size-full" />
          </span>
        ))}
      </div>
    </div>
  );
}

export const RoastingProcess = () => (
  <section data-section="06" className="bg-ink text-white">
    <div className="section-y wrap grid items-start gap-12 lg:grid-cols-[minmax(0,488fr)_minmax(0,736fr)] lg:gap-24">
      <div className="flex flex-col gap-7 lg:sticky lg:top-28">
        <p className="eyebrow text-frost">{process.eyebrow}</p>
        <h2 className="heading-lg">{process.title}</h2>
        <Photo drift={0.6} name="hands" alt="Two hands lifting raw coffee beans out of a metal tray" className="aspect-488/360" position="max-lg:object-[50%_55%]" />
      </div>
      <div className="relative">
        <TravellingBean />
        <ol>
          {process.steps.map((step, i) => (
            <li key={step.title} data-reveal className="flex gap-6 border-t border-ink-line py-8 lg:gap-8 lg:py-10">
              <span aria-hidden="true" className="font-serif text-[32px] leading-none text-periwinkle italic">0{i + 1}</span>
              <div className="flex flex-1 flex-col gap-3">
                <h3 className="font-display text-[24px] leading-[1.2] font-medium tracking-[-0.01em] lg:text-[28px]">{step.title}</h3>
                <p className="leading-[1.6] text-ash">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);
