import { useRef, useState } from "react";
import { Bean } from "../components/Bean";
import { Button } from "../components/Button";
import { Choice, TextArea, TextField } from "../components/fields";
import { PageIntro } from "../components/PageIntro";
import { giftAmounts, giftLimits } from "../data/gear";
import { addToBasket } from "../lib/basket";
import { sku } from "../lib/catalogue";
import { nok } from "../lib/money";

const amounts = [...giftAmounts.map((a) => ({ id: String(a), label: nok(a) })), { id: "own", label: "Another amount" }];

const enough = [
  { from: 250, text: "A bag of anything on the shelf, with change for a bun." },
  { from: 500, text: "Two bags and free shipping, or a seat at half a course." },
  { from: 1000, text: "The home filter course and a bag to practise on." },
];

export default function GiftCards() {
  const [choice, setChoice] = useState("500");
  const [own, setOwn] = useState("");
  const [to, setTo] = useState("");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  const amount = choice === "own" ? Number(own) : Number(choice);
  const valid = Number.isInteger(amount) && amount >= giftLimits.min && amount <= giftLimits.max;

  const add = () => {
    setTried(true);
    if (valid) addToBasket(sku.gift(amount), 1, button.current);
  };

  return (
    <>
      <PageIntro here="Gift cards" title="A gift card for someone who drinks coffee">
        <p>Good for beans, gear, courses and buns. It arrives as a PDF you can print or forward, and is valid for two years.</p>
      </PageIntro>
      <div className="wrap grid items-start gap-12 pb-18 md:pb-24 lg:grid-cols-2 lg:gap-24 lg:pb-32">
        <div aria-label="Preview of the card" role="group" className="relative flex aspect-8/5 flex-col justify-between overflow-hidden rounded-card bg-cobalt p-6 text-white md:p-9 lg:sticky lg:top-28">
          <Bean className="absolute -right-[12%] -bottom-[38%] size-[78%] text-cobalt-line opacity-50" />
          <div className="relative flex items-start justify-between gap-4">
            <p className="font-display text-[32px] leading-none font-semibold tracking-[-0.04em]">Kobolt</p>
            <p className="font-display text-[32px] leading-none tracking-[-0.02em]">{valid ? nok(amount) : "NOK"}</p>
          </div>
          <div className="relative max-w-[80%]">
            <p className="eyebrow text-frost">Gift card{to.trim() && ` for ${to.trim()}`}</p>
            <p className="mt-3 font-serif text-[clamp(20px,2vw,26px)] leading-[1.25] break-words italic">{note.trim() || "Something bright for your mornings."}</p>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <h2 className="heading-md">Fill in the card</h2>
          <Choice legend="Amount" name="amount" options={amounts} value={choice} onChange={setChoice} />
          {choice === "own" && (
            <TextField
              label={`Amount in NOK, from ${giftLimits.min} to ${nok(giftLimits.max).slice(4)}`}
              inputMode="numeric"
              value={own}
              onChange={(e) => setOwn(e.target.value.replace(/\D/g, "").slice(0, 5))}
              error={(tried || own.length > 2) && !valid ? `Choose a whole amount between ${nok(giftLimits.min)} and ${nok(giftLimits.max)}` : undefined}
            />
          )}
          <TextField label="First name on the card" value={to} maxLength={24} onChange={(e) => setTo(e.target.value)} hint="Optional. Only used in the preview here and never saved." />
          <TextArea label="Message" rows={3} value={note} maxLength={90} onChange={(e) => setNote(e.target.value)} hint={`${90 - note.length} characters left`} />
          <Button ref={button} onClick={add}>Add gift card to basket{valid && ` · ${nok(amount)}`}</Button>
        </div>
      </div>
      <section className="bg-stone">
        <div className="section-y wrap flex flex-col gap-10">
          <h2 className="heading-lg">What it is enough for</h2>
          <dl className="grid gap-8 md:grid-cols-3 md:gap-6">
            {enough.map((e) => (
              <div key={e.from} className="flex flex-col gap-3 border-t border-line pt-6">
                <dt className="font-display text-[44px] leading-none tracking-[-0.02em]">{nok(e.from)}</dt>
                <dd className="max-w-80 leading-[1.6] text-slate">{e.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
