import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { mainNav } from "../data/site";
import { useBasket } from "../lib/basket";
import { ButtonLink } from "./Button";
import { BagShopping, Menu } from "./icons";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/** True while the visitor scrolls down past the first screenful. */
function useScrolledAway() {
  const [away, setAway] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setAway(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return away;
}

function BasketLink() {
  const { landed } = useBasket();
  return (
    <Link to="/basket" aria-label={`Basket, ${landed} ${landed === 1 ? "item" : "items"}`} className="flex min-h-11 items-center gap-2 text-[16px] leading-[1.2] font-medium hover:text-cobalt">
      <span data-basket-target className="grid size-5 place-items-center">
        <BagShopping />
      </span>
      <span>
        <span className="max-sm:sr-only">Basket </span>(
        <span key={landed} className={`inline-block tabular-nums ${landed ? "tick" : ""}`}>{landed}</span>)
      </span>
    </Link>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const away = useScrolledAway();
  const { isArriving, message } = useBasket();
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        data-header
        data-section="01"
        className={`sticky top-0 z-40 bg-paper transition-transform duration-300 ease-out-soft focus-within:translate-y-0 ${away && !isArriving && !open ? "-translate-y-full" : ""}`}
      >
        <div className="wrap flex h-18 items-center justify-between gap-6 nav:grid nav:h-25 nav:grid-cols-[1fr_auto_1fr]">
          <div className="flex">
            <Logo />
          </div>
          <nav aria-label="Main" className="hidden nav:block">
            <ul className="flex gap-9">
              {mainNav.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} className={({ isActive }) => `block py-3 text-[16px] leading-[1.2] font-medium hover:text-cobalt ${isActive ? "text-cobalt" : ""}`}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-4 justify-self-end sm:gap-6">
            <BasketLink />
            <ButtonLink to="/coffees" look="ink" className="max-sm:hidden">Shop coffee</ButtonLink>
            <button ref={opener} type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="grid size-11 place-items-center rounded-full border border-line nav:hidden">
              <Menu />
            </button>
          </div>
        </div>
        <p aria-live="polite" className="sr-only">{message}</p>
      </header>
      {open && (
        <MobileMenu
          onClose={() => {
            setOpen(false);
            opener.current?.focus();
          }}
        />
      )}
    </>
  );
}
