import { Bean } from "../components/Bean";
import { ButtonLink } from "../components/Button";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[70svh] flex-col items-start justify-center gap-7 py-20">
      <p aria-hidden="true" className="flex items-center font-display text-[clamp(110px,24vw,300px)] leading-[0.84] font-semibold tracking-[-0.06em] text-cobalt">
        4<Bean className="mx-[0.02em] size-[0.62em] text-bean-roast" />4
      </p>
      <h1 className="heading-lg">This page went up the chimney</h1>
      <p className="max-w-130 text-[18px] leading-[1.6] text-slate">The address is wrong, or the lot has sold out and left the shelf. The coffees that are here right now are one click away.</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink to="/coffees">See all coffees</ButtonLink>
        <ButtonLink to="/" look="outline">Back to the front page</ButtonLink>
      </div>
    </section>
  );
}
