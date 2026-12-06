// CORmatter starter: the one file that talks to the CORfocus API.
// It runs on your server only. The key is read from the CORMATTER_API_KEY setting and never reaches a browser.
// Works on Node 20+, Vercel, Netlify and Cloudflare Workers (it only needs fetch).

export const DEFAULT_API = "https://app.cormatter.io";
const clip = (v, n) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n) : "");

/** A small client. `env` is where settings live: process.env on Node, Vercel and Netlify; the env argument on Cloudflare. */
export function cormatter(env = globalThis.process?.env ?? {}, f = fetch) {
  const key = env.CORMATTER_API_KEY || "", base = (env.CORMATTER_API_URL || DEFAULT_API).replace(/\/+$/, "");
  async function call(method, path, body, headers = {}) {
    if (!key) return { ok: false, status: 503, data: { error: "CORMATTER_API_KEY is not set on this site yet." } };
    let r;
    try {
      r = await f(base + "/v1/" + String(path).replace(/^\/+/, ""), {
        method, signal: AbortSignal.timeout(8000),
        headers: { authorization: "Bearer " + key, accept: "application/json", ...(body === undefined ? {} : { "content-type": "application/json" }), ...headers },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch { return { ok: false, status: 504, data: { error: "CORfocus did not answer in time." } }; }
    const data = await r.json().catch(() => ({}));
    return { ok: r.ok, status: r.status, data };
  }
  return {
    configured: !!key,
    get: (path) => call("GET", path),
    post: (path, body, headers) => call("POST", path, body, headers),
    put: (path, body) => call("PUT", path, body),
    patch: (path, body) => call("PATCH", path, body),
    /** Proof the key works. `n` is the test number the Connect a site check passes in. */
    connect: (n = "") => call("GET", "connect" + (/^[0-9a-f]{16,64}$/.test(n) ? "?n=" + n : "")),
    /** Your white-label layer: dashboard name (often an acronym), what it stands for, colors and logo. */
    branding: () => call("GET", "branding"),
    /** Add one record to a CORplug: record("lead-generation", "lead-capture", { name, fields }). */
    record: (family, resource, rec, idempotencyKey) => call("POST", `${family}/${resource}`, rec, idempotencyKey ? { "idempotency-key": String(idempotencyKey).slice(0, 64) } : {}),
  };
}

/**
 * The starter's three server routes, written once and mounted by every platform file in this folder.
 * Returns { status, body, headers }. Nothing here ever returns the key.
 */
export async function handle(route, { method = "GET", query = {}, body = {}, env, fetcher } = {}) {
  const cm = cormatter(env, fetcher);
  const noStore = { "cache-control": "no-store" };

  if (route === "health") { // GET /api/cormatter/health : the Connect a site check calls this
    const r = await cm.connect(clip(query.n, 64));
    if (!r.ok) return { status: r.status === 401 ? 502 : r.status, headers: noStore, body: { ok: false, error: r.status === 401 ? "CORfocus did not accept this site's key." : r.data.error || "Could not reach CORfocus." } };
    return { status: 200, headers: noStore, body: { ok: true, workspace: r.data.workspace, dashboard: r.data.dashboard, plugs: r.data.plugs, at: r.data.at } };
  }

  if (route === "brand") { // GET /api/cormatter/brand : safe to show anyone
    const r = await cm.branding();
    if (!r.ok) return { status: 200, headers: noStore, body: { connected: false } };
    const b = r.data;
    return { status: 200, headers: { "cache-control": "public, max-age=300" }, body: { connected: true, name: b.name, dashboard: b.dashboard || b.name, dashboard_meaning: b.dashboard_meaning, primary: b.primary, navigation: b.navigation, accent: b.accent, logo: b.logo, powered_by: b.powered_by } };
  }

  if (route === "lead") { // POST /api/cormatter/lead : the sample CORplug, Lead generation
    if (method !== "POST") return { status: 405, headers: { allow: "POST", ...noStore }, body: { error: "POST only." } };
    if (clip(body.website, 200)) return { status: 201, headers: noStore, body: { ok: true } }; // honeypot: people never see this field, bots fill it
    const name = clip(body.name, 120), email = clip(body.email, 200).toLowerCase(), message = clip(body.message, 3000);
    if (!name) return { status: 400, headers: noStore, body: { error: "Please enter your name." } };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { status: 400, headers: noStore, body: { error: "Please enter a valid email." } };
    const r = await cm.record("lead-generation", "lead-capture", { name, fields: { email, message, page: clip(body.page, 200), source: "website" } });
    if (r.ok) return { status: 201, headers: noStore, body: { ok: true } };
    const why = r.status === 403 ? "Lead generation is not plugged in to this workspace yet." : r.status === 503 ? r.data.error : "Could not save your message. Please try again.";
    return { status: r.status === 503 ? 503 : 502, headers: noStore, body: { error: why } };
  }

  return { status: 404, headers: noStore, body: { error: "Not found." } };
}

/** For platforms that speak Request and Response (Cloudflare Workers, Netlify, Deno, Bun). */
export async function respond(route, request, env, fetcher) {
  const url = new URL(request.url);
  let body = {};
  if (request.method !== "GET" && request.method !== "HEAD") { const t = (await request.text()).slice(0, 20000); try { body = JSON.parse(t) || {}; } catch { body = {}; } }
  const out = await handle(route, { method: request.method, query: Object.fromEntries(url.searchParams), body, env, fetcher });
  return new Response(JSON.stringify(out.body), { status: out.status, headers: { "content-type": "application/json; charset=utf-8", "x-content-type-options": "nosniff", ...out.headers } });
}

/** For platforms that speak (req, res) like Vercel functions and plain Node. */
export async function nodeHandler(route, req, res) {
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const query = req.query || Object.fromEntries(new URL(req.url, "http://x").searchParams);
  const out = await handle(route, { method: req.method, query, body: body || {}, env: process.env });
  res.statusCode = out.status;
  res.setHeader("content-type", "application/json; charset=utf-8"); res.setHeader("x-content-type-options", "nosniff");
  for (const [k, v] of Object.entries(out.headers)) res.setHeader(k, v);
  res.end(JSON.stringify(out.body));
}
