/*
 * OUTWARD lock (Vercel Routing Middleware).
 * /outward is behind a password before anything loads. Only a SHA-256 fingerprint of the
 * password lives in the Vercel setting OUTWARD_PASS_SHA256, never in this repository.
 * Behind the lock, every person still signs in with their own email (Supabase Auth),
 * and the database decides what each role may see.
 */
export const config = { matcher: ['/outward', '/outward/:path*', '/climb', '/climb/:path*'] };

const COOKIE = 'ow_pass';
const STORAGE_KEY = 'sb-orhmsmxnfokupmtctueu-auth-token';
async function ownerSession(password) {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_PUBLISHABLE_KEY, email = process.env.OUTWARD_ACCESS_EMAIL;
  if (!url || !key || !email) return null;
  try {
    const r = await fetch(`${url}/auth/v1/token?grant_type=password`, { method: 'POST', headers: { apikey: key, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    if (!r.ok) return null;
    const s = await r.json();
    if (!s.access_token) return null;
    if (!s.expires_at) s.expires_at = Math.floor(Date.now() / 1000) + (s.expires_in || 3600);
    return s;
  } catch { return null; }
}
const enc = new TextEncoder();
async function sha256(text) {
  const b = await crypto.subtle.digest('SHA-256', enc.encode(text));
  return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
}
function cookie(req, name) {
  const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? m[1] : '';
}
const page = (bad, next) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>OUTWARD</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0B0B0C;color:#fff;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
main{width:min(380px,90vw);display:flex;flex-direction:column;gap:18px}h1{margin:0;font-size:44px;letter-spacing:.08em}.m{margin:-14px 0 0;font-size:44px;letter-spacing:.08em;font-weight:700;transform:scaleY(-1);opacity:.18;line-height:1}
p{margin:0;color:#CFCFCF;line-height:1.5}label{display:flex;flex-direction:column;gap:6px;font-weight:600;font-size:14px}input{min-height:50px;border-radius:10px;border:2px solid #fff;background:#fff;color:#0B0B0C;font-size:17px;padding:0 14px}
button{min-height:52px;border-radius:10px;border:2px solid #F5C518;background:#F5C518;color:#0B0B0C;font-weight:700;font-size:16px}.bad{color:#FFB4A9;font-weight:600}</style></head>
<body><main><div><h1>OUTWARD</h1><div class="m" aria-hidden="true">OUTWARD</div></div><p>SoulCause back office. Enter the access key.</p>
${bad ? '<p class="bad" role="alert">That password is not right. Please try again.</p>' : ''}
<form method="post" action="/outward/unlock"><input type="hidden" name="next" value="${next || '/outward/'}"><label>Access key<input type="password" name="password" autocomplete="current-password" required autofocus></label><button type="submit">Unlock</button></form></main></body></html>`;

// Link previews (iMessage, WhatsApp, Facebook, LinkedIn, X, Slack...) get a small share card,
// never the content behind the lock.
const BOTS = /facebookexternalhit|Facebot|Twitterbot|Slackbot|WhatsApp|LinkedInBot|Discordbot|TelegramBot|Applebot|SkypeUriPreview|Pinterest|redditbot|Embedly/i;
function shareCard(path) {
  const demo = path.startsWith('/outward/demo');
  const isOw = path.startsWith('/outward/demo/outward') || !demo;
  const title = demo ? (isOw ? 'OUTWARD · Cinematic demo' : 'The Two Trees · SoulCause cinematic demo') : 'OUTWARD · SoulCause back office';
  const desc = demo ? (isOw ? 'Compliance, Operations and Reporting for SoulCause, with sOWL built in.' : 'From withered branches to the tree of life. The story behind SoulCause.') : 'Private back office for SoulCause staff.';
  const img = 'https://soulcause.com/assets/img/og-soulcause-v2.png';
  return `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><meta name="robots" content="noindex">
<meta property="og:type" content="website"><meta property="og:site_name" content="SoulCause"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:url" content="https://soulcause.com${path}"><meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${img}"></head><body></body></html>`;
}

export default async function middleware(req) {
  const url = new URL(req.url);
  if (url.pathname === '/climb' || url.pathname.startsWith('/climb/')) return climbLock(req, url);
  if (req.method === 'GET' && BOTS.test(req.headers.get('user-agent') || '')) {
    return new Response(shareCard(url.pathname), { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'X-Robots-Tag': 'noindex' } });
  }
  const want = (process.env.OUTWARD_PASS_SHA256 || '').toLowerCase();
  if (!want) return new Response('OUTWARD is not set up yet.', { status: 503, headers: { 'Cache-Control': 'no-store' } });
  const token = await sha256(want + ':outward-v1');

  if (url.pathname === '/outward/unlock' && req.method === 'POST') {
    const form = await req.formData().catch(() => null);
    const pass = form ? String(form.get('password') || '') : '';
    const nx = form ? String(form.get('next') || '') : '';
    const next = /^\/outward(\/[A-Za-z0-9/_-]*)?$/.test(nx) && nx !== '/outward/unlock' ? nx : '/outward/';
    if (pass && (await sha256(pass)) === want) {
      const setCookie = `${COOKIE}=${token}; Path=/; Max-Age=1209600; HttpOnly; Secure; SameSite=Lax`;
      // The access key alone signs in the owner account (email kept in the Vercel setting
      // OUTWARD_ACCESS_EMAIL). Supabase checks the key as that account's password, so the
      // database rules still apply. If it doesn't match, the normal sign-in screen shows.
      const session = await ownerSession(pass);
      if (session) {
        const js = JSON.stringify(session).replace(/</g, '\\u003c');
        const html = `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>OUTWARD</title><body style="background:#0B0B0C"><script>try{localStorage.setItem(${JSON.stringify(STORAGE_KEY)},${JSON.stringify(js)})}catch(e){}location.replace(${JSON.stringify(next)})</script></body>`;
        return new Response(html, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Set-Cookie': setCookie, 'Cache-Control': 'no-store' } });
      }
      return new Response(null, { status: 303, headers: { Location: next, 'Set-Cookie': setCookie, 'Cache-Control': 'no-store' } });
    }
    return new Response(page(true, next), { status: 401, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
  }
  if (cookie(req, COOKIE) === token) return; // unlocked: serve the app
  return new Response(page(false, url.pathname), { status: 401, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}

/* ---- The Rescue Climb lock: a copy of climb-lock.js, kept in this one file because the standby host (CORfocus partner sites)
   takes middleware.js alone. Change climb-lock.js, then run: node test/sync-lock.mjs. A test fails if the two differ. ---- */
/*climb-lock:start*/
const climbLock = (() => {
/*
 * The Rescue Climb lock. Everything under /climb (pages, PDFs, music) needs the access key until it is approved.
 * Only a SHA-256 fingerprint of the key, in lower case with no spaces, lives in the Vercel setting CLIMB_KEY_SHA256.
 * The instructor pages (script, leader guide, the people's stories) need a second key: CLIMB_TEACH_SHA256. That key opens everything.
 * To open it to everyone: remove the two /climb lines from the matcher in middleware.js.
 */
const COOKIE = 'climb_pass', OPEN = new Set(['/climb/img/og.jpg', '/climb/img/gate.jpg', '/climb/img/icon.png', '/climb/img/touch.png', '/climb/img/wheat.png']);
const BOTS = /facebookexternalhit|Facebot|Twitterbot|Slackbot|WhatsApp|LinkedInBot|Discordbot|TelegramBot|SkypeUriPreview|Pinterest|redditbot|Embedly/i;
const sha256 = async (t) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))).map((x) => x.toString(16).padStart(2, '0')).join('');
const HEAD = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
const meta = (t, d) => `<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><title>${t}</title><meta property="og:type" content="website"><meta property="og:site_name" content="OutwardNow"><meta property="og:title" content="${t}"><meta property="og:description" content="${d}"><meta property="og:image" content="https://soulcause.com/climb/img/og.jpg?v=1"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/climb/img/icon.png" type="image/png"><link rel="apple-touch-icon" href="/climb/img/touch.png">`;
const words = (path) => path.startsWith('/climb/teach') ? ['Teach The Rescue Climb', 'Script, timing and big-screen slides for every stage.'] : ['The Rescue Climb', 'Someone is lost on the mountain. Will you go?'];
const gate = (bad, next) => { const [t, d] = words(next), teach = next === '/climb/teach'; return `<!doctype html><html lang="en"><head>${meta(t, d)}<meta name="theme-color" content="#0B0D16">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;min-height:100svh;background:#0B0D16 url(/climb/img/gate.jpg) 50% 0/auto 92% no-repeat;color:#FFF6E3;font:18px/1.5 Inter,system-ui,sans-serif;display:flex;align-items:flex-end}body::before{content:"";position:fixed;inset:0;background:linear-gradient(transparent 25%,#0B0D16 66%)}
main{position:relative;width:100%;max-width:520px;margin:0 auto;padding:24px 22px calc(40px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:18px}h1{margin:0;font:600 clamp(44px,13vw,68px)/1.02 Fraunces,Georgia,serif;letter-spacing:-.018em}p{margin:0}form{display:flex;flex-direction:column;gap:14px}label{display:flex;flex-direction:column;gap:8px;font-weight:600}
input{min-height:56px;width:100%;border-radius:12px;border:2px solid #E0B864;background:#FFFDF8;color:#2A241C;font:400 18px Inter,system-ui,sans-serif;padding:0 16px}button{min-height:56px;border:0;border-radius:30px;background:#8E0019;color:#FFF6E3;font:700 18px Inter,system-ui,sans-serif;cursor:pointer}:focus-visible{outline:3px solid #FFD98A;outline-offset:3px}.bad{color:#FFC9BC;font-weight:600}@media(min-width:800px){body{align-items:center;background-size:auto 130%;background-position:100% 10%}body::before{background:linear-gradient(90deg,#0B0D16 45%,transparent 75%)}main{margin:0 0 0 max(40px,calc(50vw - 560px))}}</style></head>
<body><main><h1>${t}</h1><p>${teach ? 'The script, the leader guide and everyone’s story are for instructors. Enter your instructor key.' : 'This is a private preview. Enter the access key you were given.'}</p>${bad ? `<p class="bad" role="alert">${bad === 'student' ? 'That key opens the climb, but not the instructor version.' : 'That key didn’t match. Please try again.'}</p>` : ''}<form method="post" action="/climb/unlock"><input type="hidden" name="next" value="${next}"><label>${teach ? 'Instructor key' : 'Access key'}<input type="text" name="key" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" required></label><button type="submit">Open</button></form>${teach ? '<p><a href="/climb" style="color:#FFD98A">Go to the climb instead</a></p>' : ''}</main></body></html>`; };
const TEACH = /^\/climb\/(teach(\.|$|\/)|leader-guide)/i;
// Read the address the way the file server will, so an encoded or doubled-up spelling can't slip past.
const plain = (p) => { for (let i = 0; i < 3; i++) { try { const q = decodeURIComponent(p); if (q === p) break; p = q; } catch { break; } } return p.replace(/\\/g, '/').replace(/\/{2,}/g, '/'); };
const clean = (p) => /^\/climb(\/teach)?$/.test(p) ? p : '/climb';

async function climbLock(req, url) {
  const path = plain(url.pathname).replace(/\/+$/, '').replace(/\.html$/, ''), want = (process.env.CLIMB_KEY_SHA256 || '').toLowerCase();
  if (OPEN.has(path)) return;
  if (req.method === 'GET' && BOTS.test(req.headers.get('user-agent') || '')) { const [t, d] = words(path); return new Response(`<!doctype html><html lang="en"><head>${meta(t, d)}</head><body></body></html>`, { status: 200, headers: HEAD }); }
  if (!want) return new Response('The Rescue Climb isn’t open yet.', { status: 503, headers: { ...HEAD, 'Content-Type': 'text/plain; charset=utf-8' } });
  const token = await sha256(want + ':climb-v1'), boss = (process.env.CLIMB_TEACH_SHA256 || '').toLowerCase(), badge = boss ? await sha256(boss + ':climb-teach-v1') : '', teach = TEACH.test(path);
  if (path === '/climb/unlock') {
    if (req.method !== 'POST') return new Response(null, { status: 303, headers: { Location: '/climb', 'Cache-Control': 'no-store' } });
    const form = await req.formData().catch(() => null), key = String(form?.get('key') || '').slice(0, 100).replace(/\s+/g, '').toLowerCase(), next = clean(String(form?.get('next') || ''));
    const got = key ? await sha256(key) : '', isBoss = Boolean(boss) && got === boss, set = (n, v) => `${n}=${v}; Path=/climb; Max-Age=7776000; HttpOnly; Secure; SameSite=Lax`;
    if (!isBoss && got !== want) return new Response(gate(true, next), { status: 401, headers: HEAD });
    if (!isBoss && next === '/climb/teach') return new Response(gate('student', next), { status: 401, headers: { ...HEAD, 'Set-Cookie': set(COOKIE, token) } });
    const h = new Headers({ Location: next, 'Cache-Control': 'no-store' }); h.append('Set-Cookie', set(COOKIE, token)); if (isBoss) h.append('Set-Cookie', set('climb_teach', badge));
    return new Response(null, { status: 303, headers: h });
  }
  const has = (n, v) => { const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + n + '=([^;]+)')); return Boolean(v) && Boolean(m) && m[1] === v; };
  if (has('climb_teach', badge) || (!teach && has(COOKIE, token))) return;
  return new Response(gate(false, teach ? '/climb/teach' : clean(path)), { status: 401, headers: HEAD });
}
return climbLock;
})();
/*climb-lock:end*/
