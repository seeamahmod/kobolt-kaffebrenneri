import { Button, ButtonLink } from "../components/Button";
import { CircleInfo } from "../components/icons";
import { OrderSummary } from "../components/OrderSummary";
import { PageIntro } from "../components/PageIntro";
import { clearBasket, useBasket } from "../lib/basket";
import { nok } from "../lib/money";

const missing = [
  { title: "No payment", text: "There is no card form, no Vipps button and no invoice. We never ask for card or bank details." },
  { title: "No address", text: "We do not need to know where you live, so there is no field for it." },
  { title: "No order", text: "Nothing is reserved, roasted or shipped, and no email will arrive." },
];

export default function Checkout() {
  const { lines } = useBasket();
  return (
    <>
      <PageIntro here="Checkout" trail={[{ label: "Basket", to: "/basket" }]} title="This is as far as it goes">
        <p>Kobolt is a concept shop. The coffees, the café and the roaster are imagined, so the checkout stops here, before it asks you for anything.</p>
      </PageIntro>
      <div className="wrap grid items-start gap-10 pb-18 md:pb-24 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 lg:pb-32">
        <section className="flex flex-col gap-8">
          <h2 className="flex items-center gap-3 text-cobalt">
            <CircleInfo className="size-6" />
            <span className="heading-sm">What will not happen</span>
          </h2>
          <ul className="border-t border-line">
            {missing.map((m) => (
              <li key={m.title} className="grid gap-2 border-b border-line py-7 md:grid-cols-[200px_1fr] md:gap-8">
                <h3 className="heading-sm">{m.title}</h3>
                <p className="leading-[1.6] text-slate">{m.text}</p>
              </li>
            ))}
          </ul>
          <p className="max-w-160 leading-[1.6] text-slate">If you were in the mood for light roast coffee, find a small roastery near you and ask when they last roasted. The brew guides here will work just as well with their beans.</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/brew-guides">Open the brew guides</ButtonLink>
            {lines.length > 0 && <Button look="outline" onClick={clearBasket}>Empty the basket</Button>}
          </div>
        </section>
        <OrderSummary lines={lines}>
          {lines.length ? (
            <ul className="flex flex-col gap-3 text-[14px] leading-[1.5]">
              {lines.map((l) => (
                <li key={l.code} className="flex justify-between gap-6">
                  <span>{l.qty} x {l.product.name}</span>
                  <span className="shrink-0">{nok(l.product.price * l.qty)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate">Your basket is empty.</p>
          )}
        </OrderSummary>
      </div>
    </>
  );
}
