import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { CONTACT_CONFIG } from '../data/contact';
import {
  buildMailtoUrl,
  validateContactForm,
  type ContactFormInput,
} from '../utils/portfolio';

interface ContactFormProps {
  initialSubject?: string;
}

export function ContactForm({ initialSubject = '' }: ContactFormProps) {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: initialSubject,
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      setForm((prev) => ({ ...prev, subject: initialSubject }));
    }
  }, [initialSubject]);

  const handleChange = (field: keyof ContactFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedMailto) {
      setPreparedMailto(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setPreparedMailto(null);
      return;
    }

    setErrors({});
    const url = buildMailtoUrl(CONTACT_CONFIG.recipientEmail, form);
    setPreparedMailto(url);
    window.location.href = url;
  };

  const handleCopyDetails = async () => {
    const formatted = `To: ${CONTACT_CONFIG.recipientEmail}\nFrom: ${form.name.trim()} <${form.email.trim()}>\nSubject: ${form.subject.trim()}\n\n${form.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Contact Channels & CV */}
      <div className="lg:col-span-5 space-y-6">
        <div className="p-6 sm:p-7 rounded-2xl zav-glass space-y-5">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-1">
              Direct Channels
            </h3>
            <p className="text-sm text-slate-600 dark:text-[#AAB6CC]">
              Connect with ZAVYRON through any configured channel below.
            </p>
          </div>

          <ul className="space-y-3">
            {CONTACT_CONFIG.channels.map((ch) => (
              <li key={ch.id}>
                <a
                  href={ch.href}
                  target={ch.id === 'email' ? undefined : '_blank'}
                  rel={ch.id === 'email' ? undefined : 'noopener noreferrer'}
                  className="group flex items-start justify-between gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-[#AAB6CC]/15 bg-white/70 dark:bg-[#050B18]/70 hover:border-[#0866FF] dark:hover:border-[#00D9FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF]"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#0866FF]/10 flex items-center justify-center text-[#0866FF] dark:text-[#00D9FF] shrink-0">
                      {ch.id === 'whatsapp' ? (
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Mail className="w-4 h-4" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                        {ch.label}
                      </p>
                      <p className="font-mono-tech text-xs text-[#0866FF] dark:text-[#00D9FF] truncate">
                        {ch.handle}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-[#AAB6CC] mt-0.5">
                        {ch.description}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-slate-400 group-hover:text-[#0866FF] dark:group-hover:text-[#00D9FF] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-slate-200 dark:border-[#AAB6CC]/15">
            <a
              href={CONTACT_CONFIG.cvDownloadUrl}
              download={CONTACT_CONFIG.cvFileName}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-slate-300 dark:border-[#AAB6CC]/25 bg-white dark:bg-[#050B18] text-slate-900 dark:text-white hover:border-[#0866FF] dark:hover:border-[#00D9FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF]"
            >
              <Download className="w-4 h-4 text-[#0866FF] dark:text-[#00D9FF]" aria-hidden="true" />
              <span>Download Overview CV (PDF)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Right: Validated Mailto Form */}
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="p-6 sm:p-8 rounded-2xl zav-glass space-y-5"
        >
          <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-[#050B18] border border-slate-200 dark:border-[#AAB6CC]/15 text-xs text-slate-600 dark:text-[#AAB6CC] leading-relaxed">
            {CONTACT_CONFIG.submissionNotice}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-display text-sm font-medium text-slate-900 dark:text-white mb-1.5"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Your full name"
                className="w-full px-4 py-2.5 rounded-lg text-sm bg-white dark:bg-[#050B18] border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#AAB6CC]/50 focus:outline-none focus:ring-2 focus:ring-[#0866FF]"
              />
              {errors.name && (
                <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-display text-sm font-medium text-slate-900 dark:text-white mb-1.5"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-lg text-sm bg-white dark:bg-[#050B18] border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#AAB6CC]/50 focus:outline-none focus:ring-2 focus:ring-[#0866FF]"
              />
              {errors.email && (
                <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block font-display text-sm font-medium text-slate-900 dark:text-white mb-1.5"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              value={form.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              placeholder="Project collaboration, web architecture, or inquiry"
              className="w-full px-4 py-2.5 rounded-lg text-sm bg-white dark:bg-[#050B18] border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#AAB6CC]/50 focus:outline-none focus:ring-2 focus:ring-[#0866FF]"
            />
            {errors.subject && (
              <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-display text-sm font-medium text-slate-900 dark:text-white mb-1.5"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={(e) => handleChange('message', e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              placeholder="Share the goals, scope, or technical questions you would like to discuss..."
              className="w-full px-4 py-2.5 rounded-lg text-sm bg-white dark:bg-[#050B18] border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#AAB6CC]/50 focus:outline-none focus:ring-2 focus:ring-[#0866FF]"
            />
            {errors.message && (
              <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                {errors.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#0866FF] to-[#6E3AFF] hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Compose Email Message</span>
            </button>

            <span className="text-xs text-slate-500 dark:text-[#AAB6CC]">
              Opens your default mail app via mailto:
            </span>
          </div>

          {preparedMailto && (
            <div
              role="status"
              className="p-4 rounded-xl border border-[#0866FF]/35 bg-[#0866FF]/8 dark:bg-[#0866FF]/12 space-y-3"
            >
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                Email draft prepared for {CONTACT_CONFIG.recipientEmail}.
              </p>
              <p className="text-xs text-slate-600 dark:text-[#AAB6CC]">
                No data was stored on a server. If your email app did not open automatically, use
                the direct button or copy your message below.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={preparedMailto}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#0866FF] hover:opacity-95"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyDetails}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-[#AAB6CC]/25 bg-white dark:bg-[#050B18] text-slate-800 dark:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
