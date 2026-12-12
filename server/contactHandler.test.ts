import test from 'node:test';
import assert from 'node:assert/strict';
import type { Request, Response } from 'express';
import {
  createContactRouteHandler,
  resolveInboxDeliveryAddress,
  resolveSmtpConfig,
  type EmailMessage,
  type SmtpConfig,
} from './contactHandler.ts';

function createMockResponse() {
  const state: { statusCode: number; body: unknown } = {
    statusCode: 200,
    body: null,
  };

  const res = {
    status(code: number) {
      state.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      state.body = payload;
      return this;
    },
  } as unknown as Response;

  return { res, state };
}

function createMockRequest(body: unknown, ip = '127.0.0.1'): Request {
  return {
    body,
    ip,
  } as unknown as Request;
}

test('resolveSmtpConfig requires both user and app password and strips password spaces', () => {
  assert.equal(resolveSmtpConfig({}), null);
  assert.equal(resolveSmtpConfig({ GMAIL_SMTP_USER: 'automationpals.ai@gmail.com' }), null);

  const resolved = resolveSmtpConfig({
    GMAIL_SMTP_USER: ' automationpals.ai@gmail.com ',
    GMAIL_SMTP_APP_PASSWORD: ' abcd efgh ijkl mnop ',
  });

  assert.deepEqual(resolved, {
    user: 'automationpals.ai@gmail.com',
    appPassword: 'abcdefghijklmnop',
    recipientEmail: 'automationpals.ai@gmail.com',
  });
});

test('resolveInboxDeliveryAddress adds +inquiry for self-sent Gmail to land in Inbox', () => {
  assert.equal(
    resolveInboxDeliveryAddress('automationpals.ai@gmail.com', 'automationpals.ai@gmail.com'),
    'automationpals.ai+inquiry@gmail.com'
  );
  assert.equal(
    resolveInboxDeliveryAddress('automationpals.ai@gmail.com', 'automationpals.ai+leads@gmail.com'),
    'automationpals.ai+leads@gmail.com'
  );
  assert.equal(
    resolveInboxDeliveryAddress('sender@gmail.com', 'automationpals.ai@gmail.com'),
    'automationpals.ai@gmail.com'
  );
});

test('contact route sends sanitized email via sendMail and keeps credentials private', async () => {
  const sentCalls: Array<{ config: SmtpConfig; message: EmailMessage }> = [];

  const handler = createContactRouteHandler({
    getEnv: () => ({
      GMAIL_SMTP_USER: 'automationpals.ai@gmail.com',
      GMAIL_SMTP_APP_PASSWORD: 'secretapppassword',
      CONTACT_RECIPIENT_EMAIL: 'automationpals.ai@gmail.com',
    }),
    sendMail: async (config, message) => {
      sentCalls.push({ config, message });
    },
  });

  const req = createMockRequest({
    name: 'Riya Sharma',
    email: 'riya@example.com',
    phone: '+91 98765 43210',
    company: 'Apex Realty',
    message: 'Need a 24/7 AI voice agent for property leads.',
    website: '',
  });
  const { res, state } = createMockResponse();

  await handler(req, res);

  assert.equal(state.statusCode, 200);
  assert.deepEqual(state.body, { ok: true });
  assert.equal(sentCalls.length, 1);
  assert.equal(sentCalls[0].message.to, 'automationpals.ai+inquiry@gmail.com');
  assert.equal(sentCalls[0].message.replyTo, 'riya@example.com');
  assert.ok(sentCalls[0].message.text.includes('Contact Number: +91 98765 43210'));
  assert.ok(sentCalls[0].message.html.includes('Apex Realty'));
});

test('contact route returns 503 without leaking secrets when SMTP env is unconfigured', async () => {
  const handler = createContactRouteHandler({
    getEnv: () => ({}),
  });

  const req = createMockRequest({
    name: 'Riya Sharma',
    email: 'riya@example.com',
    phone: '+91 98765 43210',
    company: '',
    message: 'Need automation help.',
  });
  const { res, state } = createMockResponse();

  await handler(req, res);

  assert.equal(state.statusCode, 503);
  const body = state.body as { ok: boolean; code: string; error: string };
  assert.equal(body.ok, false);
  assert.equal(body.code, 'EMAIL_NOT_CONFIGURED');
  assert.equal(body.error.includes('GMAIL_SMTP'), false);
});

test('contact route silently drops honeypot spam and enforces per-IP rate limit', async () => {
  let sentCount = 0;
  const handler = createContactRouteHandler({
    getEnv: () => ({
      GMAIL_SMTP_USER: 'automationpals.ai@gmail.com',
      GMAIL_SMTP_APP_PASSWORD: 'secretapppassword',
    }),
    sendMail: async () => {
      sentCount += 1;
    },
    rateLimitMax: 2,
  });

  const spamReq = createMockRequest({
    name: 'Bot',
    email: 'bot@spam.example',
    message: 'Buy now',
    _hp_check: 'https://spam.example',
  });
  const spamRes = createMockResponse();
  await handler(spamReq, spamRes.res);
  assert.equal(spamRes.state.statusCode, 200);
  assert.equal(sentCount, 0);

  for (let i = 0; i < 2; i += 1) {
    const validReq = createMockRequest(
      {
        name: 'User',
        email: 'user@example.com',
        message: 'Inquiry message',
      },
      '10.0.0.5'
    );
    const validRes = createMockResponse();
    await handler(validReq, validRes.res);
    assert.equal(validRes.state.statusCode, 200);
  }

  const limitedReq = createMockRequest(
    {
      name: 'User',
      email: 'user@example.com',
      message: 'Third attempt',
    },
    '10.0.0.5'
  );
  const limitedRes = createMockResponse();
  await handler(limitedReq, limitedRes.res);
  assert.equal(limitedRes.state.statusCode, 429);
});

test('contact route masks internal SMTP failures and returns 502', async () => {
  const handler = createContactRouteHandler({
    getEnv: () => ({
      GMAIL_SMTP_USER: 'automationpals.ai@gmail.com',
      GMAIL_SMTP_APP_PASSWORD: 'secretapppassword',
    }),
    sendMail: async () => {
      const err = new Error('Auth failed for secretapppassword') as Error & { code?: string };
      err.code = 'EAUTH';
      throw err;
    },
  });

  const req = createMockRequest({
    name: 'Riya Sharma',
    email: 'riya@example.com',
    message: 'Inquiry message',
  });
  const { res, state } = createMockResponse();

  await handler(req, res);

  assert.equal(state.statusCode, 502);
  const body = state.body as { ok: boolean; code: string; error: string };
  assert.equal(body.ok, false);
  assert.equal(body.code, 'EMAIL_DELIVERY_FAILED');
  assert.equal(body.error.includes('secretapppassword'), false);
});
