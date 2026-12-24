import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolContent';

interface EnquiryFormProps {
  title?: string;
  subtitle?: string;
  compact?: boolean;
  id?: string;
}

export function EnquiryForm({
  title = 'Admissions Enquiry',
  subtitle = 'Share your details and our office will respond during school hours.',
  compact = false,
  id,
}: EnquiryFormProps) {
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [level, setLevel] = useState('KG / Early Years');
  const [message, setMessage] = useState('');
  // Anti-spam honeypot (must stay empty for genuine humans)
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Quietly pretend success if spam bot fills hidden honeypot
    if (websiteUrl.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    if (parentName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const cleanedPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{9,15}$/.test(cleanedPhone)) {
      setError('Please enter a valid phone number (e.g. 024 000 0000 or +233...).');
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address, or leave it blank.');
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setParentName('');
    setPhone('');
    setEmail('');
    setLevel('KG / Early Years');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  const whatsappHref = `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${SCHOOL_INFO.name}, I would like to enquire about admissions for ${level}.`
  )}`;

  // The site has no server, so a completed form is handed to WhatsApp to send.
  const enquiryHref = `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
    [
      `Hello ${SCHOOL_INFO.name}, I have an enquiry.`,
      `Name: ${parentName.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() && `Email: ${email.trim()}`,
      `Class level: ${level}`,
      message.trim() && `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')
  )}`;

  return (
    <div
      id={id}
      className={`rounded-3xl bg-white ring-1 ring-[#1B1A1C]/8 soft-card-shadow ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      {submitted ? (
        <div className="flex flex-col items-start py-4">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#2F7095]/12 text-[#2F7095]">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <h3 className="mt-4 font-display text-2xl font-semibold text-[#1B1A1C]">
            One last step, {parentName.split(' ')[0]}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#1B1A1C]/75">
            Your enquiry for <strong>{level}</strong> is ready but not sent yet.
            Tap below to send it to the school office on WhatsApp, or call{' '}
            {SCHOOL_INFO.phone}.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex h-10 items-center justify-center rounded-full border border-[#1B1A1C]/18 px-5 text-sm font-semibold text-[#1B1A1C] transition-colors hover:bg-[#F3F3F4]"
            >
              Start again
            </button>
            <a
              href={enquiryHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#2F7095] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#245A79]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send on WhatsApp</span>
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <h3 className="font-display text-xl font-semibold text-[#1B1A1C] sm:text-2xl">
            {title}
          </h3>
          <p className="mt-1 text-sm text-[#1B1A1C]/70">{subtitle}</p>

          {/* Hidden anti-spam honeypot field */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor={`${id || 'enquiry'}-website`}>Website</label>
            <input
              id={`${id || 'enquiry'}-website`}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
            />
          </div>

          <div className="mt-5 space-y-3.5">
            <div>
              <label
                htmlFor={`${id || 'enquiry'}-name`}
                className="mb-1 block text-xs font-semibold text-[#1B1A1C]/85"
              >
                Parent or Guardian Name
              </label>
              <input
                id={`${id || 'enquiry'}-name`}
                type="text"
                required
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="e.g. Ama Mensah"
                className="h-11 w-full rounded-xl border border-[#1B1A1C]/15 bg-[#FAFAFA] px-3.5 text-sm text-[#1B1A1C] placeholder:text-[#1B1A1C]/40 transition-colors focus:border-[#C70064] focus:bg-white focus:outline-none"
              />
            </div>

            <div className={compact ? 'grid gap-3.5 sm:grid-cols-2' : 'grid gap-3.5 sm:grid-cols-2'}>
              <div>
                <label
                  htmlFor={`${id || 'enquiry'}-phone`}
                  className="mb-1 block text-xs font-semibold text-[#1B1A1C]/85"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id={`${id || 'enquiry'}-phone`}
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="024 XXX XXXX"
                  className="h-11 w-full rounded-xl border border-[#1B1A1C]/15 bg-[#FAFAFA] px-3.5 text-sm text-[#1B1A1C] placeholder:text-[#1B1A1C]/40 transition-colors focus:border-[#C70064] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor={`${id || 'enquiry'}-level`}
                  className="mb-1 block text-xs font-semibold text-[#1B1A1C]/85"
                >
                  Class Level
                </label>
                <select
                  id={`${id || 'enquiry'}-level`}
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#1B1A1C]/15 bg-[#FAFAFA] px-3.5 text-sm text-[#1B1A1C] transition-colors focus:border-[#C70064] focus:bg-white focus:outline-none"
                >
                  <option>Crèche</option>
                  <option>KG / Early Years</option>
                  <option>Primary (Basic 1–6)</option>
                  <option>Junior High School (JHS 1–3)</option>
                  <option>Transfer / Other</option>
                </select>
              </div>
            </div>

            {!compact && (
              <div>
                <label
                  htmlFor={`${id || 'enquiry'}-email`}
                  className="mb-1 block text-xs font-semibold text-[#1B1A1C]/85"
                >
                  Email Address <span className="font-normal text-[#1B1A1C]/55">(optional)</span>
                </label>
                <input
                  id={`${id || 'enquiry'}-email`}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-xl border border-[#1B1A1C]/15 bg-[#FAFAFA] px-3.5 text-sm text-[#1B1A1C] placeholder:text-[#1B1A1C]/40 transition-colors focus:border-[#C70064] focus:bg-white focus:outline-none"
                />
              </div>
            )}

            <div>
              <label
                htmlFor={`${id || 'enquiry'}-msg`}
                className="mb-1 block text-xs font-semibold text-[#1B1A1C]/85"
              >
                Question or Visit Request <span className="font-normal text-[#1B1A1C]/55">(optional)</span>
              </label>
              <textarea
                id={`${id || 'enquiry'}-msg`}
                rows={compact ? 2 : 3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about fees, term dates, or booking a campus visit..."
                className="w-full rounded-xl border border-[#1B1A1C]/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#1B1A1C] placeholder:text-[#1B1A1C]/40 transition-colors focus:border-[#C70064] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="mt-3 rounded-xl bg-[#C70064]/8 px-3.5 py-2 text-xs font-medium text-[#C70064]"
            >
              {error}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#00CC2F] px-6 text-sm font-semibold text-[#1B1A1C] whitespace-nowrap transition-all duration-200 hover:bg-[#00B52A] active:scale-[0.98]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Continue</span>
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with the school office on WhatsApp"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#2F7095]/35 bg-[#2F7095]/8 px-4 text-sm font-semibold text-[#245A79] whitespace-nowrap transition-colors hover:bg-[#2F7095] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
          <p className="mt-2.5 text-[11px] text-[#1B1A1C]/55">
            Your details go only to the school office, through WhatsApp.
          </p>
        </form>
      )}
    </div>
  );
}
