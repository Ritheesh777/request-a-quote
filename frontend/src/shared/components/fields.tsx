import { Check, LoaderCircle, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Expand } from "./expand";

export const formHeading = "mb-3 text-2xl leading-tight font-extrabold tracking-[-0.03em]";

/** A shallow tray that holds raised boxes. It reaches a little past the text, so the boxes line up with the heading. */
export const tray = "-mx-2.5 gap-2.5 rounded-3xl bg-tray p-2.5 inset-shadow-tray";

// The whole box is the input, so a tap anywhere on it works. 16px text stops iPhones from zooming in.
const control =
  "h-16 w-full scroll-my-24 truncate rounded-2xl border border-line bg-white pt-6 pr-3 pb-1 pl-16 text-base font-medium text-ink shadow-raised transition-colors placeholder:font-normal placeholder:text-muted hover:border-coral focus-visible:border-transparent focus-visible:outline-offset-0 focus-visible:outline-coral aria-invalid:border-alert";

export type FieldProps = { name: string; label: string; error?: string; wide?: boolean };

export function FieldTray({ children }: { children: ReactNode }) {
  return (
    <div className="@container">
      <div className={`${tray} grid @md:grid-cols-2`}>{children}</div>
    </div>
  );
}

export function FieldError({ name, error }: { name: string; error?: string }) {
  return (
    <Expand id={`${name}-error`} className="pt-1.5 text-sm font-semibold text-alert">
      {error}
    </Expand>
  );
}

/** `badge` is the icon or text at the start of the box. It lights up when the field is in use or filled in. */
function Field({ name, label, error, wide, badge, children }: FieldProps & { badge: ReactNode; children: ReactNode }) {
  return (
    <div className={wide ? "@md:col-span-2" : undefined}>
      <div className="group relative">
        {children}
        <label htmlFor={name} className="pointer-events-none absolute top-2.5 left-[calc(4rem+1px)] text-[0.8125rem] leading-4 font-bold">
          {label}
        </label>
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-2.5 grid size-11 -translate-y-1/2 place-items-center overflow-hidden rounded-xl bg-tray text-[0.8125rem] font-extrabold"
        >
          <span className="absolute inset-0 bg-sunrise opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-has-[input:not(:placeholder-shown),select:valid]:opacity-100" />
          <span className="relative">{badge}</span>
        </span>
      </div>
      <FieldError name={name} error={error} />
    </div>
  );
}

const describe = ({ name, error }: FieldProps) => ({
  id: name,
  name,
  required: true,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${name}-error` : undefined,
});

type IconProps = { Icon: LucideIcon };
const badgeIcon = { className: "size-5", strokeWidth: 2.2 };

export function TextField({ placeholder, Icon, ...field }: FieldProps & IconProps & { placeholder: string }) {
  return (
    <Field {...field} badge={<Icon {...badgeIcon} />}>
      <input {...describe(field)} type="text" autoComplete="off" placeholder={placeholder} className={control} />
    </Field>
  );
}

export function AmountField({ placeholder, ...field }: FieldProps & { placeholder: string }) {
  return (
    <Field {...field} badge="AED">
      <input
        {...describe(field)}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder={placeholder}
        className={`${control} tabular-nums`}
      />
    </Field>
  );
}

export function SelectField({ options, prompt, Icon, ...field }: FieldProps & IconProps & { options: string[]; prompt: string }) {
  return (
    <Field {...field} badge={<Icon {...badgeIcon} />}>
      <select {...describe(field)} defaultValue="" className={`${control} select-arrow cursor-pointer appearance-none pr-9`}>
        <option value="" disabled>
          {prompt}
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Field>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      aria-disabled={pending}
      className="group relative flex h-14 w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-sunrise px-4 text-lg font-extrabold text-ink shadow-glow transition active:scale-[0.98] aria-disabled:cursor-wait"
    >
      {/* A band of light crosses the button on hover. */}
      <span aria-hidden className="absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/50 transition-transform duration-700 ease-out-soft group-hover:translate-x-[640%]" />
      {pending && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
      <span className="relative">{pending ? "Saving…" : children}</span>
    </button>
  );
}

/** Always on the page, so screen readers announce the message when it changes. */
export function FormMessage({ error, success }: { error: string | null; success: ReactNode }) {
  return (
    <div aria-live="polite" className="-mt-5 scroll-mb-8 text-sm font-medium">
      <Expand className="pt-5">
        {error ? (
          <p className="text-alert">{error}</p>
        ) : (
          success && (
            <div className="flex items-center gap-2.5">
              <span className="grid size-6 shrink-0 animate-pop place-items-center rounded-full bg-good text-white">
                <Check aria-hidden className="size-4" strokeWidth={3} />
              </span>
              <div className="flex flex-1 items-center gap-3">{success}</div>
            </div>
          )
        )}
      </Expand>
    </div>
  );
}
