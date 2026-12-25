import { useEffect, useRef, type ReactNode } from "react";
import { Check } from "./icons";

/** Honest end of every form. Takes focus so screen readers hear it. */
export function DemoResult({ title, children, onReset, dark }: { title: string; children: ReactNode; onReset: () => void; dark?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.focus({ preventScroll: true }), []);
  return (
    <div ref={box} tabIndex={-1} role="status" className={`flex flex-col items-start gap-4 rounded-card p-7 outline-none ${dark ? "border border-cobalt-field text-white" : "bg-frost"}`}>
      <span className={`grid size-11 place-items-center rounded-full ${dark ? "bg-white text-cobalt" : "bg-cobalt text-white"}`}>
        <Check />
      </span>
      <p className="heading-sm">{title}</p>
      <div className={`leading-[1.6] ${dark ? "text-frost" : "text-slate"}`}>{children}</div>
      <button type="button" onClick={onReset} className="min-h-6 font-semibold underline underline-offset-4">Start again</button>
    </div>
  );
}
