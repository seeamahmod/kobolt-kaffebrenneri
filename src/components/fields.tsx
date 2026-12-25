import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { ChevronDown } from "./icons";

const box = "w-full rounded-card border bg-white px-4 text-[16px] leading-[1.4] text-ink placeholder:text-slate focus:outline-2 focus:outline-offset-1 focus:outline-cobalt";
const border = (error?: string) => (error ? "border-alert" : "border-line");

type Shared = { label: string; error?: string; hint?: string };

function Field({ id, label, error, hint, children }: Shared & { id: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] leading-[1.4] font-medium">{label}</label>
      {children}
      {error ? (
        <p id={`${id}-note`} className="text-[14px] leading-[1.4] text-alert">{error}</p>
      ) : (
        hint && <p id={`${id}-note`} className="text-[14px] leading-[1.4] text-slate">{hint}</p>
      )}
    </div>
  );
}

const described = (id: string, { error, hint }: Partial<Shared>) => ({ id, "aria-invalid": error ? true : undefined, "aria-describedby": error || hint ? `${id}-note` : undefined });

export function TextField({ label, error, hint, ...rest }: Shared & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <Field id={id} {...{ label, error, hint }}>
      <input {...described(id, { error, hint })} className={`${box} ${border(error)} h-13`} {...rest} />
    </Field>
  );
}

export function TextArea({ label, error, hint, ...rest }: Shared & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <Field id={id} {...{ label, error, hint }}>
      <textarea rows={5} {...described(id, { error, hint })} className={`${box} ${border(error)} py-3.5`} {...rest} />
    </Field>
  );
}

export function SelectField({ label, error, hint, children, ...rest }: Shared & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return (
    <Field id={id} {...{ label, error, hint }}>
      <span className="relative block">
        <select {...described(id, { error, hint })} className={`${box} ${border(error)} h-13 appearance-none pr-11`} {...rest}>
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 text-ink right-4 -translate-y-1/2" />
      </span>
    </Field>
  );
}

type ChoiceProps<T extends string> = {
  legend: string;
  name: string;
  options: readonly { id: T; label: string; text?: string }[];
  value: T;
  onChange: (value: T) => void;
  /** Cards show a second line of text, pills only the label. */
  as?: "pills" | "cards";
};

/** Radio group drawn as pills or cards. */
export function Choice<T extends string>({ legend, name, options, value, onChange, as = "pills" }: ChoiceProps<T>) {
  const cards = as === "cards";
  return (
    <fieldset>
      <legend className="mb-3 text-[14px] leading-[1.4] font-medium">{legend}</legend>
      <div className={cards ? `grid gap-3 ${options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}` : "flex flex-wrap gap-2"}>
        {options.map((o) => (
          <label
            key={o.id}
            className={`relative flex min-h-11 cursor-pointer flex-col justify-center border transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cobalt ${cards ? "gap-1 rounded-card p-4" : "rounded-full px-5"} ${value === o.id ? "border-cobalt bg-cobalt text-white" : "border-line bg-white hover:border-ink"}`}
          >
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} className="absolute inset-0 cursor-pointer appearance-none opacity-0" />
            <span className="text-[16px] leading-[1.3] font-medium">{o.label}</span>
            {o.text && <span className={`text-[14px] leading-[1.4] ${value === o.id ? "text-frost" : "text-slate"}`}>{o.text}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
