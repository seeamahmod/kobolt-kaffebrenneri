import { Accordion } from "../components/Accordion";
import { ButtonLink } from "../components/Button";
import { PageIntro } from "../components/PageIntro";
import { faqGroups } from "../data/faq";

export default function FaqPage() {
  return (
    <>
      <PageIntro
        here="FAQ"
        title="Coffee questions, answered by a roaster"
        aside={
          <ul className="flex flex-wrap gap-2 lg:max-w-100 lg:justify-end">
            {faqGroups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="flex min-h-11 items-center rounded-full border border-ink px-5 font-medium transition-colors hover:bg-ink hover:text-white">{g.title}</a>
              </li>
            ))}
          </ul>
        }
      />
      <div className="wrap flex flex-col gap-16 pb-18 md:pb-24 lg:gap-24 lg:pb-32">
        {faqGroups.map((g) => (
          <section key={g.id} id={g.id} className="grid gap-6 lg:grid-cols-[392px_1fr] lg:gap-24">
            <h2 className="heading-md">{g.title}</h2>
            <Accordion items={g.items} name={g.id} openFirst />
          </section>
        ))}
      </div>
      <section className="bg-cobalt text-white">
        <div className="wrap flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between lg:py-24">
          <h2 className="heading-lg max-w-160">Not here? Ask us directly.</h2>
          <ButtonLink to="/contact" look="white">Contact the roastery</ButtonLink>
        </div>
      </section>
    </>
  );
}
