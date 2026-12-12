import type { Request, Response } from 'express';
import nodemailer from 'nodemailer';
import {
  buildContactEmailBody,
  buildContactEmailHtml,
  buildContactEmailSubject,
  CONTACT_LIMITS,
  hasContactErrors,
  stripHeaderInjection,
  validateContactForm,
  type ContactFormValues,
} from '../src/utils/contact.ts';

export interface SmtpConfig {
  user: string;
  appPassword: string;
  recipientEmail: string;
}

export interface EmailMessage {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}

export type SendMailFn = (config: SmtpConfig, message: EmailMessage) => Promise<void>;

export interface ContactHandlerOptions {
  brandName?: string;
  defaultRecipientEmail?: string;
  getEnv?: () => NodeJS.ProcessEnv;
  sendMail?: SendMailFn;
  rateLimitMax?: number;
  rateLimitWindowMs?: number;
  now?: () => number;
}

const DEFAULT_RATE_LIMIT_MAX = 5;
const DEFAULT_RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const DEFAULT_RECIPIENT_EMAIL = 'automationpals.ai@gmail.com';

export function resolveSmtpConfig(
  env: NodeJS.ProcessEnv,
  defaultRecipientEmail = DEFAULT_RECIPIENT_EMAIL
): SmtpConfig | null {
  const user = typeof env.GMAIL_SMTP_USER === 'string' ? env.GMAIL_SMTP_USER.trim() : '';
  const rawPassword =
    typeof env.GMAIL_SMTP_APP_PASSWORD === 'string' ? env.GMAIL_SMTP_APP_PASSWORD : '';
  const appPassword = rawPassword.replace(/\s+/g, '');
  const configuredRecipient =
    typeof env.CONTACT_RECIPIENT_EMAIL === 'string' ? env.CONTACT_RECIPIENT_EMAIL.trim() : '';
  const recipientEmail = configuredRecipient || defaultRecipientEmail;

  if (!user || !appPassword || !recipientEmail) {
    return null;
  }

  return {
    user,
    appPassword,
    recipientEmail,
  };
}

export function resolveInboxDeliveryAddress(
  senderUser: string,
  recipientEmail: string
): string {
  const cleanSender = senderUser.trim().toLowerCase();
  const cleanRecipient = recipientEmail.trim();
  const atIndex = cleanRecipient.indexOf('@');

  if (atIndex <= 0 || cleanSender !== cleanRecipient.toLowerCase()) {
    return cleanRecipient;
  }

  const localPart = cleanRecipient.slice(0, atIndex);
  const domainPart = cleanRecipient.slice(atIndex + 1);
  const normalizedDomain = domainPart.toLowerCase();

  if (
    (normalizedDomain === 'gmail.com' || normalizedDomain === 'googlemail.com') &&
    !localPart.includes('+')
  ) {
    return `${localPart}+inquiry@${domainPart}`;
  }

  return cleanRecipient;
}

async function sendViaGmailSmtp(config: SmtpConfig, message: EmailMessage): Promise<void> {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    auth: {
      user: config.user,
      pass: config.appPassword,
    },
  });

  const info = await transporter.sendMail(message);
  if (!info.accepted?.length || (info.rejected && info.rejected.length > 0)) {
    const err = new Error('SMTP server did not accept recipient') as Error & { code?: string };
    err.code = 'SMTP_RECIPIENT_REJECTED';
    throw err;
  }
}

function readStringField(record: Record<string, unknown>, key: string): string {
  const value = record[key];
  return typeof value === 'string' ? value : '';
}

function getSafeErrorCode(error: unknown): string {
  if (error && typeof error === 'object' && 'code' in error && typeof error.code === 'string') {
    return error.code;
  }
  return 'SMTP_DELIVERY_FAILED';
}

export function createContactRouteHandler(options: ContactHandlerOptions = {}) {
  const brandName = options.brandName ?? 'AutomationPals';
  const defaultRecipientEmail = options.defaultRecipientEmail ?? DEFAULT_RECIPIENT_EMAIL;
  const getEnv = options.getEnv ?? (() => process.env);
  const sendMail = options.sendMail ?? sendViaGmailSmtp;
  const rateLimitMax = options.rateLimitMax ?? DEFAULT_RATE_LIMIT_MAX;
  const rateLimitWindowMs = options.rateLimitWindowMs ?? DEFAULT_RATE_LIMIT_WINDOW_MS;
  const now = options.now ?? (() => Date.now());

  const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

  return async function handleContactRequest(req: Request, res: Response): Promise<void> {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      res.status(400).json({
        ok: false,
        error: 'Invalid request payload.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;

    // Hidden non-autofill honeypot field to drop automated bot submissions
    const honeypot = readStringField(body, '_hp_check').trim();
    if (honeypot.length > 0) {
      res.status(200).json({ ok: true });
      return;
    }

    const currentTime = now();
    if (rateLimitStore.size > 500) {
      for (const [key, entry] of rateLimitStore.entries()) {
        if (entry.resetAt <= currentTime) {
          rateLimitStore.delete(key);
        }
      }
    }

    const clientIp = req.ip || 'unknown';
    const existingLimit = rateLimitStore.get(clientIp);
    if (existingLimit && existingLimit.resetAt > currentTime) {
      if (existingLimit.count >= rateLimitMax) {
        res.status(429).json({
          ok: false,
          code: 'RATE_LIMITED',
          error: 'Too many inquiries sent recently. Please wait a few minutes and try again.',
        });
        return;
      }
      existingLimit.count += 1;
    } else {
      rateLimitStore.set(clientIp, {
        count: 1,
        resetAt: currentTime + rateLimitWindowMs,
      });
    }

    const values: ContactFormValues = {
      name: readStringField(body, 'name'),
      email: readStringField(body, 'email'),
      phone: readStringField(body, 'phone'),
      company: readStringField(body, 'company').slice(0, CONTACT_LIMITS.companyMax),
      message: readStringField(body, 'message'),
    };

    const validationErrors = validateContactForm(values);
    if (hasContactErrors(validationErrors)) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please check the highlighted form fields.',
        fieldErrors: validationErrors,
      });
      return;
    }

    const smtpConfig = resolveSmtpConfig(getEnv(), defaultRecipientEmail);
    if (!smtpConfig) {
      res.status(503).json({
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        error: 'Direct email delivery is not configured yet. Please copy our email address below to reach us.',
      });
      return;
    }

    const sanitizedReplyTo = stripHeaderInjection(values.email);
    const safeFromLabel = stripHeaderInjection(brandName).replace(/"/g, '') || 'AutomationPals';
    const deliveryRecipient = resolveInboxDeliveryAddress(
      smtpConfig.user,
      smtpConfig.recipientEmail
    );
    const emailMessage: EmailMessage = {
      from: `"${safeFromLabel} Website" <${smtpConfig.user}>`,
      to: deliveryRecipient,
      replyTo: sanitizedReplyTo,
      subject: buildContactEmailSubject(values, brandName),
      text: buildContactEmailBody(values),
      html: buildContactEmailHtml(values, brandName),
    };

    try {
      await sendMail(smtpConfig, emailMessage);
      res.status(200).json({ ok: true });
    } catch (error) {
      // Log only a generic failure code so credentials or raw auth responses are never exposed
      console.error(`Contact email delivery failed (${getSafeErrorCode(error)})`);
      res.status(502).json({
        ok: false,
        code: 'EMAIL_DELIVERY_FAILED',
        error: 'We could not send your message right now. Please try again or copy our email address below.',
      });
    }
  };
}
