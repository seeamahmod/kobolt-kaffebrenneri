import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./motion";

/** Drives a sideways rail: which ends it has reached, and a move by as many cards as fit on the screen. */
export function useRail() {
  const rail = useRef<HTMLDivElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const read = () => {
      const start = el.scrollLeft <= 4;
      const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      setEnds((was) => (was.start === start && was.end === end ? was : { start, end }));
    };
    read();
    el.addEventListener("scroll", read, { passive: true });
    const size = new ResizeObserver(read);
    size.observe(el);
    return () => {
      el.removeEventListener("scroll", read);
      size.disconnect();
    };
  }, []);

  const move = useCallback((direction: 1 | -1) => {
    const el = rail.current;
    const [first, second] = el ? (Array.from(el.children) as HTMLElement[]) : [];
    if (!el || !second) return;
    const step = second.offsetLeft - first.offsetLeft;
    const style = getComputedStyle(el);
    const room = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const fit = Math.max(1, Math.floor((room + step - first.offsetWidth + 1) / step));
    const at = Math.round(el.scrollLeft / step);
    el.scrollTo({ left: (at + direction * fit) * step, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, []);

  return { rail, ends, move };
}
