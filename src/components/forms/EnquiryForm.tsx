"use client";

import { useRef, useState } from "react";
import { SelectField, TextAreaField, TextField } from "./Field";
import {
  contactPhone,
  submitForm,
  validate,
  type FormKind,
  type SubmitState,
} from "@/lib/forms";

interface Values {
  name: string;
  email: string;
  organisation: string;
  type: string;
  message: string;
}

const EMPTY: Values = {
  name: "",
  email: "",
  organisation: "",
  type: "",
  message: "",
};

export default function EnquiryForm({
  kind,
  title,
  submitLabel,
  types,
  showOrganisation = false,
}: {
  kind: FormKind;
  title: string;
  submitLabel: string;
  types: { value: string; label: string }[];
  showOrganisation?: boolean;
}) {
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string | null>>>({});
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const honeypot = useRef("");

  const set = (k: keyof Values) => (value: string) => {
    setV((prev) => ({ ...prev, [k]: value }));
    setErrors((prev) => ({ ...prev, [k]: null }));
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e: Partial<Record<keyof Values, string | null>> = {
      name: validate.required(v.name),
      email: validate.required(v.email) ?? validate.email(v.email),
      type: validate.required(v.type),
      message: validate.required(v.message) ?? validate.minWords(5)(v.message),
    };
    const cleaned = Object.fromEntries(Object.entries(e).filter(([, m]) => m));
    setErrors(cleaned);
    if (Object.keys(cleaned).length > 0) return;
    if (honeypot.current) return;

    setState({ status: "submitting" });
    setState(await submitForm(kind, { ...v, form: title }));
  }

  if (state.status === "ok") {
    return (
      <div
        role="status"
        className="rounded-sm border border-[var(--color-navy)]/15 bg-white p-8 text-center"
      >
        <h2 className="font-display text-[var(--text-h3)] text-[var(--color-navy)]">
          Message sent
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[var(--color-ink)]/75">
          Thank you for getting in touch. Someone from the team will respond to
          you directly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-sm border border-[var(--color-navy)]/15 bg-white p-6 lg:p-8"
    >
      <h2 className="font-display text-[var(--text-h3)] text-[var(--color-navy)]">
        {title}
      </h2>

      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        onChange={(e) => (honeypot.current = e.target.value)}
        className="absolute left-[-9999px] h-px w-px opacity-0"
      />

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Name"
            value={v.name}
            onChange={set("name")}
            error={errors.name}
            required
            placeholder="Enter your name"
          />
          <TextField
            label="Email"
            type="email"
            value={v.email}
            onChange={set("email")}
            error={errors.email}
            required
            placeholder="Enter your email address"
          />
        </div>

        {showOrganisation && (
          <TextField
            label="Organisation"
            value={v.organisation}
            onChange={set("organisation")}
            error={errors.organisation}
            placeholder="Your organisation or company"
            hint="Optional"
          />
        )}

        <SelectField
          label="Enquiry type"
          value={v.type}
          onChange={set("type")}
          error={errors.type}
          required
          placeholder="Select an enquiry type"
          options={types}
        />

        <TextAreaField
          label="Message"
          value={v.message}
          onChange={set("message")}
          error={errors.message}
          required
          placeholder="Tell us how we can help…"
        />
      </div>

      {state.status === "unconfigured" && (
        <div
          role="alert"
          className="mt-6 rounded-sm border border-[var(--color-orange)]/50 bg-[var(--color-orange)]/10 p-4 text-[0.88rem] text-[var(--color-ink)]"
        >
          <strong className="font-semibold">
            Online messages are not switched on yet.
          </strong>{" "}
          Nothing you typed has been sent. Please call
          {contactPhone ? (
            <>
              {" "}
              <a
                href={`tel:${contactPhone.replace(/\s+/g, "")}`}
                className="font-semibold underline"
              >
                {contactPhone}
              </a>
            </>
          ) : (
            " us"
          )}{" "}
          in the meantime.
        </div>
      )}
      {state.status === "error" && (
        <div
          role="alert"
          className="mt-6 rounded-sm border border-[#b3261e]/40 bg-[#b3261e]/8 p-4 text-[0.88rem] text-[#b3261e]"
        >
          {state.message}
        </div>
      )}

      <button
        type="submit"
        disabled={state.status === "submitting"}
        className="mt-7 min-h-[48px] w-full rounded-full bg-[var(--color-orange)] px-7 text-[0.95rem] font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-gold)] disabled:opacity-60"
      >
        {state.status === "submitting" ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
