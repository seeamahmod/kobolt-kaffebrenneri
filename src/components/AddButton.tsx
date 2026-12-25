import { useEffect, useRef, useState } from "react";
import { addToBasket } from "../lib/basket";
import { Check, Plus } from "./icons";

/** Text button on a product card. */
export function AddButton({ code, name }: { code: string; name: string }) {
  const button = useRef<HTMLButtonElement>(null);
  const [added, setAdded] = useState(0);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(0), 1600);
    return () => clearTimeout(timer);
  }, [added]);

  const Icon = added ? Check : Plus;
  return (
    <button
      ref={button}
      type="button"
      onClick={() => {
        addToBasket(code, 1, button.current);
        setAdded((n) => n + 1);
      }}
      className="-my-3 inline-flex min-h-11 items-center gap-1.5 text-[16px] leading-[1.2] font-semibold text-cobalt hover:text-ink"
    >
      <Icon />
      {added ? "Added" : "Add to basket"}
      <span className="sr-only">: {name}</span>
    </button>
  );
}
