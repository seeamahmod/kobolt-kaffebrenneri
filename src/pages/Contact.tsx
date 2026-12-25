import { Button } from "../components/Button";
import { DemoResult } from "../components/DemoResult";
import { SelectField, TextArea, TextField } from "../components/fields";
import { PageIntro } from "../components/PageIntro";
import { visit } from "../data/home";
import { company } from "../data/site";
import { email, required, useForm } from "../lib/useForm";

const topics = ["An order", "My subscription", "Brewing help", "Courses and cupping", "Something else"];

function ContactForm() {
  const { form, field, done, submit, reset } = useForm(
    { name: "", email: "", topic: "", message: "" },
    {
      name: required("Please add your name"),
      email,
      topic: required("Choose a topic"),
      message: (v) => (v.trim().length < 10 ? "Write at least a short sentence" : undefined),
    },
  );
  if (done)
    return (
      <DemoResult title="Demo form: your message was not sent" onReset={reset}>
        Everything was filled in correctly. Since Kobolt is a concept, nobody would be there to read it, so the text was dropped.
      </DemoResult>
    );
  return (
    <form ref={form} noValidate onSubmit={submit} className="grid gap-5 rounded-card bg-white p-6 sm:grid-cols-2 md:p-9">
      <TextField label="Name" autoComplete="name" {...field("name")} />
      <TextField label="Email" type="email" autoComplete="email" {...field("email")} />
      <div className="sm:col-span-2">
        <SelectField label="What is it about?" {...field("topic")}>
          <option value="">Choose a topic</option>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </SelectField>
      </div>
      <div className="sm:col-span-2">
        <TextArea label="Message" {...field("message")} />
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <Button type="submit">Check my message</Button>
        <p className="text-[14px] leading-[1.5] text-slate">Demo form: nothing is sent.</p>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <PageIntro here="Contact" title="Write to the roastery">
        <p>A roaster answers within one working day, except on Tuesdays, when everyone has their hands full.</p>
      </PageIntro>
      <div className="bg-stone">
        <div className="wrap grid items-start gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,736px)] lg:gap-24 lg:py-24">
          <div className="flex flex-col gap-10">
            <section>
              <h2 className="heading-md mb-5">Find us</h2>
              <dl>
                {[{ label: "Email", value: company.email }, ...visit.rows].map((r) => (
                  <div key={r.label} className="flex flex-col gap-0.5 border-t border-line py-3.5">
                    <dt className="text-[14px] text-slate">{r.label}</dt>
                    <dd className="font-medium">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section id="social">
              <h2 className="heading-md mb-4">On social media</h2>
              <p className="leading-[1.6] text-slate">Kobolt has no channels on Instagram, Facebook or YouTube. The icons in the footer lead here instead of to a stranger’s account. The email address above is made up as well.</p>
            </section>
          </div>
          <section aria-label="Contact form">
            <ContactForm />
          </section>
        </div>
      </div>
    </>
  );
}
