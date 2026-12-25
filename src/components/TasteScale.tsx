/** Five dots for acidity, sweetness and body. */
export const TasteScale = ({ label, value }: { label: string; value: number }) => (
  <div className="flex items-center justify-between gap-6 border-b border-line py-3.5">
    <dt>{label}</dt>
    <dd className="flex gap-1.5">
      <span className="sr-only">{value} of 5</span>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} aria-hidden="true" className={`size-2.5 rounded-full ${n <= value ? "bg-cobalt" : "bg-frost"}`} />
      ))}
    </dd>
  </div>
);
