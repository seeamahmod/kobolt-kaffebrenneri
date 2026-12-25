import { useEffect, useRef, useState } from "react";
import type { BrewStep } from "../data/guides";
import { Button } from "./Button";
import { Check, Pause, Play } from "./icons";

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** Steps with a timer that walks through them. `water` scales the pours. */
export function BrewTimer({ steps, water }: { steps: BrewStep[]; water: number }) {
  const total = steps.reduce((sum, s) => sum + s.seconds, 0);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const base = useRef(0);

  useEffect(() => {
    if (!running) return;
    const began = performance.now();
    const from = base.current;
    const id = setInterval(() => {
      const now = Math.min(total, from + (performance.now() - began) / 1000);
      base.current = now;
      setElapsed(now);
      if (now >= total) setRunning(false);
    }, 200);
    return () => clearInterval(id);
  }, [running, total]);

  const restart = (at = 0) => {
    base.current = at;
    setElapsed(at);
  };

  const starts = steps.map((_, i) => steps.slice(0, i).reduce((sum, s) => sum + s.seconds, 0));
  const finished = elapsed >= total;
  const started = elapsed > 0 || running;
  const active = finished ? -1 : starts.findLastIndex((s) => elapsed >= s);
  const left = active >= 0 ? Math.ceil(starts[active] + steps[active].seconds - elapsed) : 0;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-6 rounded-card bg-ink p-6 text-white md:p-8">
        <div className="flex flex-col gap-2">
          <p className="eyebrow text-periwinkle">{finished ? "Done" : started ? steps[active].title : "Step timer"}</p>
          <p role="timer" className="font-display text-[clamp(64px,8vw,96px)] leading-[0.9] tracking-[-0.04em] tabular-nums">{clock(elapsed)}</p>
          <p className="text-ash">{finished ? "Pour, wait a minute, taste." : started ? `${left} s left in this step` : `${clock(total)} in total`}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {!finished && (
            <Button look="white" onClick={() => setRunning((r) => !r)}>
              {running ? <Pause /> : <Play />}
              {running ? "Pause" : started ? "Continue" : "Start"}
            </Button>
          )}
          {started && (
            <Button
              look="outlineWhite"
              onClick={() => {
                setRunning(false);
                restart();
              }}
            >
              Reset
            </Button>
          )}
        </div>
      </div>
      <p aria-live="assertive" className="sr-only">{running && active >= 0 ? `${steps[active].title}. ${steps[active].text}` : finished ? "Done" : ""}</p>
      <ol>
        {steps.map((s, i) => {
          const isActive = started && i === active;
          const isDone = started && elapsed >= starts[i] + s.seconds;
          const share = isDone ? 1 : isActive ? (elapsed - starts[i]) / s.seconds : 0;
          return (
            <li key={s.title} aria-current={isActive ? "step" : undefined} className="relative flex gap-5 border-t border-line py-7 md:gap-8">
              <span aria-hidden="true" className="absolute -top-px left-0 h-0.5 w-full origin-left bg-cobalt" style={{ transform: `scaleX(${share})` }} />
              <span aria-hidden="true" className={`grid h-8 w-8 shrink-0 place-items-start font-serif text-[32px] leading-none italic ${isActive || isDone ? "text-cobalt" : "text-slate"}`}>
                {isDone ? <Check className="mt-1.5 size-5" /> : `${i + 1}`}
              </span>
              <div className="flex flex-1 flex-col gap-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="heading-sm">{s.title}</h3>
                  <button type="button" onClick={() => restart(starts[i])} className="min-h-6 text-[14px] font-medium text-slate underline-offset-4 tabular-nums hover:text-cobalt hover:underline">
                    <span className="sr-only">Jump to </span>
                    {clock(starts[i])} to {clock(starts[i] + s.seconds)}
                  </button>
                </div>
                <p className="leading-[1.6] text-slate">{s.text}</p>
                {s.pour && <p className="font-semibold text-cobalt">{s.pour === 1 ? `Up to ${water} g of water` : `Pour to ${Math.round(water * s.pour)} g`}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
