/** Coffee bean drawn at 24 by 24, coloured with currentColor. */
export function Bean({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <g transform="rotate(32 12 12)">
        <ellipse cx="12" cy="12" rx="7.6" ry="10.6" fill="currentColor" />
        <path d="M12.4 1.9c-3.6 4.2 3 7.2.2 11.2-2 2.9-1.7 5.7-.4 9" fill="none" stroke="#16191f" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
