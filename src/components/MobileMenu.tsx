import { useEffect, useRef, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { mainNav, menuExtras } from "../data/site";
import { useLenis } from "../lib/motion";
import { ButtonLink } from "./Button";
import { Xmark } from "./icons";
import { Logo } from "./Logo";

export function MobileMenu({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    lenis?.stop();
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    // The menu only exists below the desktop navigation.
    const wide = window.matchMedia("(min-width: 70rem)");
    wide.addEventListener("change", onClose);
    return () => {
      wide.removeEventListener("change", onClose);
      document.documentElement.style.overflow = overflow;
      lenis?.start();
    };
    // The menu is mounted once per opening.
  }, []);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") return onClose();
    if (e.key !== "Tab" || !panel.current) return;
    const stops = panel.current.querySelectorAll<HTMLElement>("a, button");
    const [first, last] = [stops[0], stops[stops.length - 1]];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div ref={panel} role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent onKeyDown={onKeyDown} onClick={(e) => (e.target as HTMLElement).closest("a") && onClose()} className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink text-white">
      <div className="wrap flex h-18 shrink-0 items-center justify-between">
        <Logo dark />
        <button data-close type="button" aria-label="Close menu" onClick={onClose} className="grid size-11 place-items-center rounded-full border border-ink-line">
          <Xmark />
        </button>
      </div>
      <nav aria-label="Menu" className="wrap flex flex-1 flex-col gap-8 pt-6 pb-8">
        <ul>
          {mainNav.map((l) => (
            <li key={l.to} className="border-b border-ink-line">
              <Link to={l.to} className="block py-3.5 font-display text-[34px] leading-[1.15] tracking-[-0.03em]">{l.label}</Link>
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-2 gap-x-6">
          {menuExtras.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="flex min-h-11 items-center text-ash">{l.label}</Link>
            </li>
          ))}
        </ul>
        <ButtonLink to="/coffees" look="white" className="mt-auto">Shop coffee</ButtonLink>
      </nav>
    </div>
  );
}
