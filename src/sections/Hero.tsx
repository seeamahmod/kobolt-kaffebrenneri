import { ButtonLink } from "../components/Button";
import { Photo } from "../components/Img";
import { hero } from "../data/home";
import { Wordmark } from "./Wordmark";

const { nextRoast } = hero;

const NextRoast = () => (
  <div data-parallax="1.2" className="absolute bottom-4 left-4 flex w-72 max-w-[calc(100%-2rem)] flex-col gap-3 rounded-card bg-white p-5 lg:bottom-6 lg:left-6">
    <p className="eyebrow text-[12px] text-cobalt">{nextRoast.label}</p>
    <p className="font-display text-[20px] leading-[1.2] font-medium tracking-[-0.01em]">{nextRoast.date}</p>
    <div className="h-1.5 overflow-hidden rounded-full bg-frost">
      <div data-fill className="h-full rounded-full bg-cobalt" style={{ width: `${(nextRoast.reserved / nextRoast.bags) * 100}%` }} />
    </div>
    <p className="text-[14px] leading-[1.4] text-slate">
      {nextRoast.reserved} of {nextRoast.bags} bags reserved
    </p>
  </div>
);

export const Hero = () => (
  <section data-section="02">
    <div className="wrap flex flex-col gap-8 pt-6 pb-18 lg:pb-24">
      <ul className="grid grid-cols-2 gap-4 text-[12px] leading-[1.2] font-medium tracking-[0.06em] text-slate uppercase md:grid-cols-3 md:text-[14px]">
        {hero.meta.map((text, i) => (
          <li key={text} className={["", "text-center max-md:hidden", "text-right"][i]}>{text}</li>
        ))}
      </ul>
      <div className="h-px bg-line" />
      <Wordmark />
      <div className="grid items-end gap-10 lg:grid-cols-[432fr_864fr] lg:gap-6">
        <div className="flex flex-col gap-7">
          <h1 className="font-display text-[clamp(30px,2.78vw,40px)] leading-[1.1] tracking-[-0.02em] md:max-lg:text-[40px]">{hero.title}</h1>
          <p className="max-w-140 text-[18px] leading-[1.5] text-slate">{hero.text}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/coffees">Shop this week’s roasts</ButtonLink>
            <ButtonLink to="/subscriptions" look="outline">Subscribe</ButtonLink>
          </div>
        </div>
        <div className="relative">
          <Photo priority still name="hero" alt="White drum roaster dropping light roasted beans into the cooling tray at the Kobolt roastery" className="aspect-4/5 sm:aspect-864/544" position="max-sm:object-[72%_50%]" />
          <NextRoast />
        </div>
      </div>
    </div>
  </section>
);
