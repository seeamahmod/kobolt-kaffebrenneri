import type { Faq } from "../data/faq";
import { Minus, Plus } from "./icons";

/** Native details elements: they open without JavaScript and the answers stay searchable. */
export function Accordion({ items, name, openFirst, level: Heading = "h3" }: { items: Faq[]; name: string; openFirst?: boolean; level?: "h2" | "h3" }) {
  return (
    <div className="border-t border-line">
      {items.map((item, i) => (
        <details key={item.q} name={name} open={openFirst && i === 0} className="group border-b border-line">
          <summary className="flex list-none items-center gap-6 py-7 hover:text-cobalt">
            <Heading className="heading-sm flex-1">{item.q}</Heading>
            <Plus strokeWidth={1.25} className="size-6 shrink-0 group-open:hidden" />
            <Minus strokeWidth={1.25} className="hidden size-6 shrink-0 text-cobalt group-open:block" />
          </summary>
          <p className="answer -mt-3 max-w-150 pb-7 text-[16px] leading-[1.6] text-slate">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
