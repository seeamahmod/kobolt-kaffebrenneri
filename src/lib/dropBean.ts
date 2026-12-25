import { gsap, prefersReducedMotion } from "./motion";

/** One roasted bean jumps out of the button and falls into the basket icon of the header. */
export function dropBean(from?: Element | null): Promise<void> {
  const header = document.querySelector("[data-header]");
  const basket = [...document.querySelectorAll("[data-basket-target]")].find((el) => el.getClientRects().length);
  const shape = document.querySelector("[data-bean-template]");
  if (!from || !header || !basket || !shape || prefersReducedMotion()) return Promise.resolve();

  const start = from.getBoundingClientRect();
  const target = basket.getBoundingClientRect();
  // The header may be hidden or sliding in. It always comes to rest at the top of the window.
  const endY = target.top - header.getBoundingClientRect().top + target.height / 2;
  const endX = target.left + target.width / 2;
  const x = start.left + start.width / 2;
  const y = start.top;

  const bean = shape.cloneNode(true) as HTMLElement;
  bean.removeAttribute("data-bean-template");
  bean.hidden = false;
  document.body.append(bean);

  return new Promise((resolve) => {
    gsap
      .timeline({
        onComplete: () => {
          bean.remove();
          gsap.fromTo(basket, { y: 0 }, { y: 4, duration: 0.09, ease: "power2.out", yoyo: true, repeat: 1, clearProps: "transform" });
          resolve();
        },
      })
      .set(bean, { x, y, xPercent: -50, yPercent: -50, scale: 0.4 })
      .to(bean, { x: endX, duration: 0.75, ease: "power1.inOut" }, 0)
      .to(bean, { y: Math.max(24, Math.min(y, endY) - 36), scale: 1, duration: 0.48, ease: "power2.out" }, 0)
      .to(bean, { y: endY, scale: 0.7, duration: 0.27, ease: "power2.in" }, 0.48)
      .to(bean, { rotation: 420, duration: 0.75, ease: "none" }, 0);
  });
}
