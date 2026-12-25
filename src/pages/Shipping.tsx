import { LegalPage } from "../components/LegalPage";
import { shipping, shippingRates } from "../data/legal";

const Shipping = () => (
  <LegalPage here="Shipping and returns" title="Shipping and returns" lead="How it would work if Kobolt were open: roasted on Tuesday, in your mailbox by Thursday." sections={shipping}>
    <section aria-labelledby="rates" className="rounded-card bg-frost p-6 md:p-10">
      <h2 id="rates" className="heading-md mb-6">Rates and delivery times</h2>
      <dl>
        {shippingRates.map((r) => (
          <div key={r.to} className="grid gap-x-8 gap-y-1 border-t border-frost-deep py-4 sm:grid-cols-[1fr_120px] md:grid-cols-[1fr_120px_220px]">
            <dt className="font-medium">{r.to}</dt>
            <dd>{r.price}</dd>
            <dd className="text-slate md:text-right">{r.time}</dd>
          </div>
        ))}
      </dl>
    </section>
  </LegalPage>
);

export default Shipping;
