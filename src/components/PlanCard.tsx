import type { ReactNode } from "react";
import type { Plan } from "../data/plans";
import { nok } from "../lib/money";
import { Tag } from "./CoffeeCard";
import { Check } from "./icons";

/** Subscription plan. The popular one is blue. */
export function PlanCard({ plan, action }: { plan: Plan; action: ReactNode }) {
  const blue = Boolean(plan.tag);
  const soft = blue ? "text-frost" : "text-slate";
  return (
    <article className={`flex flex-col gap-8 rounded-card border p-6 md:p-8 ${blue ? "border-cobalt bg-cobalt text-white" : "border-line bg-white"}`}>
      <div className="flex min-h-8.5 items-center justify-between gap-4">
        <h3 className="font-display text-[28px] leading-[1.2] font-medium tracking-[-0.01em]">{plan.name}</h3>
        {plan.tag && <Tag blue>{plan.tag}</Tag>}
      </div>
      <p className={soft}>{plan.audience}</p>
      <p className="flex items-end gap-2">
        <span className="font-display text-[clamp(42px,3.6vw,52px)] leading-none tracking-[-0.02em] whitespace-nowrap">{nok(plan.price)}</span>
        <span className={`whitespace-nowrap ${soft}`}>/ delivery</span>
      </p>
      <p className="font-medium">{plan.amount}</p>
      <ul className={`flex flex-1 flex-col gap-3.5 border-t pt-6 ${blue ? "border-cobalt-line" : "border-line"}`}>
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <Check className={`mt-0.5 size-5 shrink-0 p-px ${blue ? "text-white" : "text-cobalt"}`} />
            {feature}
          </li>
        ))}
      </ul>
      {action}
    </article>
  );
}
