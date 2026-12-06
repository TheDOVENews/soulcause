import test from "node:test";
import assert from "node:assert/strict";
import { summary, sendSummary } from "../api/_lib/cormatter-summary.mjs";
import visitor from "../api/visitor.js";
import churchApply from "../api/church-apply.js";

const PERSONAL = ["Ruth", "ruth@example.org", "Please pray for my son", "Grace Chapel", "Pastor Dan", "555-0100", "We would love to host"];
const res = () => { const r = { code: 0, body: null, headers: {}, setHeader(k, v) { r.headers[k] = v; }, status(c) { r.code = c; return r; }, json(b) { r.body = b; return r; }, end() { return r; } }; return r; };

function withFetch(t, handler) {
  const calls = []; const real = globalThis.fetch;
  globalThis.fetch = async (url, init) => { calls.push({ url: String(url), init }); return handler ? handler(String(url)) : new Response("{}", { status: 201 }); };
  t.after(() => { globalThis.fetch = real; });
  return calls;
}
function env(t, vars) { const old = { ...process.env }; Object.assign(process.env, vars); t.after(() => { for (const k of Object.keys(vars)) { if (k in old) process.env[k] = old[k]; else delete process.env[k]; } }); }

test("summary keeps only non-personal facts", () => {
  const s = summary("welcome-form", { role: "pastor", country: "US", first_name: "Ruth", email: "ruth@example.org", prayer_request: "Please pray", has_prayer_request: true });
  assert.deepEqual(s.fields, { source: "welcome-form", role: "pastor", country: "US", has_prayer_request: true });
  assert.equal(s.name, "Welcome form · pastor · US");
  assert.equal(summary("church-application", { state: "call me at 555-0100" }).fields.state, undefined);
});

test("no key: nothing is sent", async () => {
  let called = 0;
  const out = await sendSummary("welcome-form", { role: "member" }, {}, async () => { called++; });
  assert.equal(out.sent, false); assert.equal(called, 0);
});

test("welcome form: saved to Supabase, summary to CORfocus carries nothing personal", async (t) => {
  env(t, { SUPABASE_URL: "https://db.test", SUPABASE_PUBLISHABLE_KEY: "pk", CORMATTER_API_KEY: "oc_live_test" });
  const calls = withFetch(t);
  const r = res();
  await visitor({ method: "POST", headers: { "x-vercel-ip-country": "US" }, body: { first_name: "Ruth", email: "ruth@example.org", church: "Grace Chapel", role: "pastor", prayer_request: "Please pray for my son", wants_updates: true, continent: "na" } }, r);
  assert.equal(r.code, 201);
  assert.equal(calls.length, 2);
  assert.match(calls[0].url, /db\.test\/rest\/v1\/visitors$/);
  assert.ok(calls[0].init.body.includes("ruth@example.org"));
  assert.equal(calls[1].url, "https://app.cormatter.io/v1/lead-generation/lead-capture");
  assert.equal(calls[1].init.headers.authorization, "Bearer oc_live_test");
  for (const p of PERSONAL) assert.ok(!calls[1].init.body.includes(p), p);
  assert.deepEqual(JSON.parse(calls[1].init.body).fields, { source: "welcome-form", page: "/", role: "pastor", continent: "na", country: "US", wants_updates: true, has_prayer_request: true });
});

test("church application: summary only, and a CORfocus failure never breaks the form", async (t) => {
  env(t, { SUPABASE_URL: "https://db.test", SUPABASE_PUBLISHABLE_KEY: "pk", CORMATTER_API_KEY: "oc_live_test" });
  const calls = withFetch(t, (url) => { if (url.includes("cormatter")) throw new Error("down"); return new Response("{}", { status: 201 }); });
  const r = res();
  await churchApply({ method: "POST", headers: {}, body: { church_name: "Grace Chapel", pastor_name: "Pastor Dan", email: "dan@example.org", phone: "555-0100", state: "Texas", attendance: "100-300", message: "We would love to host" } }, r);
  assert.equal(r.code, 201);
  for (const p of [...PERSONAL, "dan@example.org"]) assert.ok(!calls[1].init.body.includes(p), p);
  assert.equal(JSON.parse(calls[1].init.body).name, "Church application · 100-300 · Texas");
});

test("without the key the forms behave exactly as before", async (t) => {
  env(t, { SUPABASE_URL: "https://db.test", SUPABASE_PUBLISHABLE_KEY: "pk" }); delete process.env.CORMATTER_API_KEY;
  const calls = withFetch(t);
  const r = res();
  await visitor({ method: "POST", headers: {}, body: { first_name: "Ruth" } }, r);
  assert.equal(r.code, 201); assert.equal(calls.length, 1);
});

test("Supabase failure: nothing is sent to CORfocus", async (t) => {
  env(t, { SUPABASE_URL: "https://db.test", SUPABASE_PUBLISHABLE_KEY: "pk", CORMATTER_API_KEY: "oc_live_test" });
  const calls = withFetch(t, () => new Response("{}", { status: 500 }));
  const r = res();
  await visitor({ method: "POST", headers: {}, body: { first_name: "Ruth" } }, r);
  assert.equal(r.code, 502); assert.equal(calls.length, 1);
});
