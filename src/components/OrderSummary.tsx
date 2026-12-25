import type { ReactNode } from "react";
import { totals, type OrderLine } from "../lib/catalogue";
import { nok } from "../lib/money";

export function OrderSummary({ lines, children }: { lines: OrderLine[]; children?: ReactNode }) {
  const { subtotal, shipping, total, untilFree } = totals(lines);
  return (
    <aside aria-label="Summary" className="flex flex-col gap-6 rounded-card bg-stone p-6 md:p-8 lg:sticky lg:top-28">
      <h2 className="heading-md">Summary</h2>
      <dl>
        <div className="flex justify-between gap-6 border-t border-line py-3.5">
          <dt className="text-slate">Products</dt>
          <dd>{nok(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-6 border-t border-line py-3.5">
          <dt className="text-slate">Shipping in Norway</dt>
          <dd>{shipping ? nok(shipping) : "Free"}</dd>
        </div>
        <div className="flex items-end justify-between gap-6 border-t border-line pt-5">
          <dt className="font-semibold">Total</dt>
          <dd className="font-display text-[32px] leading-none tracking-[-0.02em]">{nok(total)}</dd>
        </div>
      </dl>
      {untilFree > 0 && <p className="text-[14px] leading-[1.5] text-slate">{nok(untilFree)} more and shipping is free.</p>}
      {children}
    </aside>
  );
}
