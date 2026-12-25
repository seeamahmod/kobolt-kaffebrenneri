import { Suspense, useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Bean } from "./components/Bean";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { metaFor } from "./data/seo";
import { useLenis, useScrollFx } from "./lib/motion";
import { RoutePage, routes } from "./routes";

/** Starts each page at the top, or at the anchor in the link. */
function useScrollRestoration(pathname: string, hash: string) {
  const lenis = useLenis();
  const first = useRef(true);
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    const landing = first.current;
    first.current = false;
    if (landing && !target) return;
    const top = target ? target.getBoundingClientRect().top + window.scrollY - 40 : 0;
    if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
    else window.scrollTo(0, top);
  }, [pathname, hash, lenis]);
}

function Site() {
  const { pathname, hash } = useLocation();
  const page = useRef<HTMLDivElement>(null);
  const meta = metaFor(pathname);

  useScrollRestoration(pathname, hash);
  useScrollFx(page, pathname);
  useEffect(() => {
    document.title = meta.title;
  }, [meta]);

  return (
    <>
      <a href="#main" className="fixed top-3 left-3 z-60 -translate-y-24 rounded-full bg-cobalt px-6 py-3 font-semibold text-white focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <div ref={page} key={pathname}>
        <main id="main" tabIndex={-1} className="outline-none">
          <Routes>
            {routes.map((route) => (
              <Route key={route.path} path={route.path} element={<RoutePage route={route} />} />
            ))}
          </Routes>
        </main>
        <Footer />
      </div>
      <span data-bean-template hidden aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-60 text-bean-roast">
        <Bean className="size-7" />
      </span>
    </>
  );
}

export const App = () => (
  <Suspense>
    <Site />
  </Suspense>
);
