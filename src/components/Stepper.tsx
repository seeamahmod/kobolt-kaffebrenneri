import { Minus, Plus } from "./icons";

type Props = { value: number; min?: number; max: number; label: string; onChange: (value: number) => void };

export const Stepper = ({ value, min = 1, max, label, onChange }: Props) => (
  <div role="group" aria-label={label} className="inline-flex h-13 items-center rounded-full border border-line bg-white">
    <button type="button" aria-label="One less" disabled={value <= min} onClick={() => onChange(value - 1)} className="grid size-13 place-items-center rounded-full hover:text-cobalt disabled:opacity-35">
      <Minus />
    </button>
    <span aria-live="polite" className="min-w-7 text-center font-semibold tabular-nums">{value}</span>
    <button type="button" aria-label="One more" disabled={value >= max} onClick={() => onChange(value + 1)} className="grid size-13 place-items-center rounded-full hover:text-cobalt disabled:opacity-35">
      <Plus />
    </button>
  </div>
);
