import { useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/siteData';

interface FormValues {
  name: string;
  phone: string;
  date: string;
  people: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
  people?: string;
  message?: string;
}

export function ContactPage() {
  const location = useLocation();
  const state = location.state as { product?: string } | null;

  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    date: '',
    people: '',
    message: state?.product
      ? `I would like to enquire about ${state.product} for my upcoming requirement.`
      : '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    const cleanedPhone = values.phone.replace(/[\s\-()]/g, '');
    if (!cleanedPhone) {
      nextErrors.phone = 'Please enter your 10-digit phone number.';
    } else if (!/^\d{10}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Phone number must be exactly 10 digits.';
    }

    if (values.people.trim()) {
      const parsed = Number(values.people);
      if (!Number.isFinite(parsed) || parsed < 1) {
        nextErrors.people = 'Please enter a valid number of people.';
      }
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Please enter your message or enquiry details.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleReset = () => {
    setValues({ name: '', phone: '', date: '', people: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="border-b border-white/[0.08] bg-gradient-to-b from-[#0A1426] to-[#05080F] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="text-sm font-medium text-[#93C5FD]">
            Contact <span aria-hidden="true" className="mx-2 text-[#7A90B0]">·</span> {BUSINESS.openingHours}
          </p>
          <h1
            className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.75rem]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {BUSINESS.ctaLabel}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B2C2DA] sm:text-lg">
            Reach out for daily fresh dairy or event bookings for weddings, parties, and functions. Call, message on WhatsApp, email, or send an enquiry below.
          </p>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="bg-[#05080F] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left column: Direct working contact actions */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <h2
                  className="text-3xl font-semibold tracking-tight text-[#F5F7FA]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Direct Contact Details
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#B2C2DA]">
                  Tap any button below to call, chat on WhatsApp, email us, or open our location on Google Maps.
                </p>
              </div>

              <div className="space-y-5 divide-y divide-white/[0.08]">
                {/* Phone & WhatsApp buttons */}
                <div className="space-y-3 pb-5">
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#93C5FD]">Phone & WhatsApp</p>
                  {BUSINESS.phones.map((phone) => (
                    <div
                      key={phone.display}
                      className="flex flex-wrap items-center gap-3 rounded-lg border border-[#93C5FD]/14 bg-[#0B1426] p-4"
                    >
                      <span className="min-w-[116px] flex-1 text-base font-semibold tabular-nums text-[#F5F7FA]">
                        {phone.display}
                      </span>
                      <a
                        href={phone.tel}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3B82F6]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>Call</span>
                      </a>
                      <a
                        href={buildWhatsAppLink(phone.whatsapp)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#93C5FD]/35 bg-[#070D19] px-4 py-2 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#93C5FD] hover:bg-[#11203A]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#93C5FD]" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  ))}
                </div>

                {/* Email */}
                <div className="pt-5 pb-5">
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#93C5FD]">Email</p>
                  <a
                    href={BUSINESS.emailHref}
                    className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-[#93C5FD]/14 bg-[#0B1426] p-4 text-sm font-medium text-[#F5F7FA] transition-colors hover:border-[#3B82F6]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Mail className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                      <span className="break-all">{BUSINESS.email}</span>
                    </span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-[#7A90B0]" />
                  </a>
                </div>

                {/* Address & Map button */}
                <div className="pt-5 pb-5">
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#93C5FD]">Address</p>
                  <div className="mt-3 rounded-lg border border-[#93C5FD]/14 bg-[#0B1426] p-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#93C5FD]" />
                      <p className="text-sm leading-relaxed text-[#CBD7E8]">
                        {BUSINESS.addressLine1}
                        <br />
                        {BUSINESS.addressLine2}
                      </p>
                    </div>
                    <a
                      href={BUSINESS.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#93C5FD]/30 bg-[#070D19] px-4 py-2 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#93C5FD] hover:bg-[#11203A]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#93C5FD]" />
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#7A90B0]" />
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="pt-5">
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#93C5FD]">Opening Hours</p>
                  <div className="mt-3 flex items-start gap-3 rounded-lg border border-[#93C5FD]/14 bg-[#0B1426] p-4">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#93C5FD]" />
                    <div>
                      <p className="text-sm font-semibold text-[#F5F7FA]">{BUSINESS.openingHours}</p>
                      <p className="mt-0.5 text-xs text-[#9DB0CA]">{BUSINESS.openingNote}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: Validated Enquiry / Booking Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#93C5FD]/16 bg-[#0B1426] p-6 sm:p-9 lg:p-10">
                <h2
                  className="text-3xl font-semibold tracking-tight text-[#F5F7FA]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Send an Enquiry
                </h2>
                <p className="mt-2 text-sm text-[#B2C2DA]">
                  Include your event date and guest count if you are booking dairy products for a wedding, party, or function.
                </p>

                {submitted ? (
                  <div
                    className="mt-8 rounded-lg border border-[#3B82F6]/45 bg-[#0F2142]/75 p-7 text-center sm:p-9"
                    role="status"
                    aria-live="polite"
                  >
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#93C5FD]" />
                    <h3
                      className="mt-4 text-3xl font-semibold text-[#F5F7FA]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Thank you! This is a demo form.
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#CBD7E8]">
                      Your details were validated locally. For an immediate order or booking, please call or message us on WhatsApp at {BUSINESS.phones[0].display} or {BUSINESS.phones[1].display}.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#93C5FD]/35 bg-[#070D19] px-6 py-2.5 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-[#93C5FD] hover:bg-[#11203A]"
                    >
                      Send another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Name */}
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium text-[#E2EBF7]">
                          Full Name <span className="text-[#93C5FD]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={values.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          placeholder="Your name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          className={`mt-2 block min-h-[46px] w-full rounded-md border bg-[#060B15] px-4 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#667C9B] transition-colors focus:border-[#3B82F6] focus:outline-none ${
                            errors.name ? 'border-red-400/80' : 'border-[#93C5FD]/20'
                          }`}
                        />
                        {errors.name && (
                          <p id="contact-name-error" className="mt-1.5 text-xs text-red-300">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="contact-phone" className="block text-sm font-medium text-[#E2EBF7]">
                          Phone Number (10 digits) <span className="text-[#93C5FD]">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          inputMode="numeric"
                          value={values.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder="10-digit mobile number"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                          className={`mt-2 block min-h-[46px] w-full rounded-md border bg-[#060B15] px-4 py-2.5 text-sm tabular-nums text-[#F5F7FA] placeholder:text-[#667C9B] transition-colors focus:border-[#3B82F6] focus:outline-none ${
                            errors.phone ? 'border-red-400/80' : 'border-[#93C5FD]/20'
                          }`}
                        />
                        {errors.phone && (
                          <p id="contact-phone-error" className="mt-1.5 text-xs text-red-300">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Event booking fields */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-date" className="block text-sm font-medium text-[#E2EBF7]">
                          Event / Delivery Date <span className="text-xs font-normal text-[#7A90B0]">(optional)</span>
                        </label>
                        <input
                          id="contact-date"
                          type="date"
                          value={values.date}
                          onChange={(e) => handleChange('date', e.target.value)}
                          className="mt-2 block min-h-[46px] w-full rounded-md border border-[#93C5FD]/20 bg-[#060B15] px-4 py-2.5 text-sm text-[#F5F7FA] [color-scheme:dark] transition-colors focus:border-[#3B82F6] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-people" className="block text-sm font-medium text-[#E2EBF7]">
                          Number of People <span className="text-xs font-normal text-[#7A90B0]">(optional)</span>
                        </label>
                        <input
                          id="contact-people"
                          type="number"
                          min="1"
                          value={values.people}
                          onChange={(e) => handleChange('people', e.target.value)}
                          placeholder="Estimated guests"
                          aria-invalid={Boolean(errors.people)}
                          aria-describedby={errors.people ? 'contact-people-error' : undefined}
                          className={`mt-2 block min-h-[46px] w-full rounded-md border bg-[#060B15] px-4 py-2.5 text-sm tabular-nums text-[#F5F7FA] placeholder:text-[#667C9B] transition-colors focus:border-[#3B82F6] focus:outline-none ${
                            errors.people ? 'border-red-400/80' : 'border-[#93C5FD]/20'
                          }`}
                        />
                        {errors.people && (
                          <p id="contact-people-error" className="mt-1.5 text-xs text-red-300">
                            {errors.people}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium text-[#E2EBF7]">
                        Message / Products Needed <span className="text-[#93C5FD]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={values.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        placeholder="Tell us which dairy products you need (Milk, Mava, Cream, Makkhan, Desi Ghee, Dahi) and your occasion."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        className={`mt-2 block w-full resize-y rounded-md border bg-[#060B15] px-4 py-3 text-sm leading-relaxed text-[#F5F7FA] placeholder:text-[#667C9B] transition-colors focus:border-[#3B82F6] focus:outline-none ${
                          errors.message ? 'border-red-400/80' : 'border-[#93C5FD]/20'
                        }`}
                      />
                      {errors.message && (
                        <p id="contact-message-error" className="mt-1.5 text-xs text-red-300">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#3B82F6] hover:shadow-[0_12px_28px_rgba(37,99,235,0.4)] sm:w-auto"
                      >
                        {BUSINESS.ctaLabel}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
