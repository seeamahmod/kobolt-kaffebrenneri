import { Link } from "react-router-dom";
import { Bean } from "../components/Bean";
import { ButtonLink } from "../components/Button";
import { Img } from "../components/Img";
import { Trash } from "../components/icons";
import { OrderSummary } from "../components/OrderSummary";
import { PageIntro } from "../components/PageIntro";
import { Stepper } from "../components/Stepper";
import { clearBasket, MAX_QTY, setQty, useBasket } from "../lib/basket";
import type { OrderLine } from "../lib/catalogue";
import { nok } from "../lib/money";

const Line = ({ line: { code, qty, product } }: { line: OrderLine }) => (
  <li className="grid grid-cols-[88px_1fr] gap-x-5 gap-y-4 border-b border-line py-6 md:grid-cols-[112px_1fr_auto_120px] md:items-center md:gap-x-8">
    <div className="grid aspect-square place-items-center overflow-hidden rounded-card bg-cobalt text-cobalt-line">
      {product.image ? <Img name={product.image} alt="" className="size-full object-cover" /> : <Bean className="size-3/5" />}
    </div>
    <div className="flex flex-col gap-1">
      <h3 className="font-display text-[22px] leading-[1.2] font-medium tracking-[-0.01em]">
        <Link to={product.to} className="hover:text-cobalt">{product.name}</Link>
      </h3>
      <p className="text-[14px] leading-[1.5] text-slate">{product.detail}</p>
    </div>
    <div className="col-span-full flex items-center gap-2 md:col-span-1">
      <Stepper label={`Quantity of ${product.name}`} value={qty} max={MAX_QTY} onChange={(n) => setQty(code, n)} />
      <button type="button" aria-label={`Remove ${product.name}`} onClick={() => setQty(code, 0)} className="grid size-11 place-items-center rounded-full text-slate hover:text-alert">
        <Trash />
      </button>
      <p className="ml-auto font-semibold md:hidden">{nok(product.price * qty)}</p>
    </div>
    <p className="text-right font-semibold max-md:hidden">{nok(product.price * qty)}</p>
  </li>
);

const EmptyBasket = () => (
  <section className="wrap grid items-center gap-10 pb-18 md:grid-cols-2 md:pb-24 lg:gap-24 lg:pb-32">
    <div className="flex flex-col items-start gap-6">
      <h2 className="heading-lg">Nothing in here yet</h2>
      <p className="max-w-120 text-[18px] leading-[1.6] text-slate">If you do not know where to start, take the tasting box: three origins, small bags, no wrong answers.</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink to="/coffees">See all coffees</ButtonLink>
        <ButtonLink to="/tasting-box" look="outline">Build a tasting box</ButtonLink>
      </div>
    </div>
    <div className="aspect-4/3 overflow-hidden rounded-card">
      <Img name="cups-row" alt="Three white cups with beans, grounds and black coffee" className="size-full object-cover" />
    </div>
  </section>
);

export default function Basket() {
  const { lines } = useBasket();
  return (
    <>
      <PageIntro here="Basket" title="Your basket" />
      {lines.length ? (
        <div className="wrap grid items-start gap-10 pb-18 md:pb-24 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 lg:pb-32">
          <section aria-label="Products">
            <ul className="border-t border-line">
              {lines.map((line) => (
                <Line key={line.code} line={line} />
              ))}
            </ul>
            <button type="button" onClick={clearBasket} className="mt-4 min-h-11 font-semibold text-slate underline underline-offset-4 hover:text-ink">Empty the basket</button>
          </section>
          <OrderSummary lines={lines}>
            <ButtonLink to="/checkout">Go to checkout</ButtonLink>
            <p className="text-[14px] leading-[1.5] text-slate">Saved in this browser only. The checkout is a demo and takes no payment.</p>
          </OrderSummary>
        </div>
      ) : (
        <EmptyBasket />
      )}
    </>
  );
}
