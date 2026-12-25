import { ArrowLink, ButtonLink } from "../components/Button";
import { CourseForm } from "../components/CourseForm";
import { ArrowUpRight, Check } from "../components/icons";
import { Img, Photo } from "../components/Img";
import { Breadcrumb } from "../components/PageIntro";
import { courses, cupping, directions, mapUrl, menu } from "../data/cafe";
import { visit } from "../data/home";
import { nok } from "../lib/money";

const jumps = [
  { label: "Menu", to: "#menu" },
  { label: "Cupping", to: "#cupping" },
  { label: "Courses", to: "#courses" },
  { label: "Directions", to: "#directions" },
];

export default function RoasteryCafe() {
  return (
    <>
      <header className="wrap flex flex-col gap-8 pt-6 pb-12 lg:gap-12 lg:pb-16">
        <Breadcrumb here="Roastery café" />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="heading-xl max-w-208">A café with the roaster in the room</h1>
          <ul className="flex flex-wrap gap-2">
            {jumps.map((j) => (
              <li key={j.to}>
                <a href={j.to} className="flex min-h-11 items-center rounded-full border border-ink px-5 font-medium transition-colors hover:bg-ink hover:text-white">{j.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </header>
      <div data-scale className="relative h-[clamp(300px,46vw,720px)] overflow-hidden bg-frost">
        <Img priority name="cafe" alt="Inside the café: a long pale wooden bar, cobalt cups and tall windows facing a snowy Oslo" className="absolute inset-0 size-full object-cover object-[50%_60%]" />
      </div>
      <section aria-labelledby="hours" className="bg-cobalt text-white">
        <div className="wrap flex flex-col gap-8 py-14 lg:flex-row lg:justify-between lg:gap-16 lg:py-18">
          <h2 id="hours" className="heading-md shrink-0">Opening hours</h2>
          <dl className="grid flex-1 gap-x-12 gap-y-6 sm:grid-cols-2 lg:max-w-200">
            {visit.rows.map((r) => (
              <div key={r.label} className="flex flex-col gap-1 border-t border-cobalt-line pt-4">
                <dt className="text-frost">{r.label}</dt>
                <dd className="font-display text-[24px] leading-[1.24] tracking-[-0.01em]">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="menu" className="section-y wrap flex flex-col gap-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className="heading-lg">On the menu</h2>
          <p className="max-w-100 leading-[1.6] text-slate">Bring your own cup and we take NOK 5 off. Duo subscribers get 10% off everything in the first two columns.</p>
        </div>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {menu.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 font-serif text-[28px] leading-[1.2] text-cobalt italic">{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name} className="flex justify-between gap-6 border-t border-line py-4">
                    <span className="flex flex-col">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-[14px] leading-[1.5] text-slate">{item.note}</span>
                    </span>
                    <span className="shrink-0 tabular-nums">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="cupping" className="bg-ink text-white">
        <div className="section-y wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col items-start gap-7">
            <h2 className="heading-lg">{cupping.title}</h2>
            <p className="text-[18px] leading-[1.6] text-ash">{cupping.text}</p>
            <dl className="w-full">
              {cupping.facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-6 border-t border-ink-line py-3.5">
                  <dt className="text-ash">{f.label}</dt>
                  <dd className="text-right">{f.value}</dd>
                </div>
              ))}
            </dl>
            <ArrowLink to="/journal/how-to-taste-coffee-at-a-cupping" className="hover:text-periwinkle">How to taste without feeling silly</ArrowLink>
          </div>
          <Photo drift={0.95} name="cups" alt="Cups lined up for tasting: beans, fresh grounds and brewed coffee" className="aspect-4/5 max-lg:w-full max-lg:max-w-110" />
        </div>
      </section>

      <section id="courses" className="bg-stone">
        <div className="section-y wrap flex flex-col gap-12">
          <h2 className="heading-lg max-w-160">Barista courses for people with a kitchen</h2>
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
            <ul>
              {courses.map((c) => (
                <li key={c.id} className="flex flex-col gap-4 border-t border-line py-8 last:border-b">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="font-display text-[26px] leading-[1.2] font-medium tracking-[-0.01em]">{c.name}</h3>
                    <p className="font-semibold">{nok(c.price)}</p>
                  </div>
                  <p className="text-cobalt">{c.when}</p>
                  <p className="max-w-160 leading-[1.6] text-slate">{c.text}</p>
                  <ul className="flex flex-wrap gap-x-6 gap-y-2">
                    {c.learn.map((l) => (
                      <li key={l} className="flex items-center gap-2 text-[14px]">
                        <Check className="size-4 text-cobalt" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <CourseForm />
          </div>
        </div>
      </section>

      <section id="directions" className="section-y wrap grid gap-12 lg:grid-cols-[392px_1fr] lg:gap-24">
        <div className="flex flex-col items-start gap-6">
          <h2 className="heading-lg">Getting here</h2>
          <p className="leading-[1.6] text-slate">{visit.rows[0].value}. The address belongs to the concept, so you will not find Kobolt behind that door, but the neighbourhood is real and worth the walk.</p>
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-7 font-semibold text-white transition-colors hover:bg-cobalt">
            Map of Grünerløkka
            <ArrowUpRight />
            <span className="sr-only">(opens OpenStreetMap in a new tab)</span>
          </a>
        </div>
        <dl>
          {directions.map((d) => (
            <div key={d.by} className="grid gap-2 border-t border-line py-7 last:border-b md:grid-cols-[180px_1fr] md:gap-8">
              <dt className="heading-sm">{d.by}</dt>
              <dd className="leading-[1.6] text-slate">{d.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="wrap flex flex-col items-start gap-6 pb-18 md:flex-row md:items-center md:justify-between md:pb-24 lg:pb-32">
        <p className="heading-md">Too far away? The coffee travels.</p>
        <ButtonLink to="/coffees">Shop coffee</ButtonLink>
      </section>
    </>
  );
}
