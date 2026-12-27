"use client";

import { useRef, useState } from "react";
import {
  CheckboxField,
  SelectField,
  TextAreaField,
  TextField,
} from "./Field";
import { contactPhone, submitForm, validate, type SubmitState } from "@/lib/forms";
import { vendorCategories, vendorLocations } from "@/lib/vendors";

const STEPS = ["Business", "Contact", "Review"] as const;

interface Values {
  businessName: string;
  category: string;
  location: string;
  description: string;
  products: string;
  contactName: string;
  email: string;
  phone: string;
  website: string;
  social: string;
  consent: boolean;
}

const EMPTY: Values = {
  businessName: "",
  category: "",
  location: "",
  description: "",
  products: "",
  contactName: "",
  email: "",
  phone: "",
  website: "",
  social: "",
  consent: false,
};

type Errors = Partial<Record<keyof Values, string | null>>;

export default function JoinForm() {
  const [step, setStep] = useState(0);
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const headingRef = useRef<HTMLParagraphElement>(null);
  // Bots fill hidden fields; people do not.
  const honeypot = useRef("");

  const set = <K extends keyof Values>(k: K) => (value: Values[K]) => {
    setV((prev) => ({ ...prev, [k]: value }));
    setErrors((prev) => ({ ...prev, [k]: null }));
  };

  function validateStep(i: number): boolean {
    const e: Errors = {};
    if (i === 0) {
      e.businessName = validate.required(v.businessName);
      e.category = validate.required(v.category);
      e.location = validate.required(v.location);
      e.description =
        validate.required(v.description) ?? validate.minWords(10)(v.description);
    }
    if (i === 1) {
      e.contactName = validate.required(v.contactName);
      e.email = validate.required(v.email) ?? validate.email(v.email);
      e.phone = validate.required(v.phone) ?? validate.phone(v.phone);
    }
    if (i === 2 && !v.consent) {
      e.consent = "Please confirm before submitting.";
    }
    const cleaned = Object.fromEntries(
      Object.entries(e).filter(([, msg]) => msg),
    ) as Errors;
    setErrors(cleaned);
    return Object.keys(cleaned).length === 0;
  }

  function next() {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    headingRef.current?.focus();
  }

  function back() {
    setStep((s) => Math.max(s - 1, 0));
    headingRef.current?.focus();
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validateStep(2)) return;
    if (honeypot.current) return; // silently drop bots
    setState({ status: "submitting" });
    setState(await submitForm("membership", { ...v, form: "Membership application" }));
  }

  if (state.status === "ok") {
    return (
      <div
        role="status"
        className="rounded-sm border border-[var(--color-navy)]/15 bg-white p-8 text-center"
      >
        <h2 className="font-display text-[var(--text-h3)] text-[var(--color-navy)]">
          Application received
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[var(--color-ink)]/75">
          Thank you. Your application has been sent to the Aba Vendors Hub team
          for review. Applications are reviewed individually, so please allow a
          little time before you hear back.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-sm border border-[var(--color-navy)]/15 bg-white p-6 lg:p-9"
    >
      <h2 className="font-display text-[var(--text-h3)] text-[var(--color-navy)]">
        Apply to join the Hub
      </h2>

      {/* Progress */}
      <ol className="mt-7 flex items-center gap-2" aria-label="Progress">
        {STEPS.map((label, i) => {
          const done = i < step;
          const current = i === step;
          return (
            <li key={label} className="flex flex-1 items-center gap-2">
              <span
                aria-current={current ? "step" : undefined}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[0.82rem] font-semibold transition-colors ${
                  current
                    ? "bg-[var(--color-orange)] text-[var(--color-ink)]"
                    : done
                      ? "bg-[var(--color-navy)] text-white"
                      : "border border-[var(--color-navy)]/25 text-[var(--color-navy)]/50"
                }`}
              >
                {i + 1}
              </span>
              <span
                className={`hidden text-[0.82rem] sm:inline ${
                  current
                    ? "font-semibold text-[var(--color-navy)]"
                    : "text-[var(--color-ink)]/55"
                }`}
              >
                {label}
              </span>
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className={`ml-1 h-px flex-1 ${done ? "bg-[var(--color-navy)]" : "bg-[var(--color-navy)]/20"}`}
                />
              )}
            </li>
          );
        })}
      </ol>

      <p
        ref={headingRef}
        tabIndex={-1}
        className="mt-7 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-orange-ink)] outline-none"
      >
        Step {step + 1} of {STEPS.length} — {STEPS[step]}
      </p>

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        onChange={(e) => (honeypot.current = e.target.value)}
        className="absolute left-[-9999px] h-px w-px opacity-0"
      />

      <div className="mt-6 space-y-5">
        {step === 0 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                label="Business name"
                value={v.businessName}
                onChange={set("businessName")}
                error={errors.businessName}
                required
                placeholder="Enter your business name"
              />
              <SelectField
                label="Business category"
                value={v.category}
                onChange={set("category")}
                error={errors.category}
                required
                placeholder="Select a business category"
                options={vendorCategories.map((c) => ({
                  value: c.id,
                  label: c.name,
                }))}
              />
            </div>
            <SelectField
              label="Location"
              value={v.location}
              onChange={set("location")}
              error={errors.location}
              required
              placeholder="Select your location"
              options={vendorLocations.map((l) => ({
                value: l.id,
                label: l.name,
              }))}
            />
            <TextAreaField
              label="Business description"
              value={v.description}
              onChange={set("description")}
              error={errors.description}
              required
              placeholder="Tell us what your business does"
              hint="A short paragraph is plenty."
            />
            <TextAreaField
              label="Products or services"
              value={v.products}
              onChange={set("products")}
              error={errors.products}
              rows={3}
              placeholder="What do you sell or offer?"
            />
          </>
        )}

        {step === 1 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                label="Contact person"
                value={v.contactName}
                onChange={set("contactName")}
                error={errors.contactName}
                required
                placeholder="Enter contact person's name"
              />
              <TextField
                label="Phone"
                type="tel"
                value={v.phone}
                onChange={set("phone")}
                error={errors.phone}
                required
                placeholder="Enter your phone number"
              />
            </div>
            <TextField
              label="Email"
              type="email"
              value={v.email}
              onChange={set("email")}
              error={errors.email}
              required
              placeholder="Enter your email address"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                label="Website"
                type="url"
                value={v.website}
                onChange={set("website")}
                error={errors.website}
                placeholder="https://"
                hint="Optional"
              />
              <TextField
                label="Social media"
                value={v.social}
                onChange={set("social")}
                error={errors.social}
                placeholder="@yourbusiness"
                hint="Optional"
              />
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <dl className="divide-y divide-[var(--color-navy)]/12 rounded-sm border border-[var(--color-navy)]/15">
              {[
                ["Business name", v.businessName],
                [
                  "Category",
                  vendorCategories.find((c) => c.id === v.category)?.name ?? "",
                ],
                [
                  "Location",
                  vendorLocations.find((l) => l.id === v.location)?.name ?? "",
                ],
                ["Description", v.description],
                ["Products or services", v.products],
                ["Contact person", v.contactName],
                ["Email", v.email],
                ["Phone", v.phone],
                ["Website", v.website],
                ["Social media", v.social],
              ]
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <div key={label} className="grid gap-1 p-4 sm:grid-cols-[11rem_1fr]">
                    <dt className="text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-[var(--color-ink)]/55">
                      {label}
                    </dt>
                    <dd className="text-[0.93rem] text-[var(--color-ink)]">
                      {value}
                    </dd>
                  </div>
                ))}
            </dl>

            <CheckboxField
              checked={v.consent}
              onChange={set("consent")}
              error={errors.consent}
              label="I confirm the information above is accurate, and I agree that Aba Vendors Hub may contact me about this application and store these details for the purpose of reviewing it."
            />
          </>
        )}
      </div>

      {/* Submission state */}
      {state.status === "unconfigured" && (
        <div
          role="alert"
          className="mt-6 rounded-sm border border-[var(--color-orange)]/50 bg-[var(--color-orange)]/10 p-4 text-[0.88rem] text-[var(--color-ink)]"
        >
          <strong className="font-semibold">
            Online applications are not switched on yet.
          </strong>{" "}
          Nothing you typed has been sent. Please apply by phone
          {contactPhone ? (
            <>
              {" "}
              on{" "}
              <a
                href={`tel:${contactPhone.replace(/\s+/g, "")}`}
                className="font-semibold underline"
              >
                {contactPhone}
              </a>
            </>
          ) : null}{" "}
          while we finish setting this up.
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

      {/* Navigation */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        {step > 0 && (
          <button
            type="button"
            onClick={back}
            className="min-h-[48px] rounded-full border border-[var(--color-navy)]/25 px-6 text-[0.9rem] font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-navy)]"
          >
            Back
          </button>
        )}
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={next}
            className="min-h-[48px] flex-1 rounded-full bg-[var(--color-orange)] px-7 text-[0.95rem] font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-gold)] sm:flex-none"
          >
            Continue
          </button>
        ) : (
          <button
            type="submit"
            disabled={state.status === "submitting"}
            className="min-h-[48px] flex-1 rounded-full bg-[var(--color-orange)] px-7 text-[0.95rem] font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-gold)] disabled:opacity-60 sm:flex-none"
          >
            {state.status === "submitting"
              ? "Sending…"
              : "Submit application"}
          </button>
        )}
      </div>
    </form>
  );
}
