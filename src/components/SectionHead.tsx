import type { ReactNode } from "react";

type Props = { eyebrow: string; title: string; link?: ReactNode; className?: string };

/** Small blue label, large heading, and an optional link that sits on the last line. */
export const SectionHead = ({ eyebrow, title, link, className = "" }: Props) => (
  <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}>
    <div className="flex max-w-160 flex-col gap-5">
      <p className="eyebrow text-cobalt">{eyebrow}</p>
      <h2 className="heading-lg">{title}</h2>
    </div>
    {link && <div className="flex shrink-0">{link}</div>}
  </div>
);
