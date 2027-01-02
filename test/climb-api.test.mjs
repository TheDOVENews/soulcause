import test from 'node:test'; import assert from 'node:assert/strict'; import crypto from 'node:crypto';
const KEY = 'studentkey1', want = crypto.createHash('sha256').update(KEY).digest('hex'); process.env.CLIMB_KEY_SHA256 = want; process.env.BLOB_READ_WRITE_TOKEN = 'test'; process.env.CLIMB_TEACH_SHA256 = crypto.createHash('sha256').update('teachkey2').digest('hex');
const pass = crypto.createHash('sha256').update(want + ':climb-v1').digest('hex');
const { default: handler, store } = await import('../api/climb.js');
const mem = new Map();
store.put = async (p, body) => { mem.set(p, typeof body === 'string' ? body : Buffer.from(body)); return { pathname: p }; };
store.get = async (p) => (mem.has(p) ? { stream: new Response(mem.get(p)).body, blob: { contentType: 'x' } } : null);
store.list = async ({ prefix }) => ({ blobs: [...mem.keys()].filter((k) => k.startsWith(prefix)).map((pathname) => ({ pathname, url: pathname })), hasMore: false });
store.del = async (p) => { for (const k of [].concat(p)) mem.delete(k); };
const call = async (op, body, o = {}) => { const res = { code: 200, h: {}, setHeader(k, v) { this.h[k] = v; }, status(c) { this.code = c; return this; }, json(j) { this.body = j; return this; }, send(b) { this.body = b; return this; }, end(b) { this.body = b; return this; } };
  await handler({ method: o.get ? 'GET' : 'POST', query: { op, ...(o.get ? body : {}) }, body: o.get ? undefined : body, headers: { host: 'soulcause.com', origin: o.origin || 'https://soulcause.com', cookie: o.nopass ? '' : 'climb_pass=' + pass, 'x-forwarded-for': o.ip || '1.1.1.' + Math.floor(Math.random() * 250) } }, res); return res; };
const A = 'aaaaaaaaaaaaaaaaaaaa', B = 'bbbbbbbbbbbbbbbbbbbb', PNG = 'data:image/jpeg;base64,' + Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 4]).toString('base64');
test('no pass, no entry', async () => { assert.equal((await call('list', {}, { nopass: 1 })).code, 401); assert.equal((await call('ask', { q: 'hi' }, { nopass: 1 })).code, 401); });
test('other sites cannot post', async () => { assert.equal((await call('join', { code: 'ABCDEF', dev: A }, { origin: 'https://evil.example' })).code, 403); });
test('a group: make, join, notes, photos wait for the leader', async () => {
  assert.notEqual((await call('make', { name: 'First Church', key: 'wrong', dev: A })).code, 200);
  assert.equal((await call('make', { name: 'First Church', key: 'Student Key1', dev: A })).code, 401, 'students cannot start a group');
  const m = await call('make', { name: 'First Church', key: 'Teach Key2', dev: A }); assert.match(m.h['Set-Cookie'], /^climb_teach=/); assert.equal(m.code, 201, JSON.stringify(m.body)); const { code, leaderKey } = m.body; assert.match(code, /^[A-HJ-NP-Z2-9]{6}$/);
  assert.notEqual((await call('join', { code: 'ZZZZZZ', dev: B })).code, 200);
  const j = await call('join', { code, dev: B }); assert.equal(j.body.name, 'First Church'); assert.equal(j.body.leader, false);
  assert.equal((await call('join', { code, dev: A, lk: leaderKey })).body.leader, true);
  assert.ok((await call('add', { code, dev: B, camp: 0, kind: 'journal', body: 'Keep going.', name: 'Sam' })).code < 300);
  let l = await call('list', { code, dev: A, camp: 0, kind: 'journal' }); assert.equal(l.body.posts.length, 1); assert.equal(l.body.posts[0].body, 'Keep going.'); assert.equal(l.body.posts[0].mine, false);
  const ph = await call('add', { code, dev: B, camp: 0, kind: 'wall', body: 'Us', photo: PNG, name: 'Sam' }); assert.ok(ph.code < 300, JSON.stringify(ph.body)); const id = ph.body.post.id;
  l = await call('list', { code, dev: A, camp: 0, kind: 'wall' }); assert.equal(l.body.posts.length, 0, 'others do not see a waiting photo');
  l = await call('list', { code, dev: B, camp: 0, kind: 'wall' }); assert.equal(l.body.posts.length, 1); assert.equal(l.body.posts[0].status, 'wait');
  assert.notEqual((await call('photo', { code, camp: 0, id, dev: A }, { get: 1 })).code, 200);
  assert.equal((await call('photo', { code, camp: 0, id, dev: B }, { get: 1 })).code, 200);
  assert.equal((await call('mod', { code, dev: B, camp: 0, kind: 'wall', id, set: 'ok' })).code, 401);
  assert.equal((await call('mod', { code, dev: A, lk: leaderKey, camp: 0, kind: 'wall' })).body.posts.length >= 1, true);
  assert.equal((await call('mod', { code, dev: A, lk: leaderKey, camp: 0, kind: 'wall', id, set: 'ok' })).code, 200);
  l = await call('list', { code, dev: A, camp: 0, kind: 'wall' }); assert.equal(l.body.posts.length, 1);
  assert.equal((await call('photo', { code, camp: 0, id, dev: A }, { get: 1 })).code, 200);
  assert.equal((await call('mod', { code, dev: A, lk: leaderKey, camp: 0, kind: 'wall', id, set: 'gone' })).code, 200);
  assert.equal((await call('list', { code, dev: B, camp: 0, kind: 'wall' })).body.posts.length, 0);
  assert.notEqual((await call('add', { code, dev: B, camp: 0, kind: 'wall', photo: 'data:text/html;base64,PGI+' })).code, 200);
  assert.deepEqual((await call('where', { code, dev: B })).body, {});
  assert.equal((await call('lead', { code, dev: B, camp: 2, stop: 3 })).code, 401);
  assert.equal((await call('lead', { code, dev: A, lk: leaderKey, camp: 2, stop: 3, open: true })).code, 200);
  const w = (await call('where', { code, dev: B })).body; assert.equal(w.camp, 2); assert.equal(w.stop, 3); assert.equal(w.open, true);
  let t = await call('tally', { code, dev: A, camp: 0, opt: 1 }); assert.equal(t.body.counts[1], 1); t = await call('tally', { code, dev: B, camp: 0, opt: 1 }); assert.equal(t.body.counts[1], 2);
  t = await call('tally', { code, dev: B, camp: 0, opt: 0 }); assert.equal(t.body.counts[1], 1); assert.equal(t.body.counts[0], 1); assert.equal(t.body.mine, 0);
});

