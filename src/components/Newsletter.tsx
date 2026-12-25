import { newsletter } from "../data/home";
import { email, useForm } from "../lib/useForm";
import { Button } from "./Button";
import { DemoResult } from "./DemoResult";

export function Newsletter() {
  const { form, field, errors, done, submit, reset } = useForm({ email: "" }, { email });
  const { error: _, ...input } = field("email");

  if (done)
    return (
      <DemoResult dark title="Demo form: nothing was sent" onReset={reset}>
        Your address was checked and forgotten. There is no newsletter and no discount code, because Kobolt is a concept.
      </DemoResult>
    );
  return (
    <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-3">
      <p className="text-[16px] leading-[1.6] text-frost">{newsletter.text}</p>
      <input
        {...input}
        type="email"
        autoComplete="email"
        aria-label="Your email address"
        aria-invalid={errors.email ? true : undefined}
        aria-describedby="newsletter-note"
        placeholder="Your email address"
        className="h-13 w-full rounded-full border border-cobalt-field bg-white/8 px-6 text-[16px] text-white placeholder:text-frost-deep focus:outline-2 focus:outline-offset-2 focus:outline-white"
      />
      <Button type="submit" look="white">{newsletter.button}</Button>
      <p id="newsletter-note" role={errors.email ? "alert" : undefined} className={`text-[14px] leading-[1.4] ${errors.email ? "font-medium text-white" : "text-frost-deep"}`}>
        {errors.email ?? newsletter.small}
      </p>
    </form>
  );
}
