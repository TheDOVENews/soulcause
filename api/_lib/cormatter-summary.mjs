// Sends a summary of a saved form to the CORfocus dashboard (OUTWARD on CORmatter).
// Rule: summaries only. No name, email, phone, church name, message or prayer text ever leaves the SoulCause database.
// Does nothing when CORMATTER_API_KEY is not set, and never fails or slows the form: errors are swallowed, 2.5 s cap.
import { cormatter } from "./cormatter.mjs";

const ALLOWED = new Set(["source", "page", "role", "continent", "country", "state", "attendance", "wants_updates", "has_prayer_request", "has_message", "heard_from_given"]);

/** Builds the record. Exported so the test can prove nothing personal is in it. */
export function summary(kind, facts = {}) {
  const fields = { source: kind === "church-application" ? "church-application" : "welcome-form" };
  for (const [k, v] of Object.entries(facts)) {
    if (!ALLOWED.has(k) || v === null || v === undefined || v === "") continue;
    if (k === "state" && !/^[A-Za-z .'-]{2,30}$/.test(String(v).trim())) continue; // a typed field: keep it only when it looks like a place
    fields[k] = typeof v === "boolean" ? v : String(v).trim().slice(0, 60);
  }
  const label = kind === "church-application" ? "Church application" : "Welcome form";
  const bits = [fields.role || fields.attendance, fields.state, fields.country].filter(Boolean);
  return { name: [label, ...bits].join(" · "), fields };
}

export async function sendSummary(kind, facts, env = process.env, f = fetch) {
  if (!env.CORMATTER_API_KEY) return { sent: false, reason: "not_configured" };
  try {
    const capped = (url, init = {}) => f(url, { ...init, signal: AbortSignal.timeout(2500) });
    const r = await cormatter(env, capped).record("lead-generation", "lead-capture", summary(kind, facts));
    return { sent: r.ok, status: r.status };
  } catch { return { sent: false, reason: "error" }; }
}
