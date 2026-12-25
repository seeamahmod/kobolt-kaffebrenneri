import { Link } from "react-router-dom";

export const Logo = ({ dark }: { dark?: boolean }) => (
  <Link to="/" aria-label="Kobolt, home" className={`flex min-h-6 w-fit items-center gap-2.5 ${dark ? "text-white" : "text-ink"}`}>
    <span className={`size-4.5 rounded-full ${dark ? "bg-periwinkle" : "bg-cobalt"}`} />
    <span className="font-display text-2xl leading-none font-semibold tracking-[-0.02em]">Kobolt</span>
  </Link>
);
