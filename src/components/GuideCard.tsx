import { Link } from "react-router-dom";
import { guideMeta, type Guide } from "../data/guides";
import { Photo } from "./Img";

export const GuideCard = ({ guide, className = "" }: { guide: Guide; className?: string }) => (
  <article className={`flex flex-col gap-5 ${className}`}>
    <Link to={`/brew-guides/${guide.slug}`} aria-hidden="true" tabIndex={-1}>
      <Photo name={guide.image} alt={guide.alt} className="aspect-424/288" />
    </Link>
    <p className="text-[14px] leading-[1.4] font-medium text-slate">{guideMeta(guide)}</p>
    <h3 className="font-display text-[24px] leading-[1.24] md:max-lg:text-[20px] font-medium tracking-[-0.01em]">
      <Link to={`/brew-guides/${guide.slug}`} className="hover:text-cobalt">{guide.title}</Link>
    </h3>
  </article>
);
