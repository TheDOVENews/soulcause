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

export async function climbLock(req, url) {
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
