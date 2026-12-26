import organisationJson from "../../content/organisation.json";

export type FormKind = "membership" | "partnership" | "contact";

interface FormsConfig {
  membership: string | null;
  partnership: string | null;
  contact: string | null;
  provider: string;
}

const forms = organisationJson.forms as unknown as FormsConfig;

export function endpointFor(kind: FormKind): string | null {
  return forms[kind] ?? null;
}

export const contactPhone: string | null =
  (organisationJson.contact as { phone: string | null }).phone ?? null;

export type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "ok" }
  | { status: "error"; message: string }
  | { status: "unconfigured" };

/**
 * Posts a form to its configured handler.
 *
 * Returns "unconfigured" rather than pretending to succeed when no endpoint
 * has been set, so nobody's application is quietly thrown away.
 */
export async function submitForm(
  kind: FormKind,
  data: Record<string, unknown>,
): Promise<SubmitState> {
  const endpoint = endpointFor(kind);
  if (!endpoint) return { status: "unconfigured" };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      return {
        status: "error",
        message:
          "We could not send that just now. Please try again, or call us.",
      };
    }
    return { status: "ok" };
  } catch {
    return {
      status: "error",
      message:
        "We could not reach the server. Check your connection and try again.",
    };
  }
}

/** Shared validators. Kept deliberately forgiving of Nigerian number formats. */
export const validate = {
  required: (v: string) => (v.trim() ? null : "This field is required."),
  email: (v: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
      ? null
      : "Enter a valid email address.",
  phone: (v: string) =>
    /^[+()\d\s-]{7,20}$/.test(v.trim())
      ? null
      : "Enter a valid telephone number.",
  minWords: (n: number) => (v: string) =>
    v.trim().split(/\s+/).filter(Boolean).length >= n
      ? null
      : `Please write at least ${n} words.`,
};
