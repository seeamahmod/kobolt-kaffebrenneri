import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "./icons";

type Props = { label: string; ends: { start: boolean; end: boolean }; onMove: (direction: 1 | -1) => void };

const look =
  "grid size-11 place-items-center rounded-full border border-ink transition-colors enabled:hover:border-cobalt enabled:hover:bg-cobalt enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-35 md:size-13";

/** Previous and next for a rail. When one reaches its end, the keyboard focus moves to the other. */
export function RailButtons({ label, ends, onMove }: Props) {
  const back = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const used = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const button = used.current;
    if (!button?.disabled) return;
    used.current = null;
    if (document.activeElement === button || document.activeElement === document.body) (button === next.current ? back : next).current?.focus({ preventScroll: true });
  }, [ends]);

  const go = (button: HTMLButtonElement, direction: 1 | -1) => {
    used.current = button;
    onMove(direction);
  };

  return (
    <div role="group" aria-label={label} className="flex shrink-0 gap-2">
      <button ref={back} type="button" aria-label="Previous" disabled={ends.start} onClick={(e) => go(e.currentTarget, -1)} className={look}>
        <ArrowLeft />
      </button>
      <button ref={next} type="button" aria-label="Next" disabled={ends.end} onClick={(e) => go(e.currentTarget, 1)} className={look}>
        <ArrowRight />
      </button>
    </div>
  );
}
