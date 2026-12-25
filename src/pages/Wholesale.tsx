import { Button } from "../components/Button";
import { DemoResult } from "../components/DemoResult";
import { SelectField, TextArea, TextField } from "../components/fields";
import { Photo } from "../components/Img";
import { PageIntro } from "../components/PageIntro";
import { wholesalePrices, wholesaleSteps, wholesaleTypes } from "../data/wholesale";
import { email, required, useForm } from "../lib/useForm";

function EnquiryForm() {
  const { form, field, values, done, submit, reset } = useForm(
    { business: "", type: "", volume: "", name: "", email: "", message: "" },
    {
      business: required("What is the place called?"),
      type: required("Choose the closest one"),
      volume: required("A rough guess is fine"),
      name: required("Please add your name"),
      email,
    },
  );
  if (done)
    return (
      <DemoResult title="Demo form: nothing was sent" onReset={reset}>
        Thanks, {values.name.trim()}. A real roastery would now post samples to {values.business.trim()}. Here the form only checked your answers and forgot them.
      </DemoResult>
    );
  return (
    <form ref={form} noValidate onSubmit={submit} className="grid gap-5 rounded-card bg-white p-6 sm:grid-cols-2 md:p-9">
      <TextField label="Name of the business" autoComplete="organization" {...field("business")} />
      <SelectField label="Type" {...field("type")}>
        <option value="">Choose</option>
        {wholesaleTypes.map((t) => (
          <option key={t.id} value={t.id}>{t.title}</option>
        ))}
      </SelectField>
      <TextField label="Your name" autoComplete="name" {...field("name")} />
      <TextField label="Email" type="email" autoComplete="email" {...field("email")} />
      <SelectField label="Coffee per week" {...field("volume")}>
        <option value="">Choose</option>
        {wholesalePrices.map((p) => (
          <option key={p.volume}>{p.volume}</option>
        ))}
        <option>Not sure yet</option>
      </SelectField>
      <div className="sm:col-span-2">
        <TextArea label="Anything we should know?" placeholder="Machine, opening date, what you serve today" {...field("message")} />
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <Button type="submit">Ask for samples</Button>
        <p className="text-[14px] leading-[1.5] text-slate">Demo form: nothing is sent.</p>
      </div>
    </form>
  );
}

export default function Wholesale() {
  return (
    <>
      <PageIntro here="Wholesale" title="Wholesale coffee for places that care">
        <p>We roast for cafés, offices and shops across Norway. You get the same bags as everyone else, a fixed delivery day and a trainer with muddy shoes and strong opinions.</p>
      </PageIntro>
      <section aria-label="Who we roast for" className="wrap grid items-start gap-10 pb-18 md:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-24 lg:pb-32">
        <Photo priority drift={0.95} name="barista-bar" alt="Barista in a dark apron working at an espresso machine with grinders full of beans" className="aspect-4/3 lg:sticky lg:top-28 lg:aspect-4/5" position="object-[38%_50%]" />
        <ul>
          {wholesaleTypes.map((t) => (
            <li key={t.id} className="flex flex-col gap-3 border-t border-line py-9 last:border-b">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 className="heading-md">{t.title}</h2>
                <p className="text-cobalt">{t.from}</p>
              </div>
              <p className="leading-[1.6] text-slate">{t.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-ink text-white">
        <div className="section-y wrap grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col gap-10">
            <h2 className="heading-lg">How we start</h2>
            <ol>
              {wholesaleSteps.map((s, i) => (
                <li key={s.title} className="flex gap-6 border-t border-ink-line py-6">
                  <span aria-hidden="true" className="font-serif text-[28px] leading-none text-periwinkle italic">0{i + 1}</span>
                  <div>
                    <h3 className="heading-sm">{s.title}</h3>
                    <p className="leading-[1.6] text-ash">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-10">
            <h2 className="heading-lg">What it costs</h2>
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="text-[14px] text-ash">
                  <th scope="col" className="pb-3 font-medium">Volume</th>
                  <th scope="col" className="pb-3 font-medium">Price</th>
                  <th scope="col" className="pb-3 text-right font-medium">Training</th>
                </tr>
              </thead>
              <tbody>
                {wholesalePrices.map((p) => (
                  <tr key={p.volume} className="border-t border-ink-line">
                    <th scope="row" className="py-5 pr-3 font-medium">{p.volume}</th>
                    <td className="py-5 pr-3">{p.price}</td>
                    <td className="py-5 text-right text-ash">{p.training}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-[14px] leading-[1.6] text-ash">Prices exclude VAT and include delivery in Norway. They are part of the concept, like the rest of the shop.</p>
          </div>
        </div>
      </section>
      <section id="enquiry" className="bg-stone">
        <div className="section-y wrap grid gap-10 lg:grid-cols-[392px_1fr] lg:gap-24">
          <div className="flex flex-col gap-6">
            <h2 className="heading-lg">Tell us about your place</h2>
            <p className="leading-[1.6] text-slate">Five short questions, so the first box of samples is the right one.</p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
