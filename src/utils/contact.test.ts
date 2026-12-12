import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContactEmailBody,
  buildContactEmailHtml,
  buildContactEmailSubject,
  buildTelHref,
  buildWhatsAppHref,
  escapeHtml,
  hasContactErrors,
  isValidEmail,
  isValidOptionalPhone,
  stripHeaderInjection,
  validateContactForm,
} from './contact.ts';

test('isValidEmail accepts standard emails and rejects malformed ones', () => {
  assert.equal(isValidEmail('alex@startup.io'), true);
  assert.equal(isValidEmail('  alex.smith+ops@company.co.uk  '), true);
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('alex@localhost'), false);
});

test('isValidOptionalPhone accepts blank and valid numbers while rejecting malformed ones', () => {
  assert.equal(isValidOptionalPhone(''), true);
  assert.equal(isValidOptionalPhone('   '), true);
  assert.equal(isValidOptionalPhone('+91 98765 43210'), true);
  assert.equal(isValidOptionalPhone('(555) 234-5678'), true);
  assert.equal(isValidOptionalPhone('12345'), false);
  assert.equal(isValidOptionalPhone('abc-phone-123'), false);
});

test('validateContactForm flags missing required fields, invalid email, and invalid phone', () => {
  const emptyErrors = validateContactForm({
    name: '  ',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  assert.equal(hasContactErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.equal(emptyErrors.phone, undefined);
  assert.ok(emptyErrors.message);

  const badPhoneErrors = validateContactForm({
    name: 'Samira',
    email: 'samira@example.com',
    phone: '123',
    company: 'Acme',
    message: 'Automate invoice triage',
  });
  assert.equal(hasContactErrors(badPhoneErrors), true);
  assert.ok(badPhoneErrors.phone);
});

test('validateContactForm passes when required fields are valid with optional phone and company', () => {
  const errors = validateContactForm({
    name: 'Jordan Lee',
    email: 'jordan@example.com',
    phone: '+91 98765 43210',
    company: '',
    message: 'Looking to automate inbound lead qualification in n8n.',
  });
  assert.equal(hasContactErrors(errors), false);
});

test('email builders strip header injection and escape HTML safely', () => {
  const maliciousValues = {
    name: 'Jordan\r\nBcc: attacker@evil.com',
    email: 'jordan@example.com',
    phone: '+1 555-234-5678',
    company: '<script>alert(1)</script>',
    message: 'Line 1\n<img src=x onerror=alert(1)>',
  };

  const subject = buildContactEmailSubject(maliciousValues, 'AutomationPals');
  assert.equal(subject.includes('\r'), false);
  assert.equal(subject.includes('\n'), false);

  assert.equal(stripHeaderInjection('a\r\nb\nc'), 'a b c');
  assert.equal(escapeHtml('<b>"test"</b>'), '&lt;b&gt;&quot;test&quot;&lt;/b&gt;');

  const textBody = buildContactEmailBody(maliciousValues);
  assert.ok(textBody.includes('Contact Number: +1 555-234-5678'));
  assert.ok(textBody.includes('Company: <script>alert(1)</script>'));

  const htmlBody = buildContactEmailHtml(maliciousValues, 'AutomationPals');
  assert.equal(htmlBody.includes('<script>'), false);
  assert.equal(htmlBody.includes('<img'), false);
  assert.ok(htmlBody.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(htmlBody.includes('Line 1<br />&lt;img src=x onerror=alert(1)&gt;'));
});

test('buildTelHref and buildWhatsAppHref format direct phone and WhatsApp links cleanly', () => {
  assert.equal(buildTelHref('+91 98765 43210'), 'tel:+919876543210');
  assert.equal(buildTelHref('(555) 234-5678'), 'tel:5552345678');

  assert.equal(buildWhatsAppHref('+91 98765 43210'), 'https://wa.me/919876543210');
  const withText = buildWhatsAppHref('+91 98765 43210', 'Hi AutomationPals!');
  assert.equal(withText, 'https://wa.me/919876543210?text=Hi%20AutomationPals!');
});
