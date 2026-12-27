"use client";

import { useId } from "react";

interface BaseProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string | null;
  required?: boolean;
  placeholder?: string;
  hint?: string;
}

const CONTROL =
  "mt-2 w-full rounded-sm border bg-white px-4 py-3 text-[0.95rem] text-[var(--color-ink)] outline-none transition-colors placeholder:text-[var(--color-ink)]/35 min-h-[48px]";

function borderFor(error?: string | null) {
  return error
    ? "border-[#b3261e] focus:border-[#b3261e]"
    : "border-[var(--color-navy)]/20 focus:border-[var(--color-orange)]";
}

function Shell({
  label,
  id,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  id: string;
  error?: string | null;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <p className="block">
      <label
        htmlFor={id}
        className="font-sans text-[0.82rem] font-semibold text-[var(--color-navy)]"
      >
        {label}
        {required && (
          <span className="text-[var(--color-orange-ink)]" aria-hidden>
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <span
          id={`${id}-hint`}
          className="mt-1.5 block text-[0.78rem] text-[var(--color-ink)]/55"
        >
          {hint}
        </span>
      )}
      {error && (
        <span
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 block text-[0.78rem] font-medium text-[#b3261e]"
        >
          {error}
        </span>
      )}
    </p>
  );
}

export function TextField({
  type = "text",
  ...p
}: BaseProps & { type?: string }) {
  const id = useId();
  return (
    <Shell label={p.label} id={id} error={p.error} hint={p.hint} required={p.required}>
      <input
        id={id}
        type={type}
        value={p.value}
        required={p.required}
        placeholder={p.placeholder}
        aria-invalid={Boolean(p.error)}
        aria-describedby={p.error ? `${id}-error` : p.hint ? `${id}-hint` : undefined}
        onChange={(e) => p.onChange(e.target.value)}
        className={`${CONTROL} ${borderFor(p.error)}`}
      />
    </Shell>
  );
}

export function TextAreaField({ rows = 5, ...p }: BaseProps & { rows?: number }) {
  const id = useId();
  return (
    <Shell label={p.label} id={id} error={p.error} hint={p.hint} required={p.required}>
      <textarea
        id={id}
        rows={rows}
        value={p.value}
        required={p.required}
        placeholder={p.placeholder}
        aria-invalid={Boolean(p.error)}
        aria-describedby={p.error ? `${id}-error` : p.hint ? `${id}-hint` : undefined}
        onChange={(e) => p.onChange(e.target.value)}
        className={`${CONTROL} resize-y ${borderFor(p.error)}`}
      />
    </Shell>
  );
}

export function SelectField({
  options,
  ...p
}: BaseProps & { options: { value: string; label: string }[] }) {
  const id = useId();
  return (
    <Shell label={p.label} id={id} error={p.error} hint={p.hint} required={p.required}>
      <select
        id={id}
        value={p.value}
        required={p.required}
        aria-invalid={Boolean(p.error)}
        aria-describedby={p.error ? `${id}-error` : undefined}
        onChange={(e) => p.onChange(e.target.value)}
        className={`${CONTROL} ${borderFor(p.error)}`}
      >
        <option value="">{p.placeholder ?? "Please choose"}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Shell>
  );
}

export function CheckboxField({
  label,
  checked,
  onChange,
  error,
}: {
  label: React.ReactNode;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string | null;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          aria-invalid={Boolean(error)}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-orange)]"
        />
        <label
          htmlFor={id}
          className="text-[0.88rem] leading-relaxed text-[var(--color-ink)]/80"
        >
          {label}
        </label>
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-[0.78rem] font-medium text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  );
}
