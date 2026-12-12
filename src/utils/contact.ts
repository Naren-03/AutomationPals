export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_ALLOWED_CHARS = /^[+\d\s().-]+$/;

export const CONTACT_LIMITS = {
  nameMax: 120,
  emailMax: 254,
  phoneMax: 30,
  companyMax: 120,
  messageMax: 5000,
} as const;

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.length <= CONTACT_LIMITS.emailMax && EMAIL_PATTERN.test(trimmed);
}

export function isValidOptionalPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) {
    return true;
  }
  if (trimmed.length > CONTACT_LIMITS.phoneMax || !PHONE_ALLOWED_CHARS.test(trimmed)) {
    return false;
  }
  const digitCount = trimmed.replace(/\D/g, '').length;
  return digitCount >= 7 && digitCount <= 15;
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length > CONTACT_LIMITS.nameMax) {
    errors.name = `Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`;
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!isValidOptionalPhone(values.phone)) {
    errors.phone = 'Please enter a valid contact number (7 to 15 digits).';
  }

  const trimmedMessage = values.message.trim();
  if (!trimmedMessage) {
    errors.message = 'Please share a brief note about the process you want to automate.';
  } else if (trimmedMessage.length > CONTACT_LIMITS.messageMax) {
    errors.message = `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`;
  }

  return errors;
}

export function hasContactErrors(errors: ContactFormErrors): boolean {
  return Boolean(errors.name || errors.email || errors.phone || errors.message);
}

export function stripHeaderInjection(value: string): string {
  return value.replace(/[\r\n\u0000-\u001f\u007f]+/g, ' ').trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildContactEmailSubject(
  values: ContactFormValues,
  brandName = 'AutomationPals'
): string {
  const cleanBrand = stripHeaderInjection(brandName) || 'AutomationPals';
  const cleanName = stripHeaderInjection(values.name);
  const cleanCompany = stripHeaderInjection(values.company);
  const senderLabel = cleanCompany ? `${cleanName} (${cleanCompany})` : cleanName;
  return `[${cleanBrand} Inquiry] Automation request from ${senderLabel}`;
}

export function buildContactEmailBody(values: ContactFormValues): string {
  const lines = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Contact Number: ${values.phone.trim() || 'Not specified'}`,
    `Company: ${values.company.trim() || 'Not specified'}`,
    '',
    'Message:',
    values.message.trim(),
  ];
  return lines.join('\n');
}

export function buildContactEmailHtml(
  values: ContactFormValues,
  brandName = 'AutomationPals'
): string {
  const safeBrand = escapeHtml(stripHeaderInjection(brandName) || 'AutomationPals');
  const safeName = escapeHtml(values.name.trim());
  const safeEmail = escapeHtml(values.email.trim());
  const safePhone = escapeHtml(values.phone.trim() || 'Not specified');
  const safeCompany = escapeHtml(values.company.trim() || 'Not specified');
  const safeMessage = escapeHtml(values.message.trim()).replace(/\r?\n/g, '<br />');

  return [
    '<div style="font-family: Arial, Helvetica, sans-serif; color: #09090b; max-width: 600px; line-height: 1.6;">',
    `<h2 style="margin: 0 0 16px; font-size: 18px; color: #5b21b6;">New Inquiry via ${safeBrand}</h2>`,
    '<table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">',
    `<tr><td style="padding: 6px 12px 6px 0; font-weight: 600; width: 140px; vertical-align: top;">Name:</td><td style="padding: 6px 0;">${safeName}</td></tr>`,
    `<tr><td style="padding: 6px 12px 6px 0; font-weight: 600; vertical-align: top;">Email:</td><td style="padding: 6px 0;">${safeEmail}</td></tr>`,
    `<tr><td style="padding: 6px 12px 6px 0; font-weight: 600; vertical-align: top;">Contact Number:</td><td style="padding: 6px 0;">${safePhone}</td></tr>`,
    `<tr><td style="padding: 6px 12px 6px 0; font-weight: 600; vertical-align: top;">Company:</td><td style="padding: 6px 0;">${safeCompany}</td></tr>`,
    '</table>',
    '<div style="border-top: 1px solid #e4e4e7; padding-top: 12px;">',
    '<p style="margin: 0 0 6px; font-weight: 600;">Message:</p>',
    `<p style="margin: 0; white-space: normal;">${safeMessage}</p>`,
    '</div>',
    '</div>',
  ].join('');
}

export function buildTelHref(phone: string): string {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) {
    return '#contact';
  }
  const hasPlus = trimmed.startsWith('+');
  return `tel:${hasPlus ? '+' : ''}${digits}`;
}

export function buildWhatsAppHref(phone: string, prefillMessage = ''): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) {
    return '#contact';
  }
  const base = `https://wa.me/${digits}`;
  const trimmedMessage = prefillMessage.trim();
  return trimmedMessage ? `${base}?text=${encodeURIComponent(trimmedMessage)}` : base;
}
