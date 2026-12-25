import type { SVGProps } from "react";

export function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="14.25" y1="3.75" x2="3.75" y2="14.25" />
      <polyline points="8.24 3.75 14.25 3.75 14.25 9.76" />
    </svg>
  );
}
