import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type Crumb = { label: string; to: string };

export const Breadcrumb = ({ trail = [], here }: { trail?: Crumb[]; here: string }) => (
  <nav aria-label="Breadcrumb">
    <ol className="flex flex-wrap items-center gap-x-2 text-[14px] leading-[1.4] text-slate">
      {[{ label: "Home", to: "/" }, ...trail].map((c) => (
        <li key={c.to} className="flex items-center gap-2">
          <Link to={c.to} className="inline-flex min-h-6 items-center hover:text-cobalt">{c.label}</Link>
          <span aria-hidden="true">·</span>
        </li>
      ))}
      <li aria-current="page" className="text-ink">{here}</li>
    </ol>
  </nav>
);

type Props = { trail?: Crumb[]; here: string; title: string; children?: ReactNode; aside?: ReactNode };

/** Opening of an inner page: breadcrumb, title, lead text on the left and room for something useful on the right. */
export const PageIntro = ({ trail, here, title, children, aside }: Props) => (
  <header className="wrap flex flex-col gap-8 pt-6 pb-14 lg:gap-12 lg:pb-20">
    <Breadcrumb trail={trail} here={here} />
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-24">
      <div className="flex max-w-208 flex-col gap-6">
        <h1 className="heading-xl">{title}</h1>
        {children && <div className="max-w-160 text-[18px] leading-[1.6] text-slate">{children}</div>}
      </div>
      {aside}
    </div>
  </header>
);
