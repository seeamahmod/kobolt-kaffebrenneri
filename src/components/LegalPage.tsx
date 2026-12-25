import type { ReactNode } from "react";
import type { LegalSection } from "../data/legal";
import { PageIntro } from "./PageIntro";

type Props = { here: string; title: string; lead: string; sections: LegalSection[]; children?: ReactNode };

export const LegalPage = ({ here, title, lead, sections, children }: Props) => (
  <>
    <PageIntro here={here} title={title}>
      <p>{lead}</p>
    </PageIntro>
    <div className="wrap flex flex-col gap-14 pb-18 md:pb-24 lg:pb-32">
      {children}
      <div>
        {sections.map((s) => (
          <section key={s.title} className="grid gap-4 border-t border-line py-9 lg:grid-cols-[392px_1fr] lg:gap-24">
            <h2 className="heading-sm">{s.title}</h2>
            <div className="flex max-w-180 flex-col gap-4 text-[18px] leading-[1.7] text-slate">
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.list && (
                <ul className="list-disc pl-5 marker:text-cobalt">
                  {s.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  </>
);
