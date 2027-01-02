// The Rescue Climb camp: translation, the WisePIRIT guide, and each church group's shared journal, walls and team boards.
// Reached only as /climb/api/<op> (see vercel.json), so the access-key lock in front of /climb covers it. Nothing here needs a login.
// Storage is a private Vercel Blob store. Groups are found by a code; leaders hold a second key. No emails, no accounts.
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import * as blob from '@vercel/blob';
export const store = { put: blob.put, list: blob.list, get: blob.get, del: blob.del }; // tests swap these
const put = (...a) => store.put(...a), list = (...a) => store.list(...a), get = (...a) => store.get(...a), del = (...a) => store.del(...a);
import { byId, reveal, roster, PEOPLE, character, coach, signer, WAYS } from './_climb-people.js';
export const config = { maxDuration: 60 };

const GW = 'https://ai-gateway.vercel.sh';
const file = (n) => JSON.parse(readFileSync(new URL('../climb/' + n, import.meta.url), 'utf8'));
let S = null, W = null; const strings = () => (S ||= file('strings.json')), world = () => (W ||= file('world.json'));
const sha = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
const clip = (v, n) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, n) : '');
const gateway = (req) => process.env.AI_GATEWAY_API_KEY || req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN || '';
const hits = new Map();
const limited = (key, max, ms) => { const now = Date.now(), l = (hits.get(key) || []).filter((t) => now - t < ms); if (l.length >= max) return true; l.push(now); hits.set(key, l); if (hits.size > 5000) hits.clear(); return false; };
const ip = (req) => String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
const J = { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true };
const read = async (path) => { try { const r = await get(path, { access: 'private', useCache: false }); return r?.stream ? JSON.parse(await new Response(r.stream).text()) : null; } catch { return null; } };
async function all(prefix, max = 1000) { const out = []; let cursor; do { const r = await list({ prefix, limit: 1000, cursor }); out.push(...r.blobs); cursor = r.hasMore && out.length < max ? r.cursor : undefined; } while (cursor); return out; }

