import { ButtonLink } from "../components/Button";
import { Check, Minus, Plus } from "../components/icons";
import { Photo } from "../components/Img";
import { PageIntro } from "../components/PageIntro";
import { benefits, jobs } from "../data/careers";

const Points = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h4 className="mb-3 font-semibold">{title}</h4>
    <ul className="flex flex-col gap-2 text-slate">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check className="mt-1 size-4 shrink-0 text-cobalt" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default function Careers() {
  return (
    <>
      <PageIntro here="Careers" title="Work with coffee, finish at four">
        <p>We are fourteen people, two machines and one very patient accountant. Right now there are three open chairs around the table.</p>
      </PageIntro>
      <section aria-labelledby="open" className="wrap grid gap-10 pb-18 md:pb-24 lg:grid-cols-[392px_1fr] lg:gap-24 lg:pb-32">
        <div className="flex flex-col gap-4">
          <h2 id="open" className="heading-md">Open roles</h2>
          <p className="leading-[1.6] text-slate">These roles are part of the concept. You can read them, but there is nobody at the other end to hire you.</p>
        </div>
        <div className="border-t border-line">
          {jobs.map((job, i) => (
            <details key={job.id} id={job.id} name="jobs" open={i === 0} className="group border-b border-line">
              <summary className="flex list-none items-center gap-6 py-7 hover:text-cobalt">
                <span className="flex flex-1 flex-col gap-1">
                  <h3 className="font-display text-[26px] leading-[1.2] font-medium tracking-[-0.01em]">{job.title}</h3>
                  <span className="text-slate">{job.hours} · {job.place}</span>
                </span>
                <Plus className="size-6 shrink-0 group-open:hidden" />
                <Minus className="hidden size-6 shrink-0 text-cobalt group-open:block" />
              </summary>
              <div className="answer flex flex-col gap-7 pb-9">
                <p className="max-w-160 text-[18px] leading-[1.6]">{job.intro}</p>
                <div className="grid gap-7 md:grid-cols-2">
                  <Points title="What you do" items={job.tasks} />
                  <Points title="What helps" items={job.you} />
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>
      <section className="bg-frost">
        <div className="section-y wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <Photo drift={0.8} name="hands" alt="A roaster checking raw beans by hand" className="aspect-4/3" position="object-[50%_55%]" />
          <div className="flex flex-col items-start gap-8">
            <h2 className="heading-lg">What comes with the job</h2>
            <ul className="w-full">
              {benefits.map((b) => (
                <li key={b} className="border-t border-frost-deep py-4 leading-[1.6]">{b}</li>
              ))}
            </ul>
            <ButtonLink to="/roastery-cafe" look="ink">See where you would work</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
