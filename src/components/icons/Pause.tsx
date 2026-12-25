import type { SVGProps } from "react";

export function Pause(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2.75" y="2.75" width="3.5" height="12.5" rx="1" ry="1" />
      <rect x="11.75" y="2.75" width="3.5" height="12.5" rx="1" ry="1" />
    </svg>
  );
}
