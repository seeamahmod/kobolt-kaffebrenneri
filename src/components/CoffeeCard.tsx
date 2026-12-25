import { Link } from "react-router-dom";
import { originLine, type Coffee } from "../data/coffees";
import { sku } from "../lib/catalogue";
import { nok } from "../lib/money";
import { AddButton } from "./AddButton";
import { Photo } from "./Img";

export const Tag = ({ children, blue }: { children: string; blue?: boolean }) => (
  <span className={`rounded-full bg-white px-3 py-1.5 text-[12px] leading-[1.4] font-medium ${blue ? "text-cobalt" : "text-ink"}`}>{children}</span>
);

export const CoffeeCard = ({ coffee, className = "" }: { coffee: Coffee; className?: string }) => (
  <article className={`flex flex-col gap-5 ${className}`}>
    <Link to={`/coffees/${coffee.slug}`} aria-hidden="true" tabIndex={-1} className="relative block">
      <Photo name={coffee.image} alt={coffee.alt} className="aspect-4/5" />
      {coffee.tag && (
        <span className="absolute top-4 left-4 flex">
          <Tag>{coffee.tag}</Tag>
        </span>
      )}
    </Link>
    <div className="flex flex-col gap-2">
      <p className="text-[14px] leading-[1.4] font-medium text-slate">{originLine(coffee)}</p>
      <h3 className="font-display text-[26px] leading-[1.2] font-medium tracking-[-0.01em]">
        <Link to={`/coffees/${coffee.slug}`} className="hover:text-cobalt">{coffee.name}</Link>
      </h3>
      <p className="font-serif text-[20px] leading-[1.3] text-cobalt italic">{coffee.notes}</p>
    </div>
    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-line pt-4">
      <p className="text-[16px] leading-[1.2] font-semibold">{nok(coffee.price)} / 250 g</p>
      <AddButton code={sku.coffee(coffee.slug)} name={coffee.name} />
    </div>
  </article>
);
