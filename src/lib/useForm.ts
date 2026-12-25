import { useRef, useState, type ChangeEvent, type FormEvent } from "react";

type Rules<T> = { [K in keyof T]?: (value: T[K]) => string | undefined };

export const required = (message: string) => (value: string) => (value.trim() ? undefined : message);
export const email = (value: string) => {
  if (!value.trim()) return "Please add your email address";
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? undefined : "This does not look like an email address";
};

/** Validates on submit, then again while the visitor corrects a field. Nothing is ever sent. */
export function useForm<T extends Record<string, string>>(initial: T, rules: Rules<T>) {
  const [values, setValues] = useState(initial);
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const check = (v: T) => {
    const errors: Partial<Record<keyof T, string>> = {};
    for (const key in rules) {
      const message = rules[key]?.(v[key]);
      if (message) errors[key] = message;
    }
    return errors;
  };
  const errors: Partial<Record<keyof T, string>> = tried ? check(values) : {};

  return {
    values,
    errors,
    done,
    form,
    set: (key: keyof T, value: string) => setValues((v) => ({ ...v, [key]: value })),
    field: (key: keyof T & string) => ({
      name: key,
      value: values[key],
      error: errors[key],
      onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setValues((v) => ({ ...v, [key]: e.target.value })),
    }),
    submit: (e: FormEvent) => {
      e.preventDefault();
      setTried(true);
      const found = Object.keys(check(values));
      if (found.length) form.current?.querySelector<HTMLElement>(`[name="${found[0]}"]`)?.focus();
      else setDone(true);
    },
    reset: () => {
      setValues(initial);
      setTried(false);
      setDone(false);
    },
  };
}
