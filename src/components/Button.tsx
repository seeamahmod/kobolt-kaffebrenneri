import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "./icons";

const base = "inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 py-3 text-center text-[16px] leading-[1.2] font-semibold transition-colors duration-200";
const looks = {
  cobalt: "bg-cobalt text-white hover:bg-cobalt-deep",
  ink: "bg-ink text-white hover:bg-cobalt",
  white: "bg-white text-ink hover:bg-frost",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  outlineWhite: "border border-cobalt-field text-white hover:bg-white hover:text-ink",
};
export type Look = keyof typeof looks;

type LinkProps = { to: string; look?: Look; className?: string; children: ReactNode };

export const ButtonLink = ({ to, look = "cobalt", className = "", children }: LinkProps) => (
  <Link to={to} className={`${base} ${looks[look]} ${className}`}>
    {children}
  </Link>
);

type ButtonProps = ComponentProps<"button"> & { look?: Look };

export const Button = ({ look = "cobalt", className = "", type = "button", ...rest }: ButtonProps) => (
  <button type={type} className={`${base} ${looks[look]} disabled:cursor-not-allowed disabled:opacity-45 ${className}`} {...rest} />
);

/** Underlined link with an arrow that leans forward on hover. */
export const ArrowLink = ({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) => (
  <Link to={to} className={`group inline-flex shrink-0 items-center gap-2 border-b border-current pb-1.5 text-[16px] leading-[1.3] font-semibold transition-colors hover:text-cobalt ${className}`}>
    {children}
    <ArrowRight className="size-5 p-px transition-transform duration-300 group-hover:translate-x-1" />
  </Link>
);
