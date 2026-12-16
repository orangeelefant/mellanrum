import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';

const sent = [];
const env = {
  SITE_URL: 'https://mellanrumpsykoterapi.se',
  ALLOWED_HOSTS: 'mellanrumpsykoterapi.se',
  FROM_ADDRESS: 'formular@mellanrumpsykoterapi.se',
  TURNSTILE_SECRET: 'test',
  EMAIL: { send: async (m) => { sent.push(m); } },
};
const post = () => new Request('https://w.example/', {
  method: 'POST',
  headers: { Origin: 'https://mellanrumpsykoterapi.se' },
  body: new URLSearchParams({ name: 'Anna', email: 'a@example.se', message: 'Hej', 'cf-turnstile-response': 'tok' }),
});

test('ett nätverksfel mot Turnstile ger sidans felbesked, inte ett kraschat anrop', async () => {
  globalThis.fetch = async () => { throw new TypeError('fetch failed'); };
  const res = await worker.fetch(post(), env);
  assert.equal(res.status, 303);
  assert.match(res.headers.get('location'), /\?fel=skicka#kontakt$/);
});

test('ett svar som inte är JSON ger också felbeskedet', async () => {
  globalThis.fetch = async () => new Response('<html>502</html>', { status: 502 });
  const res = await worker.fetch(post(), env);
  assert.match(res.headers.get('location'), /\?fel=skicka#kontakt$/);
});

test('godkänd kontroll skickar och går till /tack/', async () => {
  globalThis.fetch = async () => Response.json({ success: true });
  const res = await worker.fetch(post(), env);
  assert.match(res.headers.get('location'), /\/tack\/$/);
});

test('mejlet byggs med mejlkitet: ämne, html, text, reply-to och inga kopior', async () => {
  sent.length = 0;
  globalThis.fetch = async () => Response.json({ success: true });
  await worker.fetch(post(), env);
  const [m] = sent;
  assert.match(m.subject, /^Ny förfrågan: Anna/);
  assert.match(m.html, /Hej/);
  assert.match(m.text, /Hej/);
  assert.deepEqual(m.replyTo, { email: 'a@example.se', name: 'Anna' });
  assert.equal(m.bcc, undefined);
  assert.equal(m.cc, undefined);
  assert.equal(sent.length, 1);
});

test('only Anna gets a mail: no receipt goes to the visitor', async () => {
  sent.length = 0;
  globalThis.fetch = async () => Response.json({ success: true });
  await worker.fetch(post(), env);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, 'anna.b.hoglund@gmail.com');
  assert.ok(!JSON.stringify([sent[0].to, sent[0].cc, sent[0].bcc]).includes('a@example.se'));
});

test('a failed send logs no name, address or message', async () => {
  globalThis.fetch = async () => Response.json({ success: true });
  const logged = [];
  const orig = { log: console.log, error: console.error, warn: console.warn };
  for (const k of Object.keys(orig)) console[k] = (...a) => logged.push(a.map(String).join(' '));
  try {
    const res = await worker.fetch(post(), { ...env, EMAIL: { send: async () => { throw Object.assign(new Error('Hej Anna a@example.se'), { code: 'E_SEND' }); } } });
    assert.match(res.headers.get('location'), /\?fel=skicka#kontakt$/);
  } finally {
    Object.assign(console, orig);
  }
  for (const line of logged) assert.doesNotMatch(line, /Anna|a@example\.se|Hej/);
});
