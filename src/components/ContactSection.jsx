import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Building2,
  Send,
  AlertCircle,
  Info,
  Copy,
  Check,
} from 'lucide-react';
import { COMPANY } from '../data/content';
import { Reveal } from './MotionPrimitives';
import { SectionHeader } from './BrandElements';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (digitsOnly.length < 7) {
    errors.phone = 'Please enter a valid phone number (at least 7 digits).';
  }
  if (!values.company.trim() || values.company.trim().length < 2) {
    errors.company = 'Please enter your company name.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message =
      'Please describe your sourcing requirements (at least 10 characters).';
  }
  return errors;
}

export function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [formErrorSummary, setFormErrorSummary] = useState('');
  const [copied, setCopied] = useState(false);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    const nextForm = { ...form, [field]: value };
    setForm(nextForm);
    setSubmittedPayload(null);
    setFormErrorSummary('');

    if (touched[field]) {
      const nextErrors = validateForm(nextForm);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateForm(form);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      company: true,
      message: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedPayload(null);
      setFormErrorSummary(
        'Please review the highlighted fields below before submitting your inquiry.'
      );
      return;
    }

    setFormErrorSummary('');
    setSubmittedPayload({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      company: form.company.trim(),
      message: form.message.trim(),
    });
  };

  const buildInquiryText = (data) =>
    [
      'Hello Centro Connect Team,',
      '',
      `Name: ${data.fullName}`,
      `Company: ${data.company}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      '',
      'Requirements:',
      data.message,
    ].join('\n');

  const handleCopyInquiry = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(buildInquiryText(submittedPayload));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappDirectHref = submittedPayload
    ? `${COMPANY.whatsappHref}?text=${encodeURIComponent(
        buildInquiryText(submittedPayload)
      )}`
    : COMPANY.whatsappHref;

  const inputBaseClass = (hasError) =>
    `mt-1.5 block w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#172B3A]/45 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-200'
        : 'border-[#01569D]/15 bg-[#F5F9FC]/60 focus:border-[#3F6DCD] focus:bg-white focus:ring-[#93CFF4]/50'
    }`;

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-corporate">
        <Reveal>
          <SectionHeader
            eyebrow="Contact Us"
            title="Let's Start a Conversation"
            subtitle="Have a sourcing requirement or looking for reliable export solutions? Get in touch with our team."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Contact Info Cards & Direct Action Buttons */}
          <Reveal className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-5">
              {/* Company Card */}
              <div className="rounded-2xl border border-[#01569D]/10 bg-[#F5F9FC] p-6 shadow-card">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#01569D] text-white">
                    <Building2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3F6DCD]">
                      Company Name
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#172B3A]">
                      {COMPANY.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#172B3A]/75">
                      {COMPANY.tagline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone / WhatsApp Card */}
              <div className="rounded-2xl border border-[#01569D]/10 bg-[#F5F9FC] p-6 shadow-card">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#01569D] ring-1 ring-[#93CFF4]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3F6DCD]">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={COMPANY.phoneHref}
                      className="mt-1 inline-block font-display text-lg font-bold text-[#01569D] hover:text-[#3F6DCD]"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={COMPANY.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#01569D] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#3F6DCD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4EB9F4]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp Us
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Address Card */}
              <div className="rounded-2xl border border-[#01569D]/10 bg-[#F5F9FC] p-6 shadow-card">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#01569D] ring-1 ring-[#93CFF4]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3F6DCD]">
                      Office Address
                    </p>
                    <address className="mt-1.5 not-italic text-sm leading-relaxed text-[#172B3A]/85 sm:text-base">
                      {COMPANY.address}
                    </address>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Validated Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#01569D]/12 bg-white p-6 shadow-card sm:p-8 lg:p-10">
              <h3 className="font-display text-2xl font-bold text-[#172B3A]">
                Send an Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#172B3A]/70">
                Share your product specifications, target volume, and destination
                to begin a tailored sourcing consultation.
              </p>

              {formErrorSummary && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                  <span>{formErrorSummary}</span>
                </div>
              )}

              {submittedPayload && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#4EB9F4]/60 bg-[#F5F9FC] p-5 text-sm text-[#172B3A]"
                >
                  <div className="flex items-start gap-3">
                    <Info
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#01569D]"
                      aria-hidden="true"
                    />
                    <div className="space-y-3">
                      <div>
                        <p className="font-display font-bold text-[#01569D]">
                          Inquiry Validated — Backend Integration Required
                        </p>
                        <p className="mt-1 leading-relaxed text-[#172B3A]/80">
                          Thank you,{' '}
                          <span className="font-semibold">
                            {submittedPayload.fullName}
                          </span>
                          . This website currently runs as a frontend application
                          without a configured email/API backend, so your
                          inquiry has not been transmitted automatically. Please
                          send it directly via WhatsApp or copy your formatted
                          inquiry below.
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <a
                          href={whatsappDirectHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-[#01569D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3F6DCD]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Send Pre-Filled Inquiry on WhatsApp
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyInquiry}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#01569D]/20 bg-white px-4 py-2 text-xs font-semibold text-[#01569D] transition-colors hover:bg-[#93CFF4]/20"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                              Copied Inquiry
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              Copy Inquiry Text
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-[#172B3A]"
                    >
                      Full Name <span className="text-[#3F6DCD]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={handleChange('fullName')}
                      onBlur={handleBlur('fullName')}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className={inputBaseClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && (
                      <p id="fullName-error" className="mt-1.5 text-xs text-red-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#172B3A]"
                    >
                      Email Address <span className="text-[#3F6DCD]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@company.com"
                      value={form.email}
                      onChange={handleChange('email')}
                      onBlur={handleBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={inputBaseClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-[#172B3A]"
                    >
                      Phone Number <span className="text-[#3F6DCD]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 90000 00000"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      onBlur={handleBlur('phone')}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={inputBaseClass(Boolean(errors.phone))}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-xs text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium text-[#172B3A]"
                    >
                      Company Name <span className="text-[#3F6DCD]">*</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Your company name"
                      value={form.company}
                      onChange={handleChange('company')}
                      onBlur={handleBlur('company')}
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'company-error' : undefined}
                      className={inputBaseClass(Boolean(errors.company))}
                    />
                    {errors.company && (
                      <p id="company-error" className="mt-1.5 text-xs text-red-600">
                        {errors.company}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#172B3A]"
                  >
                    Your Requirements / Message{' '}
                    <span className="text-[#3F6DCD]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about the products you want to source, estimated order volume, and destination port or country..."
                    value={form.message}
                    onChange={handleChange('message')}
                    onBlur={handleBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={inputBaseClass(Boolean(errors.message))}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#01569D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3F6DCD] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4EB9F4] focus-visible:ring-offset-2 sm:w-auto"
                  >
                    Send Inquiry
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