test('the people: hidden until a real try, held to their own pace, and never given away', async () => {
  const { PEOPLE, open, character } = await import('../api/_climb-people.js'); const { default: H } = await import('../api/climb.js');
  assert.equal(PEOPLE.length, 26); for (let c = 0; c < 6; c++) assert.ok(PEOPLE.filter((p) => p.camp === c).length >= 4);
  for (const p of PEOPLE) { assert.deepEqual(Object.keys(open(p)), ['id', 'camp', 'look', 'name']); assert.ok(!/gay|muslim|catholic|atheist|jewish|cancer|latter|deaf|sign/i.test(p.look), p.id); assert.ok(p.age >= 18, p.id); assert.ok(character(p).includes(p.hidden)); }
  const keep = globalThis.fetch, key = process.env.AI_GATEWAY_API_KEY; process.env.AI_GATEWAY_API_KEY = 'x'; let sent = null, reply = {}, badge = ''; globalThis.fetch = async (u, o) => { sent = JSON.parse(o.body); return { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: JSON.stringify(reply) } }] }) }; };
  const call = async (op, body) => { const r = { code: 0, h: {}, setHeader(k, v) { this.h[k] = v; }, status(c) { this.code = c; return this; }, json(j) { this.j = j; return this; }, end() { return this; } }; const want = (process.env.CLIMB_KEY_SHA256 || '').toLowerCase(); await H({ method: 'POST', query: { op }, headers: { host: 'x.test', origin: 'https://x.test', cookie: want ? 'climb_pass=' + (await import('node:crypto')).createHash('sha256').update(want + ':climb-v1').digest('hex') + badge : '' }, body }, r); return r; };
  reply = { say: 'Hey.', cue: 'Marcus looks at the fire.', mood: 'guarded', open: 99, named: false, leave: true, care: false };
  let r = await call('meet', { id: 'marcus', q: 'Hi', history: [], dev: 'abcdefabcdefabcdef12' }); assert.equal(r.code, 200); assert.ok(r.j.open <= 27, 'trust is earned a little at a time'); assert.equal(r.j.leave, false, 'nobody leaves over one clumsy line'); assert.ok(sent.messages[0].content.includes('Keisha'));
  assert.ok(!JSON.stringify(r.j).includes('pantry'));
  const h = [{ role: 'user', content: 'a' }, { role: 'assistant', content: 'b' }]; r = await call('heart', { id: 'marcus', history: h }); assert.equal(r.code, 409);
  reply = { landed: 'x', missed: 'y', better: 'z', next: 'w' }; r = await call('heart', { id: 'marcus', history: [...h, ...h, ...h] }); assert.equal(r.code, 200); assert.equal(r.j.person.name, 'Marcus'); assert.ok(!('teach' in r.j.person)); assert.equal(r.j.word.better, 'z');
  r = await call('roster', {}); assert.equal(r.code, 403); assert.ok(!r.j.people, 'students never get the stories');
  const { createHash } = await import('node:crypto'); badge = '; climb_teach=' + createHash('sha256').update(process.env.CLIMB_TEACH_SHA256 + ':climb-teach-v1').digest('hex'); r = await call('roster', {}); assert.equal(r.j.people.length, 26); assert.ok(r.j.people[0].teach); r = await call('meet', { id: 'nobody', q: 'Hi' }); assert.equal(r.code, 400);
  // Deaf people can't hear, whatever the model says, and the one who signs is there to be found.
  const { signer } = await import('../api/_climb-people.js'); for (const p of PEOPLE.filter((x) => x.deaf)) { assert.ok(signer(p), p.id); assert.ok(!/deaf|sign/i.test(open(signer(p)).look)); }
  reply = { say: 'I heard every word', cue: 'He touches his ear and shakes his head.', mood: 'neutral', open: 90 }; r = await call('meet', { id: 'micah', q: 'Hello there', how: 'voice' }); assert.equal(r.j.say, ''); assert.equal(r.j.deaf, true); assert.ok(r.j.open <= 26, 'speech earns nothing'); assert.ok(sent.messages[0].content.includes('YOU ARE DEAF')); assert.ok(sent.messages.at(-1).content.startsWith('(out loud'));
  reply = { say: 'Finally. Hi.', cue: 'He grins.', mood: 'warm', open: 90 }; r = await call('meet', { id: 'micah', q: 'Hello', how: 'sign', via: 'cole' }); assert.equal(r.j.say, 'Finally. Hi.'); assert.ok(sent.messages[0].content.includes('through Cole')); r = await call('meet', { id: 'micah', q: 'Hello', how: 'sign', via: 'tyler' }); assert.ok(!sent.messages[0].content.includes('through Tyler'));
  r = await call('meet', { id: 'cole', q: 'Do you know sign language?' }); assert.equal(r.j.help, true); r = await call('meet', { id: 'cole', q: 'Nice fire' }); assert.ok(!r.j.help); r = await call('meet', { id: 'tyler', q: 'Do you know sign language?' }); assert.ok(!r.j.help); assert.ok(sent.messages[0].content.includes('brown hoodie'));
  // the microphone
  globalThis.fetch = async (u, o) => { sent = { u, b: JSON.parse(o.body) }; return { ok: true, status: 200, json: async () => ({ text: ' Mind if I sit? ' }) }; }; r = await call('hear', { audio: 'A'.repeat(800), type: 'audio/mp4;codecs=mp4a' }); assert.equal(r.code, 200); assert.equal(r.j.text, 'Mind if I sit?'); assert.ok(sent.u.endsWith('/transcription-model')); assert.equal(sent.b.mediaType, 'audio/mp4');
  r = await call('hear', { audio: 'A'.repeat(800), type: 'text/html' }); assert.equal(r.code, 400);
  // ON Founders: everyone with the access key is in it, and only instructors lead it
  badge = ''; r = await call('join', { code: 'FNDERS', dev: 'abcdefabcdefabcdef12' }); assert.equal(r.code, 200); assert.equal(r.j.name, 'ON Founders'); assert.equal(r.j.leader, false); assert.ok(!r.j.lk);
  r = await call('lead', { code: 'FNDERS', dev: 'abcdefabcdefabcdef12', lk: 'AAAAAAAAAA', camp: 1, stop: 0 }); assert.equal(r.code, 401);
  badge = '; climb_teach=' + createHash('sha256').update(process.env.CLIMB_TEACH_SHA256 + ':climb-teach-v1').digest('hex'); r = await call('join', { code: 'FNDERS', dev: 'abcdefabcdefabcdef12' }); assert.equal(r.j.leader, true); assert.match(r.j.lk, /^[0-9A-F]{10}$/);
  const lk = r.j.lk; badge = ''; r = await call('lead', { code: 'FNDERS', dev: 'abcdefabcdefabcdef12', lk, camp: 2, stop: 1 }); assert.equal(r.code, 200, JSON.stringify(r.j)); r = await call('join', { code: 'FNDERS', dev: 'abcdefabcdefabcdef12', lk }); assert.equal(r.j.leader, true);
  globalThis.fetch = keep; if (key === undefined) delete process.env.AI_GATEWAY_API_KEY; else process.env.AI_GATEWAY_API_KEY = key;
});
