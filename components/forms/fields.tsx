"use client";

import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export type Errors<T extends string> = Partial<Record<T, string>>;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^[+()\-\s\d]{7,20}$/;

const base =
  "peer w-full rounded-none border-0 border-b bg-transparent px-0 pb-3 pt-2 text-base text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-gold";

function Wrap({
  id,
  label,
  required,
  error,
  hint,
  children,
  className = "",
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="t-label block text-ink/70">
        {label}
        {required ? <span className="text-gold-deep"> *</span> : <span className="ml-1 normal-case tracking-normal text-muted">(optional)</span>}
      </label>
      <div className="relative mt-3">{children}</div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs text-[#a3412b]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  hint?: string;
  className?: string;
};

export function TextField({
  type = "text",
  autoComplete,
  placeholder,
  ...p
}: FieldProps & { type?: string; autoComplete?: string; placeholder?: string }) {
  return (
    <Wrap {...p}>
      <input
        id={p.id}
        name={p.id}
        type={type}
        value={p.value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(e) => p.onChange(e.target.value)}
        aria-invalid={!!p.error}
        aria-required={p.required}
        aria-describedby={p.error ? `${p.id}-error` : p.hint ? `${p.id}-hint` : undefined}
        className={`${base} ${p.error ? "border-[#a3412b]" : "border-line"}`}
      />
    </Wrap>
  );
}

export function TextArea({ rows = 5, placeholder, ...p }: FieldProps & { rows?: number; placeholder?: string }) {
  return (
    <Wrap {...p}>
      <textarea
        id={p.id}
        name={p.id}
        rows={rows}
        value={p.value}
        placeholder={placeholder}
        onChange={(e) => p.onChange(e.target.value)}
        aria-invalid={!!p.error}
        aria-required={p.required}
        aria-describedby={p.error ? `${p.id}-error` : p.hint ? `${p.id}-hint` : undefined}
        className={`${base} resize-y ${p.error ? "border-[#a3412b]" : "border-line"}`}
      />
    </Wrap>
  );
}

export function SelectField({ options, ...p }: FieldProps & { options: string[] }) {
  return (
    <Wrap {...p}>
      <select
        id={p.id}
        name={p.id}
        value={p.value}
        onChange={(e) => p.onChange(e.target.value)}
        aria-invalid={!!p.error}
        aria-required={p.required}
        aria-describedby={p.error ? `${p.id}-error` : undefined}
        className={`${base} cursor-pointer appearance-none pr-8 ${p.value ? "" : "text-muted/70"} ${p.error ? "border-[#a3412b]" : "border-line"}`}
      >
        <option value="">Select an option</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden strokeWidth={1.5} className="pointer-events-none absolute right-0 top-3 size-4 text-gold" />
    </Wrap>
  );
}

export function SubmitButton({ children, loading = false }: { children: ReactNode; loading?: boolean }) {
  return (
    <button
      type="submit"
      disabled={loading}
      aria-busy={loading}
      className="group inline-flex min-h-13 items-center gap-3 rounded-[2px] bg-gold px-8 py-4 text-[0.8125rem] font-semibold tracking-wide text-charcoal transition-colors duration-500 hover:bg-charcoal hover:text-white disabled:cursor-wait disabled:opacity-70 disabled:hover:bg-gold disabled:hover:text-charcoal"
    >
      {loading ? "Sending…" : children}
      {loading ? (
        <span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-charcoal/30 border-t-charcoal" />
      ) : (
        <span aria-hidden className="transition-transform group-hover:translate-x-1">
          →
        </span>
      )}
    </button>
  );
}

/** Hidden spam trap: real visitors never see or tick it. */
export function Honeypot({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <input
      type="checkbox"
      name="botcheck"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="hidden"
    />
  );
}

/** Shown when sending fails: lets the visitor send the same details by email instead. */
export function SendError({ gmailHref, mailtoHref, email }: { gmailHref: string; mailtoHref: string; email: string }) {
  const link = "font-semibold text-ink underline decoration-gold underline-offset-4 hover:text-gold-deep";
  return (
    <div role="alert" className="border-l-2 border-[#a3412b] bg-[#a3412b]/[0.04] px-5 py-4 text-sm leading-relaxed text-ink/80">
      Sorry, your message could not be sent just now. Please try again, or{" "}
      <a href={gmailHref} target="_blank" rel="noreferrer" className={link}>
        send it with Gmail
      </a>
      ,{" "}
      <a href={mailtoHref} className={link}>
        your email app
      </a>{" "}
      or write to us at {email}.
    </div>
  );
}

export function FormSuccess({
  message,
  onReset,
  children,
}: {
  message: string;
  onReset: () => void;
  children?: ReactNode;
}) {
  return (
    <div role="status" className="border border-gold/40 bg-cream p-8 md:p-12">
      <span aria-hidden className="grid size-12 place-items-center rounded-full border border-gold text-gold">
        ✓
      </span>
      <p className="mt-8 font-serif text-2xl leading-snug md:text-3xl">{message}</p>
      {children}
      <button
        type="button"
        onClick={onReset}
        className="mt-8 text-sm font-semibold underline decoration-gold underline-offset-4 hover:text-gold-deep"
      >
        Fill in the form again
      </button>
    </div>
  );
}
