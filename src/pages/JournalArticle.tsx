import { Link, useParams } from "react-router-dom";
import { ArrowLink } from "../components/Button";
import { Photo } from "../components/Img";
import { Breadcrumb } from "../components/PageIntro";
import { articleBySlug, articleMeta, articles } from "../data/journal";
import NotFound from "./NotFound";

export default function JournalArticle() {
  const article = articleBySlug(useParams().slug);
  if (!article) return <NotFound />;
  const next = articles[(articles.indexOf(article) + 1) % articles.length];

  return (
    <>
      <article className="pb-18 md:pb-24 lg:pb-32">
        <header className="wrap flex flex-col gap-10 pt-6 pb-12 lg:gap-14 lg:pb-16">
          <Breadcrumb trail={[{ label: "Journal", to: "/journal" }]} here={article.kicker} />
          <div className="mx-auto flex max-w-208 flex-col items-center gap-6 text-center">
            <p className="text-[14px] leading-[1.4] font-medium text-slate">
              {articleMeta(article)} · <time dateTime={article.iso}>{article.date}</time>
            </p>
            <h1 className="heading-lg text-balance">{article.title}</h1>
            <p className="font-serif text-[clamp(22px,2vw,28px)] leading-[1.35] text-cobalt italic">{article.summary}</p>
          </div>
        </header>
        <div className="wrap">
          <Photo priority still name={article.image} alt={article.alt} className="mx-auto aspect-4/3 max-w-240 md:aspect-3/2" />
          <div className="mx-auto mt-12 flex max-w-160 flex-col gap-12 lg:mt-16">
            {article.body.map((block, i) => (
              <div key={i} className="flex flex-col gap-5">
                {block.heading && <h2 className="heading-md">{block.heading}</h2>}
                {block.paragraphs.map((p) => (
                  <p key={p} className="text-[18px] leading-[1.7]">{p}</p>
                ))}
                {block.quote && (
                  <p className="my-4 border-t border-b border-line py-8 font-serif text-[clamp(27px,2.8vw,36px)] leading-[1.2] text-cobalt italic">{block.quote}</p>
                )}
              </div>
            ))}
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              {article.related.map((r) => (
                <ArrowLink key={r.to} to={r.to}>{r.label}</ArrowLink>
              ))}
            </div>
          </div>
        </div>
      </article>
      <section aria-label="Next article" className="bg-stone">
        <Link to={`/journal/${next.slug}`} className="wrap group grid items-center gap-8 py-12 md:grid-cols-[280px_1fr] md:gap-14 lg:py-16">
          <Photo still name={next.image} alt="" className="aspect-3/2" />
          <span className="flex flex-col gap-3">
            <span className="eyebrow text-cobalt">Read next</span>
            <span className="heading-md max-w-180 group-hover:text-cobalt">{next.title}</span>
          </span>
        </Link>
      </section>
    </>
  );
}
