import test from 'node:test';
import assert from 'node:assert/strict';
import { sendContactMessage } from '../src/lib/contact.js';

const message = { name: 'Test visitor', email: 'visitor@example.com', phone: '+91 12345 67890', message: 'Hello from the portfolio.', _honey: '' };

test('contact delivery uses the owner inbox and the visitor reply address', async () => {
  for (const success of [true, 'true']) {
    let calls = 0;
    await sendContactMessage(message, async (url, options) => {
      calls++;
      assert.equal(url, 'https://formsubmit.co/ajax/abhishekjain09164@gmail.com');
      assert.equal(options.method, 'POST');
      const body = JSON.parse(options.body);
      assert.equal(body._replyto, message.email);
      assert.equal(body._subject, 'Portfolio message — byabhishek.me');
      assert.equal(body._url, 'https://byabhishek.me/');
      for (const key of ['name', 'email', 'phone', 'message', '_honey']) assert.equal(body[key], message[key]);
      return { ok: true, status: 200, json: async () => ({ success }) };
    });
    assert.equal(calls, 1);
  }
});

test('HTTP failures and false or missing service confirmations do not report success', async () => {
  for (const [ok, status, result] of [
    [true, 200, { success: 'false' }],
    [true, 200, { success: false }],
    [true, 200, {}],
    [false, 500, { success: true }],
  ]) {
    await assert.rejects(sendContactMessage(message, async () => ({ ok, status, json: async () => result })), /not accepted/);
  }
});

test('activation requirements are not mistaken for delivered messages', async () => {
  await assert.rejects(sendContactMessage(message, async () => ({
    ok: true, status: 200,
    json: async () => ({ success: 'true', message: 'This form needs activation. Please activate your form.' }),
  })), /delivery is being set up/);
});

test('rate limiting gives the visitor a useful next step', async () => {
  await assert.rejects(sendContactMessage(message, async () => ({
    ok: false, status: 429, json: async () => ({ success: false }),
  })), /wait before trying again/);
});

test('network and unreadable response failures leave delivery unconfirmed without retrying', async () => {
  for (const invalidResponse of [false, true]) {
    let calls = 0;
    await assert.rejects(sendContactMessage(message, async () => {
      calls++;
      if (!invalidResponse) throw new TypeError('Failed to fetch');
      return { ok: true, status: 200, json: async () => { throw new SyntaxError('Unexpected HTML'); } };
    }), /Delivery could not be confirmed/);
    assert.equal(calls, 1);
  }
});

test('a stalled submission is aborted after 30 seconds', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const sending = sendContactMessage(message, async (_url, { signal }) => new Promise((_resolve, reject) => {
    signal.addEventListener('abort', () => reject(new Error('Aborted')), { once: true });
  }));
  const rejected = assert.rejects(sending, /Delivery could not be confirmed/);
  t.mock.timers.tick(30_000);
  await rejected;
});