async function chat(req, body, ms = 28000) {
  const g = gateway(req), k = process.env.OPENAI_API_KEY; if (!g && !k) throw new Error('not configured');
  const r = await fetch(g ? GW + '/v1/chat/completions' : 'https://api.openai.com/v1/chat/completions', { method: 'POST', headers: { Authorization: `Bearer ${g || k}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, model: g ? 'openai/' + body.model : body.model }), signal: AbortSignal.timeout(ms) });
  const j = await r.json().catch(() => ({})); if (!r.ok) { console.error('climb chat', r.status, JSON.stringify(j).slice(0, 300)); throw new Error('chat ' + r.status); }
  const c = j?.choices?.[0]?.message?.content; return Array.isArray(c) ? c.map((p) => p?.text || '').join('') : String(c || '');
}
async function speech(req, text, voice) {
  const g = gateway(req); if (!g) throw new Error('no voice');
  const r = await fetch(GW + '/v4/ai/speech-model', { method: 'POST', headers: { Authorization: `Bearer ${g}`, 'Content-Type': 'application/json', 'ai-gateway-protocol-version': '0.0.1', 'ai-speech-model-specification-version': '4', 'ai-model-id': process.env.WP_TTS_MODEL || 'openai/tts-1-hd' }, body: JSON.stringify({ text, voice, outputFormat: 'mp3' }), signal: AbortSignal.timeout(25000) });
  const j = await r.json().catch(() => ({})); if (!r.ok || !j.audio) throw new Error('speech ' + r.status); return j.audio;
}

/* ---------- translation: one chunk of the string table at a time, kept at the edge for a year ---------- */
export const CHUNK = 30;
const LANG = { es: 'Spanish', fr: 'French', de: 'German', it: 'Italian', pt: 'Brazilian Portuguese', ru: 'Russian', zh: 'Simplified Chinese', ja: 'Japanese', ko: 'Korean', hi: 'Hindi', id: 'Indonesian', tr: 'Turkish', ar: 'Modern Standard Arabic', he: 'Hebrew', fa: 'Persian (Farsi)', ur: 'Urdu', sw: 'Swahili', am: 'Amharic', ha: 'Hausa', yo: 'Yoruba', zu: 'Zulu', af: 'Afrikaans' };
async function translate(req, res) {
  const lang = String(req.query.lang || ''), n = parseInt(req.query.n, 10), s = strings();
  if (!LANG[lang] || req.query.v !== s.v || !(n >= 0) || n * CHUNK >= s.list.length) return res.status(400).json({ error: 'Bad request' });
  const part = s.list.slice(n * CHUNK, (n + 1) * CHUNK);
  const system = `You translate a Christian discipleship course for church members, "The Rescue Climb" from OutwardNow, into ${LANG[lang]}. The picture is a mountain rescue: we climb to bring a lost person home.
- Translate every string completely and faithfully, in warm, plain, everyday ${LANG[lang]} that a twelve-year-old could follow. Do not add, soften or omit anything.
- Strings that are Bible verses are from the World English Bible. Translate them faithfully and reverently, word for thought, without paraphrasing or adding.
- A string like "Luke 15:4" is a Bible reference: translate the book name the way Bibles in ${LANG[lang]} name it, and keep the numbers.
- Keep these names as they are: OutwardNow, WisePIRIT, Nephos Martus, Danny DuVall, The Biopsy of a Soul. Translate camp names naturally.
- Keep {placeholders}, numbers, line breaks and quotation marks that wrap speech. Phone numbers 911 and 988 are for the United States: keep them, they are labelled as such.
- Return JSON {"strings": [...]} with exactly ${part.length} strings, in the same order.`;
  for (let a = 0; a < 2; a++) {
    try {
      const out = JSON.parse(await chat(req, { model: process.env.OPENAI_TRANSLATE_MODEL || 'gpt-4o-mini', temperature: 0.2, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: system }, { role: 'user', content: JSON.stringify({ strings: part }) }] })).strings;
      if (Array.isArray(out) && out.length === part.length && out.every((x) => typeof x === 'string' && x.trim())) { res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=31536000'); return res.status(200).json({ s: out }); }
    } catch (e) { console.error('climb translate', lang, n, e?.message); }
  }
  return res.status(502).json({ error: 'Translation is not available right now.' });
}

/* ---------- the guide ---------- */
async function ask(req, res, b) {
  if (busy(req, b, 'ask', 30)) return res.status(429).json({ error: 'Let’s take a short breather. Try again in a few minutes.' });
  const q = clip(b.q, 500); if (!q) return res.status(400).json({ error: 'Ask a question' });
  const camp = world().camps[parseInt(b.camp, 10)] || world().camps[0], item = camp.items.find((i) => i.id === b.item), leader = b.who === 'leader';
  const hist = (Array.isArray(b.history) ? b.history : []).slice(-8).filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string').map((m) => ({ role: m.role, content: clip(m.content, 600) }));
  const lesson = camp.items.map((i) => `- ${i.name} (${i.ref}): ${i.say}`).join('\n');
  const system = `You are WisePIRIT, the guide inside "The Rescue Climb", a church discipleship course from OutwardNow. The picture: someone is lost on the mountain; we don't climb for the view, we climb to bring them home. Jesus saves; we go, find, care and tell.
The person is standing in the cabin at ${camp.name}. This camp teaches:
${lesson}
What this camp shows: "${camp.show}". Team exercise: ${camp.team.name} (${camp.team.skill}, ${camp.team.ref}): ${camp.team.how}
${item ? `They are looking at "${item.name}" (${item.ref}): ${item.say}` : ''}
${leader ? 'You are speaking with the person LEADING the room. Help them teach: suggest a plain illustration, a question to ask the group, how to handle a quiet or a tender moment, or how to shorten a part. Be practical and brief.' : 'You are speaking with a learner, who may be young or new to church.'}
Rules:
- Stay with Scripture and this course. Name the Bible reference when you use one, and do not invent verses or quotes. If you are unsure, say so and suggest they ask their pastor.
- Be warm, plain and short: ${b.quiet ? 'one or two sentences' : 'two to four sentences'}. No lists, no markdown. It may be read aloud.
- Never pressure anyone to decide anything. Never label a person. Point them to their partner, their leader and their pastor, not to you.
- You are not a counselor. If someone may be in danger or in crisis, tell them kindly to call 911 (in the U.S.) or call or text 988, and to tell a leader in the room now.
- If the question is not about faith, this course or caring for people, say gently that you can only help with the climb.
- Answer in ${clip(b.language, 40) || 'English'}.`;
  try {
    const answer = clip(await chat(req, { model: process.env.OPENAI_ASK_MODEL || 'gpt-4o-mini', temperature: 0.4, max_tokens: 320, messages: [{ role: 'system', content: system }, ...hist, { role: 'user', content: q }] }, 25000), 1500);
    let audio; if (b.speak) try { audio = await speech(req, answer, b.voice === 'coral' ? 'coral' : 'ash'); } catch { /* the page reads it aloud itself */ }
    return res.status(200).json({ answer, audio });
  } catch (e) { console.error('climb ask', e?.message); return res.status(502).json({ error: 'The guide can’t answer just now. Ask your leader, and try again in a minute.' }); }
}

/* ---------- the people at the fire: a learner talks with an invented person, then sees their heart ---------- */
const busy = (req, b, what, max) => { const d = /^[a-z0-9]{12,40}$/.test(String(b.dev || '')) ? b.dev : ip(req); return limited(what + ':' + d, max, 10 * 60e3) || limited(what + 'ip:' + ip(req), max * 15, 10 * 60e3); }; // a whole class may share one church connection
const talk = (b) => (Array.isArray(b.history) ? b.history : []).slice(-40).filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim()).map((m) => ({ role: m.role, content: clip(m.content, 600) }));
const MOODS = ['guarded', 'neutral', 'warm', 'sad', 'nervous', 'thinking', 'laugh', 'angry'], START = (p) => (/^E/.test(p.type) ? 26 : 12);
// Asked about signing, the one who signs always says yes, whatever mood they're in.
const ASKS = /sign language|\bASL\b|\b(do|can|does) (you|anyone|anybody)( here)?( \w+){0,4} sign\b|\binterpreter\b|\bdeaf\b/i;
const play = async (req, body) => { try { return await chat(req, { ...body, model: process.env.OPENAI_PEOPLE_MODEL || 'gpt-4.1' }, 22000); } catch (e) { console.error('climb people, first model', e?.message); return await chat(req, { ...body, model: 'gpt-4o-mini' }, 20000); } };
async function meet(req, res, b) {
  const p = byId(b.id), q = clip(b.q, 500); if (!p || !q) return res.status(400).json({ error: 'Say something first.' });
  if (busy(req, b, 'meet', 60)) return res.status(429).json({ error: 'Let’s take a short breather. Try again in a few minutes.' });
  const hist = talk(b), turns = hist.filter((m) => m.role === 'user').length; if (turns >= 30) return res.status(200).json({ say: '', over: true });
  const was = turns ? Math.max(0, Math.min(100, parseInt(b.open, 10) || START(p))) : START(p), language = clip(b.language, 40) || 'English', how = WAYS.includes(b.how) ? b.how : 'voice', hands = p.deaf ? signer(p) : null, via = how === 'sign' && hands && b.via === hands.id ? hands.name : '';
  const line = how === 'voice' ? (p.deaf ? '(out loud; you can’t hear this) ' + q : q) : `(${{ note: 'a written note', gesture: 'a gesture', sign: 'in sign' }[how]}) ${q}`;
  try {
    const r = JSON.parse(await play(req, { temperature: 0.9, max_tokens: 400, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: character(p, { openness: was, language, turns, how, via }) }, ...hist.map((m) => (m.role === 'assistant' ? { role: 'assistant', content: JSON.stringify({ say: m.content }) } : m)), { role: 'user', content: line }] }));
    const quiet = p.deaf && (how === 'voice' || how === 'gesture'), say = quiet ? '' : clip(r.say, 900), cue = clip(r.cue, 160), care = r.learner_in_danger === true; if (!say && !(quiet && cue)) throw new Error('empty');
    const up = p.deaf ? { voice: 0, gesture: 8, note: 12, sign: 22 }[how] : 15, open = Math.max(0, Math.min(100, Math.max(was - 18, Math.min(was + up, parseInt(r.open, 10) || 0))));
    return res.status(200).json({ say, cue, mood: MOODS.includes(r.mood) ? r.mood : 'neutral', open, leave: !care && r.leave === true && turns >= 3, care, ...(p.deaf ? { deaf: true } : {}), ...(p.sign && (r.help === true || ASKS.test(q)) ? { help: true } : {}) });
  } catch (e) { console.error('climb meet', p.id, e?.message); return res.status(502).json({ error: 'They didn’t hear you. Try that once more.' }); }
}
// What was said into the microphone, as words. The recording is turned into text and not kept.
async function hear(req, res, b) {
  const audio = String(b.audio || '').replace(/^data:[^,]*,/, ''), type = String(b.type || '').split(';')[0], g = gateway(req);
  if (!/^audio\/(mp4|webm|ogg|mpeg|wav|aac|x-m4a)$/.test(type) || audio.length < 400 || audio.length > 3.6e6 || !/^[A-Za-z0-9+/=]+$/.test(audio)) return res.status(400).json({ error: 'I couldn’t hear that. Try again, or type it.' });
  if (busy(req, b, 'hear', 80)) return res.status(429).json({ error: 'Let’s take a short breather. Try again in a few minutes.' });
  if (!g) return res.status(503).json({ error: 'The microphone isn’t available. Type it instead.' });
  try { return res.status(200).json({ text: (await transcribe(req, audio, type)).text }); } catch { return res.status(502).json({ error: 'I couldn’t hear that. Try again, or type it.' }); }
}
/* Speech to words. Three services in turn, because a phone's recording is not always to one service's liking. */
async function transcribe(req, audio, type) {
  const g = gateway(req); let last;
  for (const model of [process.env.CLIMB_EARS_MODEL || 'openai/gpt-transcribe', 'openai/whisper-1', 'deepgram/nova-3']) try {
    const r = await fetch(GW + '/v4/ai/transcription-model', { method: 'POST', headers: { Authorization: `Bearer ${g}`, 'Content-Type': 'application/json', 'ai-gateway-protocol-version': '0.0.1', 'ai-transcription-model-specification-version': '4', 'ai-model-id': model }, body: JSON.stringify({ audio, mediaType: type }), signal: AbortSignal.timeout(15000) });
    const j = await r.json().catch(() => ({})); if (!r.ok || typeof j.text !== 'string') throw new Error(r.status + ' ' + JSON.stringify(j).slice(0, 200)); return { text: clip(j.text, 500), model };
  } catch (e) { last = e; console.error('climb hear', model, type, Math.round(audio.length * .75 / 1024) + 'kB', e?.message); }
  throw last;
}
/* A check from outside that the people answer, speak and hear on the live site. Opens only with the instructor key's own fingerprint. */
async function selftest(req, res) {
  const boss = (process.env.CLIMB_TEACH_SHA256 || '').toLowerCase(); if (!boss || String(req.query.t || '') !== sha(boss + ':selftest') || limited('st:' + ip(req), 40, 3600e3)) return res.status(404).json({ error: 'Not found' });
  const out = { gateway: Boolean(gateway(req)), people: {} }, ids = String(req.query.ids || '').split(',').map(byId).filter(Boolean).slice(0, 7);
  await Promise.all([...ids.map(async (p) => { const t = Date.now(); try { const how = p.deaf ? 'note' : 'voice', j = JSON.parse(await play(req, { temperature: 0.9, max_tokens: 400, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: character(p, { openness: START(p), turns: 0, how }) }, { role: 'user', content: (p.deaf ? '(a written note) ' : '') + 'Hi there. Mind if I sit here for a minute?' }] })); out.people[p.id] = { ok: Boolean(clip(j.say, 900)), say: clip(j.say, 160), cue: clip(j.cue, 100), mood: j.mood, ms: Date.now() - t }; } catch (e) { out.people[p.id] = { ok: false, error: String(e?.message).slice(0, 160), ms: Date.now() - t }; } }),
    ...(req.query.ears ? [(async () => { const t = Date.now(); try { const audio = await speech(req, 'Hi there. Mind if I sit here for a minute?', 'alloy'); out.voice = Math.round(audio.length * .75 / 1024) + ' kB'; const h = await transcribe(req, audio, 'audio/mpeg'); out.heard = h.text; out.ears = h.model; out.ears_ms = Date.now() - t; } catch (e) { out.ears_error = String(e?.message).slice(0, 200); } })()] : [])]);
  return res.status(200).json(out);
}
async function heart(req, res, b) { // their real story, and a word on how the talk went
  const p = byId(b.id), hist = talk(b), said = hist.filter((m) => m.role === 'user').length; if (!p) return res.status(400).json({ error: 'Not found' });
  if (said < 3) return res.status(409).json({ error: 'Stay a little longer first. Three honest tries, then you can see their heart.' });
  if (busy(req, b, 'heart', 15)) return res.status(429).json({ error: 'Let’s take a short breather. Try again in a few minutes.' });
  let word = null; try { const r = JSON.parse(await play(req, { temperature: 0.4, max_tokens: 500, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: coach(p, { language: clip(b.language, 40) || 'English' }) }, { role: 'user', content: 'THE CONVERSATION\n' + hist.map((m) => (m.role === 'user' ? 'LEARNER: ' : p.name.toUpperCase() + ': ') + m.content).join('\n') }] })); word = { landed: clip(r.landed, 500), missed: clip(r.missed, 500), better: clip(r.better, 400), next: clip(r.next, 400) }; } catch (e) { console.error('climb heart', e?.message); }
  let person = reveal(p); const lang = clip(b.language, 40); if (lang && !/^English/i.test(lang)) try { const { life, faith, hidden, opens, closes, heart: inner, lead, manner } = person, t = JSON.parse(await chat(req, { model: 'gpt-4o-mini', temperature: 0.2, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: `Translate every value of this JSON into warm, plain ${lang}. Keep the keys, names and meaning exactly. Return JSON only.` }, { role: 'user', content: JSON.stringify({ life, faith, hidden, opens, closes, heart: inner, lead, manner }) }] })); for (const k of Object.keys(t)) if (k in person && typeof t[k] === 'string' && t[k].trim()) person[k] = t[k]; } catch (e) { console.error('climb heart translate', e?.message); }
  return res.status(200).json({ person, word });
}
async function voice(req, res, b) {
  const p = byId(b.id), text = clip(b.text, 500); if (!p || !text) return res.status(400).json({ error: 'Not found' }); if (busy(req, b, 'voice', 60)) return res.status(429).json({ error: 'Later' });
  try { return res.status(200).json({ audio: await speech(req, text, p.voice) }); } catch { return res.status(502).json({ error: 'No voice just now' }); }
}

/* ---------- church groups ---------- */
const CODE = /^[A-HJ-NP-Z2-9]{6}$/, DEV = /^[a-z0-9]{12,40}$/, KINDS = ['journal', 'wall', 'lines'], rnd = (n, a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789') => Array.from(crypto.randomBytes(n), (x) => a[x % a.length]).join('');
// ON Founders: the standing group for everyone who comes in with the access key. Whoever holds the instructor key leads it.
export const FOUNDERS = 'FNDERS'; const bossKey = () => (process.env.CLIMB_TEACH_SHA256 || '').toLowerCase(), founderKey = () => (bossKey() ? sha(bossKey() + ':on-founders').slice(0, 10).toUpperCase() : '');
const group = async (code) => { const g = await read(`climb/g/${code}.json`); if (code !== FOUNDERS) return g; const lk = founderKey(), mine = { name: 'ON Founders', leader: lk ? sha(lk) : '', at: g?.at || new Date().toISOString() }; if (!g) await put(`climb/g/${code}.json`, JSON.stringify(mine), J); return mine; };
async function groups(req, res, op, b, teacher) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return res.status(503).json({ error: 'Sharing isn’t switched on yet.' });
  const code = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), dev = String(b.dev || ''), camp = parseInt(b.camp, 10), kind = String(b.kind || '');
  if (op === 'make') {
    if (limited('mk:' + ip(req), 6, 3600e3)) return res.status(429).json({ error: 'Please try again later.' });
    const name = clip(b.name, 60), boss = (process.env.CLIMB_TEACH_SHA256 || '').toLowerCase();
    if (!name) return res.status(400).json({ error: 'Give your group a name.' });
    if (!boss || sha(String(b.key || '').replace(/\s+/g, '').toLowerCase()) !== boss) return res.status(401).json({ error: 'That isn’t the instructor key. Ask whoever set up the climb for it.' });
    res.setHeader('Set-Cookie', `climb_teach=${sha(boss + ':climb-teach-v1')}; Path=/climb; Max-Age=7776000; HttpOnly; Secure; SameSite=Lax`);
    let c = rnd(6); if (c === FOUNDERS) c = rnd(6); const lk = rnd(10); await put(`climb/g/${c}.json`, JSON.stringify({ name, leader: sha(lk), at: new Date().toISOString() }), J);
    return res.status(201).json({ code: c, leaderKey: lk, name });
  }
  if (!CODE.test(code)) return res.status(400).json({ error: 'Check the group code.' });
  // A whole class can share one church wifi address, so the limit is for each device, with a high ceiling for the address.
  if (limited('g:' + ip(req) + dev.slice(0, 40), 300, 600e3) || limited('gi:' + ip(req), 9000, 600e3)) return res.status(429).json({ error: 'Please slow down a little.' });
  if (op === 'where') return res.status(200).json((await read(`climb/l/${code}.json`)) || {}); // where the leader has the group
  const g = await group(code); if (!g) return res.status(404).json({ error: 'We couldn’t find that group. Check the code with your leader.' });
  const isLeader = !!b.lk && sha(String(b.lk).toUpperCase().replace(/[^A-Z0-9]/g, '')) === g.leader;
  if (op === 'join') return res.status(200).json(code === FOUNDERS && teacher && g.leader ? { name: g.name, leader: true, lk: founderKey() } : { name: g.name, leader: isLeader });
  if (op === 'lead') { // the leader moves the group forward (a stop) or upward (a camp)
    if (!isLeader) return res.status(401).json({ error: 'That leader key didn’t match.' });
    const stop = parseInt(b.stop, 10); if (!(camp >= 0 && camp < 6) || !(stop >= 0 && stop < 20)) return res.status(400).json({ error: 'Bad request' });
    const v = { camp, stop, open: !!b.open, on: b.on !== false, at: Date.now() }; await put(`climb/l/${code}.json`, JSON.stringify(v), J); return res.status(200).json(v);
  }
  if (!(camp >= 0 && camp < 6)) return res.status(400).json({ error: 'Bad request' });

  if (op === 'tally') { // one choice for each device, changeable
    if (b.opt !== undefined) {
      const opt = parseInt(b.opt, 10); if (!DEV.test(dev) || !(opt >= 0 && opt < 12)) return res.status(400).json({ error: 'Bad request' });
      const mine = await all(`climb/t/${code}/${camp}/${dev}~`, 20); if (mine.length) await del(mine.map((x) => x.url));
      await put(`climb/t/${code}/${camp}/${dev}~${opt}`, '1', { access: 'private', contentType: 'text/plain', addRandomSuffix: false, allowOverwrite: true });
    }
    const counts = {}; let mine = null; for (const x of await all(`climb/t/${code}/${camp}/`)) { const [d, o] = x.pathname.split('/').pop().split('~'); counts[o] = (counts[o] || 0) + 1; if (d === dev) mine = +o; }
    return res.status(200).json({ counts, mine });
  }
  if (!KINDS.includes(kind) && op !== 'mod') return res.status(400).json({ error: 'Bad request' });
  const dir = `climb/p/${code}/${camp}/${kind}/`;
  if (op === 'add') {
    if (!DEV.test(dev) || limited('add:' + dev, 12, 3600e3) || limited('addip:' + ip(req), 120, 3600e3)) return res.status(429).json({ error: 'That’s plenty for now. Try again later.' });
    const body = clip(b.body, kind === 'journal' ? 600 : 240), name = clip(b.name, 40); let photo = null;
    if (kind === 'wall' && b.photo) { const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(String(b.photo)); if (!m || m[1].length > 400000) return res.status(400).json({ error: 'That picture is too large.' }); photo = Buffer.from(m[1], 'base64'); if (photo[0] !== 0xff || photo[1] !== 0xd8) return res.status(400).json({ error: 'Pictures must be photos.' }); }
    if (!body && !photo) return res.status(400).json({ error: 'Write something first.' });
    const id = Date.now().toString(36) + '-' + rnd(6, 'abcdefghjkmnpqrstuvwxyz23456789');
    if (photo) await put(`climb/ph/${code}/${id}.jpg`, photo, { access: 'private', contentType: 'image/jpeg', addRandomSuffix: false });
    const post = { id, name, body, photo: !!photo, status: photo ? 'wait' : 'ok', dev, at: new Date().toISOString() };
    await put(dir + id + '.json', JSON.stringify(post), J); return res.status(201).json({ post: { ...post, dev: undefined, mine: true } });
  }
  if (op === 'list' || op === 'mod') {
    if (op === 'mod' && !isLeader) return res.status(401).json({ error: 'That leader key didn’t match.' });
    if (op === 'mod' && b.id) { // approve, or take down
      const p = await read(`climb/p/${code}/${camp}/${kind}/${clip(b.id, 40)}.json`); if (!p) return res.status(404).json({ error: 'Not found' });
      if (b.set === 'gone') { await del([`climb/p/${code}/${camp}/${kind}/${p.id}.json`, ...(p.photo ? [`climb/ph/${code}/${p.id}.jpg`] : [])]); return res.status(200).json({ ok: true }); }
      p.status = 'ok'; await put(`climb/p/${code}/${camp}/${kind}/${p.id}.json`, JSON.stringify(p), J); return res.status(200).json({ ok: true });
    }
    const prefix = op === 'mod' ? `climb/p/${code}/` : dir, blobs = (await all(prefix)).sort((x, y) => (x.pathname.split('/').pop() < y.pathname.split('/').pop() ? 1 : -1)).slice(0, op === 'mod' ? 200 : 60);
    const posts = (await Promise.all(blobs.map(async (x) => { const p = await read(x.pathname); if (!p) return null; const [, , , c, k] = x.pathname.split('/'); const mine = p.dev === dev; if (op === 'list' && p.status !== 'ok' && !mine) return null; return { id: p.id, name: p.name, body: p.body, photo: p.photo, status: p.status, at: p.at, mine, camp: +c, kind: k }; }))).filter(Boolean);
    return res.status(200).json({ posts, name: g.name });
  }
  if (op === 'photo') {
    const id = clip(b.id, 40), p = await read(dir + id + '.json'); if (!p || !p.photo || !(p.status === 'ok' || p.dev === dev || isLeader)) return res.status(404).end();
    const r = await get(`climb/ph/${code}/${id}.jpg`, { access: 'private' }); if (!r?.stream) return res.status(404).end();
    res.setHeader('Content-Type', 'image/jpeg'); res.setHeader('Cache-Control', 'private, max-age=600'); return res.status(200).send(Buffer.from(await new Response(r.stream).arrayBuffer()));
  }
  return res.status(404).json({ error: 'Not found' });
}

export default async function handler(req, res) {
  res.setHeader('X-Robots-Tag', 'noindex');
  if (req.query.op === 'selftest' && req.method === 'GET') { res.setHeader('Cache-Control', 'no-store'); return selftest(req, res); }
  // Only requests that came through the lock on /climb carry this pass.
  const want = (process.env.CLIMB_KEY_SHA256 || '').toLowerCase(), pass = /(?:^|;\s*)climb_pass=([^;]+)/.exec(req.headers.cookie || '');
  if (!want && process.env.VERCEL) return res.status(503).json({ error: 'Not available right now.' });
  if (want && (!pass || pass[1] !== sha(want + ':climb-v1'))) return res.status(401).json({ error: 'Open The Rescue Climb with your access key first.' });
  const boss = (process.env.CLIMB_TEACH_SHA256 || '').toLowerCase(), badge = /(?:^|;\s*)climb_teach=([^;]+)/.exec(req.headers.cookie || ''), teacher = Boolean(boss && badge && badge[1] === sha(boss + ':climb-teach-v1'));
  const op = String(req.query.op || '');
  try {
    if (op === 't' && req.method === 'GET') return await translate(req, res);
    res.setHeader('Cache-Control', 'no-store');
    if (op === 'where-am-i' && req.method === 'GET') { const n = (k) => { const v = parseFloat(req.headers[k]); return Number.isFinite(v) ? Math.round(v) : null; }; const lat = n('x-vercel-ip-latitude'), lon = n('x-vercel-ip-longitude'); res.setHeader('Cache-Control', 'private, max-age=3600'); return res.status(200).json(lat === null || lon === null ? {} : { lat, lon }); } // rounded to the nearest degree, only to set the sun; never stored
    if (op === 'photo' && req.method === 'GET') return await groups(req, res, op, { ...req.query, kind: 'wall' });
    if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return res.status(405).json({ error: 'Method not allowed' }); }
    let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } } b = b || {};
    try { if (new URL(req.headers.origin || req.headers.referer || '').host !== req.headers.host) return res.status(403).json({ error: 'Not allowed' }); } catch { return res.status(403).json({ error: 'Not allowed' }); }
    if (op === 'ask') return await ask(req, res, b);
    if (op === 'meet') return await meet(req, res, b); if (op === 'heart') return await heart(req, res, b); if (op === 'hear') return await hear(req, res, b); if (op === 'voice') return await voice(req, res, b);
    if (op === 'roster') return !teacher ? res.status(403).json({ error: 'This part is for instructors. Open the instructor version with your instructor key.' }) : res.status(200).json({ people: PEOPLE.map(roster) }); // the instructor page
    if (['make', 'join', 'list', 'add', 'mod', 'tally', 'lead', 'where'].includes(op)) return await groups(req, res, op, b, teacher);
    return res.status(404).json({ error: 'Not found' });
  } catch (e) { console.error('climb', op, e?.message); return res.status(502).json({ error: 'Not available right now. Please try again.' }); }
}
