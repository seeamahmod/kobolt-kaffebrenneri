import { useSyncExternalStore } from "react";

const never = () => () => {};

/** False on the server and during hydration, true right after. Use it for anything only the browser knows. */
export const useHydrated = () => useSyncExternalStore(never, () => true, () => false);
