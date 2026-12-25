import { useId } from "react";
import type { Guide } from "../data/guides";
import { Choice } from "./fields";

type Props = { recipe: Guide["recipe"]; dose: number; ratio: number; onDose: (dose: number) => void; onRatio: (ratio: number) => void };

/** Coffee in, water out. The steps and the timer below follow the same numbers. */
export function BrewCalculator({ recipe, dose, ratio, onDose, onRatio }: Props) {
  const id = useId();
  return (
    <div className="flex flex-col gap-8 rounded-card bg-frost p-6 md:p-8">
      <h2 className="heading-md">Brew ratio calculator</h2>
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor={id} className="text-[14px] font-medium">Coffee</label>
          <output htmlFor={id} className="font-display text-[32px] leading-none tracking-[-0.02em] tabular-nums">{dose} g</output>
        </div>
        <input id={id} type="range" min={recipe.min} max={recipe.max} value={dose} onChange={(e) => onDose(Number(e.target.value))} className="h-11 w-full cursor-pointer accent-cobalt" />
      </div>
      <Choice legend="Ratio, coffee to water" name="ratio" options={recipe.ratios.map((r) => ({ id: String(r), label: `1:${r}` }))} value={String(ratio)} onChange={(v) => onRatio(Number(v))} />
      <dl className="grid grid-cols-2 gap-6 border-t border-frost-deep pt-6">
        <div>
          <dt className="text-[14px] text-slate">Water</dt>
          <dd aria-live="polite" className="font-display text-[clamp(38px,4vw,52px)] leading-[1.1] tracking-[-0.02em] text-cobalt tabular-nums">{Math.round(dose * ratio)} g</dd>
        </div>
        <div>
          <dt className="text-[14px] text-slate">Heat</dt>
          <dd className="font-display text-[clamp(22px,2.2vw,28px)] leading-[1.2] tracking-[-0.02em]">{recipe.temp}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-[14px] text-slate">Grind</dt>
          <dd className="font-medium">{recipe.grind}</dd>
        </div>
      </dl>
    </div>
  );
}
