import { type FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import {
  buildTelHref,
  buildWhatsAppHref,
  hasContactErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/contact';

const initialValues: ContactFormValues = {
  name: '',
  email: '',
  phone: '',
  company: '',
  message: '',
};

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

interface ContactApiResponse {
  ok?: boolean;
  error?: string;
  fieldErrors?: ContactFormErrors;
}

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isSubmitting = status === 'submitting';

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field !== 'company' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const validationErrors = validateContactForm(values);
    if (hasContactErrors(validationErrors)) {
      setErrors(validationErrors);
      setStatus('idle');
      setErrorMessage('');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...values,
          _hp_check: honeypot,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as ContactApiResponse;

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setStatus('error');
        setErrorMessage(
          payload.error ||
            'Unable to send your message right now. Please copy our email address below to contact us directly.'
        );
        return;
      }

      setValues(initialValues);
      setHoneypot('');
      setErrors({});
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage(
        'Network error while sending your message. Please copy our email address below to reach us directly.'
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.emailPlaceholder);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const telHref = buildTelHref(siteConfig.contact.phonePlaceholder);
  const whatsappHref = buildWhatsAppHref(
    siteConfig.contact.phonePlaceholder,
    siteConfig.contact.whatsappPrefillMessage
  );

  return (
    <section id="contact" className="scroll-mt-16 bg-brand-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Heading & Direct Contact */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-brand-kicker">Contact</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
              {siteConfig.contact.sectionTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-body">
              {siteConfig.contact.description}
            </p>

            <div className="mt-8 space-y-4 border-t border-brand-border pt-8">
              <div className="rounded-xl border border-brand-border bg-brand-surface p-4">
                <p className="text-xs font-medium text-brand-muted">Email</p>
                <div className="mt-1.5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                    className="inline-flex min-w-0 items-center gap-2 truncate font-display text-sm font-semibold text-brand-ink hover:text-brand-kicker"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-brand-kicker" aria-hidden="true" />
                    <span className="truncate">{siteConfig.contact.emailPlaceholder}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-brand-border bg-brand-elevated px-2.5 py-1 text-xs font-medium text-brand-body transition-colors hover:bg-brand-canvas hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-brand-kicker" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-brand-border bg-brand-surface p-4">
                <p className="text-xs font-medium text-brand-muted">Mobile &amp; WhatsApp</p>
                <div className="mt-1.5 flex items-center justify-between gap-3">
                  <a
                    href={telHref}
                    className="inline-flex min-w-0 items-center gap-2 truncate font-display text-sm font-semibold text-brand-ink hover:text-brand-kicker"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-brand-kicker" aria-hidden="true" />
                    <span className="truncate">{siteConfig.contact.phonePlaceholder}</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent dark:text-emerald-300"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Backend Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Non-autofillable honeypot anti-spam field */}
                <div className="sr-only" aria-hidden="true">
                  <input
                    id="contact-hp-check"
                    name="_hp_check"
                    type="text"
                    tabIndex={-1}
                    autoComplete="new-password"
                    data-lpignore="true"
                    data-1p-ignore="true"
                    data-form-type="other"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-brand-ink"
                    >
                      Name <span className="text-brand-kicker">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      disabled={isSubmitting}
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Alex Morgan"
                      className={`mt-1.5 block w-full rounded-lg border bg-brand-elevated px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-brand-muted/70 focus:outline-2 focus:outline-offset-0 focus:outline-brand-accent disabled:opacity-60 ${
                        errors.name ? 'border-rose-500' : 'border-brand-border-strong'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-brand-ink"
                    >
                      Email <span className="text-brand-kicker">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      disabled={isSubmitting}
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="alex@company.com"
                      className={`mt-1.5 block w-full rounded-lg border bg-brand-elevated px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-brand-muted/70 focus:outline-2 focus:outline-offset-0 focus:outline-brand-accent disabled:opacity-60 ${
                        errors.email ? 'border-rose-500' : 'border-brand-border-strong'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-brand-ink"
                    >
                      Contact Number{' '}
                      <span className="text-xs font-normal text-brand-muted">(optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      disabled={isSubmitting}
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      placeholder="+91 98765 43210"
                      className={`mt-1.5 block w-full rounded-lg border bg-brand-elevated px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-brand-muted/70 focus:outline-2 focus:outline-offset-0 focus:outline-brand-accent disabled:opacity-60 ${
                        errors.phone ? 'border-rose-500' : 'border-brand-border-strong'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-medium text-brand-ink"
                    >
                      Company{' '}
                      <span className="text-xs font-normal text-brand-muted">(optional)</span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      disabled={isSubmitting}
                      value={values.company}
                      onChange={(e) => handleFieldChange('company', e.target.value)}
                      placeholder="Your company name"
                      className="mt-1.5 block w-full rounded-lg border border-brand-border-strong bg-brand-elevated px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-brand-muted/70 focus:outline-2 focus:outline-offset-0 focus:outline-brand-accent disabled:opacity-60"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-brand-ink"
                  >
                    Message <span className="text-brand-kicker">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    disabled={isSubmitting}
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell us about the repetitive task, tools involved, or workflow you want to automate..."
                    className={`mt-1.5 block w-full rounded-lg border bg-brand-elevated px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-brand-muted/70 focus:outline-2 focus:outline-offset-0 focus:outline-brand-accent disabled:opacity-60 ${
                      errors.message ? 'border-rose-500' : 'border-brand-border-strong'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-brand-accent to-brand-accent-end px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-brand-accent-hover hover:to-brand-accent-end-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Contact Us</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {status === 'success' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-emerald-500/35 bg-emerald-500/5 p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-sm font-semibold text-brand-ink">
                        Inquiry sent to {siteConfig.contact.emailPlaceholder}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-brand-body">
                        Thank you for reaching out. Our team has received your message and will get
                        back to you shortly.
                      </p>
                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => setStatus('idle')}
                          className="inline-flex min-h-9 items-center rounded-lg border border-brand-border-strong bg-brand-elevated px-3.5 py-1.5 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-canvas"
                        >
                          Send another message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-6 rounded-xl border border-rose-500/35 bg-rose-500/5 p-5"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-sm font-semibold text-brand-ink">
                        Message could not be sent automatically
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-brand-body">
                        {errorMessage}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-brand-border-strong bg-brand-elevated px-4 py-2 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-brand-kicker" aria-hidden="true" />
                              <span>Copied {siteConfig.contact.emailPlaceholder}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy {siteConfig.contact.emailPlaceholder}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
