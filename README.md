# Kobolt Kaffebrenneri

Website for Kobolt Kaffebrenneri, a concept light roast coffee roastery and café in Grünerløkka, Oslo, built from the Kobolt Figma design. Kobolt is not a real shop and nothing can be ordered.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger) · Lenis smooth scroll · React Router · Nucleo icons

## Motion

- The giant wordmark pops up letter by letter, uneven like beans at first crack
- A bean travels past the four roasting steps and turns from green to light roast as you scroll
- Adding to the basket drops a bean into the header basket, and the count ticks when it lands
- The next-roast bar fills once, origins run in a marquee, and photos drift at the speeds in the Figma layer names
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/coffees` · `/coffees/:slug` · `/tasting-box` · `/subscriptions` · `/basket` · `/checkout` · `/brewing-gear` · `/gift-cards` · `/roastery-cafe` · `/brew-guides` · `/brew-guides/:slug` · `/our-sourcing` · `/transparency-report` · `/journal` · `/journal/:slug` · `/wholesale` · `/careers` · `/faq` · `/contact` · `/shipping-and-returns` · `/privacy` · `/terms`

Every page is pre-rendered to static HTML. The basket lives in the browser's local storage, the checkout stops before payment, and forms are demos: nothing is sent.

## Scripts

```bash
npm install
npm run dev                          # http://localhost:5313
npm run build                        # type check, build and pre-render into dist
npm run prepare:images -- <folder>   # original photos to WebP in src/assets/img, add names to redo only those
```

## License

MIT © 2026 Seeam Ahmod
