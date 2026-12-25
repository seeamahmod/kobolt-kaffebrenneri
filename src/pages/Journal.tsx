import { Link } from "react-router-dom";
import { Photo } from "../components/Img";
import { NewsletterCta } from "../components/NewsletterCta";
import { PageIntro } from "../components/PageIntro";
import { articleMeta, articles } from "../data/journal";

export default function Journal() {
  const [lead, ...rest] = articles;
  return (
    <>
      <PageIntro here="Journal" title="Notes from beside the roaster">
        <p>Short pieces on roasting, tasting and buying coffee, written by whoever had the most to say that fortnight.</p>
      </PageIntro>
      <section aria-label="Articles" className="wrap flex flex-col gap-16 pb-18 md:pb-24 lg:gap-24 lg:pb-32">
        <article className="grid items-end gap-8 lg:grid-cols-[minmax(0,864fr)_minmax(0,432fr)] lg:gap-10">
          <Link to={`/journal/${lead.slug}`} aria-hidden="true" tabIndex={-1}>
            <Photo priority still name={lead.image} alt={lead.alt} className="aspect-864/544" />
          </Link>
          <div className="flex flex-col gap-4">
            <p className="text-[14px] leading-[1.4] font-medium text-slate">{articleMeta(lead)}</p>
            <h2 className="heading-md">
              <Link to={`/journal/${lead.slug}`} className="hover:text-cobalt">{lead.title}</Link>
            </h2>
            <p className="leading-[1.6] text-slate">{lead.summary}</p>
          </div>
        </article>
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2">
          {rest.map((a, i) => {
            // An odd story at the end gets the whole row, with its text beside the photo.
            const wide = i % 2 === 0 && i === rest.length - 1;
            return (
              <li key={a.slug} data-reveal className={`flex flex-col gap-5 ${wide ? "sm:col-span-2 sm:grid sm:grid-cols-2 sm:items-end sm:gap-6 lg:mt-10" : i % 2 ? "sm:mt-20" : ""}`}>
                <Link to={`/journal/${a.slug}`} aria-hidden="true" tabIndex={-1}>
                  <Photo name={a.image} alt={a.alt} className="aspect-4/3" />
                </Link>
                <div className={`flex flex-col gap-5 ${wide ? "lg:pl-10" : ""}`}>
                  <p className="text-[14px] leading-[1.4] font-medium text-slate">{articleMeta(a)}</p>
                  <h2 className="font-display text-[28px] leading-[1.2] font-medium tracking-[-0.01em]">
                    <Link to={`/journal/${a.slug}`} className="hover:text-cobalt">{a.title}</Link>
                  </h2>
                  <p className="max-w-130 leading-[1.6] text-slate">{a.summary}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <NewsletterCta />
    </>
  );
}
