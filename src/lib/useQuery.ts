import { useSearchParams } from "react-router-dom";
import { useHydrated } from "./useHydrated";

const none = new URLSearchParams();

/** Query string that is empty while hydrating, because the pre-rendered HTML never has one. */
export function useQuery() {
  const [params, setParams] = useSearchParams();
  const hydrated = useHydrated();
  const set = (changes: Record<string, string | null>) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        for (const [key, value] of Object.entries(changes)) {
          if (value) next.set(key, value);
          else next.delete(key);
        }
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  return { query: hydrated ? params : none, set };
}

/** The value when it is one of the allowed ones, otherwise the fallback. */
export const oneOf = <T extends string>(value: string | null, allowed: readonly T[], fallback: T): T =>
  allowed.includes(value as T) ? (value as T) : fallback;
