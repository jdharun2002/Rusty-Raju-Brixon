import React, { useState } from 'react';
import { Check, Copy, Mail, Phone, Send, AlertCircle } from 'lucide-react';
import { BrixonCrestLogo } from './BrixonCrestLogo';
import { COMPANY_EMAIL, COMPANY_NAME, CONTACT_NUMBERS, SERVICES } from '../data/companyData';

interface ContactEstimateSectionProps {
  selectedTrades: string[];
  onToggleTrade: (tradeTitle: string) => void;
  onResetTrades: () => void;
}

export const ContactEstimateSection: React.FC<ContactEstimateSectionProps> = ({
  selectedTrades,
  onToggleTrade,
  onResetTrades,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [areaSqFt, setAreaSqFt] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedChannel, setSubmittedChannel] = useState<'whatsapp' | 'email' | null>(null);

  const handleCopyValue = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      // Clipboard API fallback ignored safely
    }
  };

  const validateFields = (channel: 'whatsapp' | 'email') => {
    setErrorMsg('');

    const cleanName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your name or organization.');
      return false;
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setErrorMsg('Please enter a valid 10-digit or +91 contact number.');
      return false;
    }

    if (channel === 'email' && cleanEmail.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return false;
    }

    if (selectedTrades.length === 0) {
      setErrorMsg('Select at least one work trade for your enquiry.');
      return false;
    }

    return true;
  };

  const buildEnquiryText = (refCode?: string | null) => {
    const summaryLines = [
      `Client Enquiry for ${COMPANY_NAME}`,
      `Ref: ${refCode || submittedRef || 'New Enquiry'}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      location.trim() ? `Location: ${location.trim()}` : null,
      areaSqFt.trim() ? `Approx. Area: ${areaSqFt.trim()} sq.ft` : null,
      `Work Trades: ${selectedTrades.join(', ')}`,
      notes.trim() ? `Enquiry Details: ${notes.trim()}` : null,
    ].filter(Boolean);

    return summaryLines.join('\n');
  };

  const buildWhatsAppLink = (refCode?: string | null) => {
    return `https://wa.me/${CONTACT_NUMBERS[0].whatsapp}?text=${encodeURIComponent(
      buildEnquiryText(refCode)
    )}`;
  };

  const buildMailtoLink = (refCode?: string | null) => {
    const subject = `Project Enquiry — ${COMPANY_NAME} (${selectedTrades.slice(0, 2).join(', ')})`;
    return `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      buildEnquiryText(refCode)
    )}`;
  };

  const handleChannelClick =
    (channel: 'whatsapp' | 'email') =>
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!validateFields(channel)) {
        e.preventDefault();
        return;
      }

      const refCode = submittedRef || `RRB-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedRef(refCode);
      setSubmittedChannel(channel);
    };

  const handleNewEstimate = () => {
    setSubmittedRef(null);
    setSubmittedChannel(null);
    setName('');
    setPhone('');
    setEmail('');
    setLocation('');
    setAreaSqFt('');
    setNotes('');
    setErrorMsg('');
    onResetTrades();
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-[#0D0F13] text-white">
      <div id="estimate" className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Desks (All 3 Contact Numbers + Email) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#D4A64E] mb-2">
                Direct Project Desk
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                Speak directly with our project engineers.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
                Call, message on WhatsApp, or email our project desk for site inspection scheduling,
                material quotes, or turnkey construction planning.
              </p>
            </div>

            {/* 3 Contact Number Cards */}
            <div className="space-y-3">
              {CONTACT_NUMBERS.map((contact) => {
                const isCopied = copiedId === contact.id;
                return (
                  <div
                    key={contact.id}
                    className="bg-[#151820] border border-white/10 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-[#D4A64E] font-medium">{contact.label}</p>
                      <a
                        href={`tel:${contact.tel}`}
                        className="mt-1 inline-flex items-center gap-2 font-[var(--font-mono)] text-lg font-medium text-white hover:text-[#F0D794] transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#D4A64E] shrink-0" />
                        <span>{contact.display}</span>
                      </a>
                      <p className="mt-1 text-xs text-neutral-400">{contact.desk}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopyValue(contact.id, contact.display)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99B44]"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#D4A64E]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`tel:${contact.tel}`}
                        className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold text-[#0D0F13] bg-[#D4A64E] hover:bg-[#E5BA65] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E1A4]"
                      >
                        Call Now
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compact Crest Authenticity Seal */}
            <div className="pt-4 flex items-center gap-5 border-t border-white/10">
              <BrixonCrestLogo variant="plaque" className="w-16 h-auto shrink-0" />
              <div className="text-xs text-neutral-400 leading-relaxed">
                <p className="text-sm font-medium text-white">{COMPANY_NAME}</p>
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#E6C77A] hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>{COMPANY_EMAIL}</span>
                </a>
                <p className="mt-1">
                  Monday – Saturday · 08:00 AM – 07:30 PM IST
                </p>
                <p>On-site measurement &amp; itemized BOQ provided prior to mobilization.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Client Enquiry & Site Estimate Form */}
          <div className="lg:col-span-7 bg-[#F6F5F1] text-[#14161A] rounded-lg p-6 sm:p-9 border border-[#DEDAD2]">
            {submittedRef ? (
              <div className="py-6 space-y-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-md bg-[#14161A] text-[#D4A64E] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#8C6622]">
                      Enquiry Ready ({submittedChannel === 'email' ? 'Email' : 'WhatsApp'}) ·{' '}
                      <span className="font-[var(--font-mono)]">{submittedRef}</span>
                    </p>
                    <h3 className="mt-1 font-[var(--font-display)] text-2xl font-semibold text-[#14161A]">
                      Thank you, {name.trim()}. Your enquiry has been prepared.
                    </h3>
                  </div>
                </div>

                <div className="bg-white border border-[#DEDAD2] rounded-md p-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#ECEAE3] pb-2">
                    <span className="text-[#646872]">Phone Number</span>
                    <span className="font-[var(--font-mono)] font-medium tabular-nums">{phone.trim()}</span>
                  </div>
                  {email.trim() && (
                    <div className="flex justify-between gap-4 border-b border-[#ECEAE3] pb-2">
                      <span className="text-[#646872]">Your Email</span>
                      <span className="font-medium text-right">{email.trim()}</span>
                    </div>
                  )}
                  {location.trim() && (
                    <div className="flex justify-between gap-4 border-b border-[#ECEAE3] pb-2">
                      <span className="text-[#646872]">Project Site</span>
                      <span className="font-medium text-right">{location.trim()}</span>
                    </div>
                  )}
                  <div>
                    <span className="block text-[#646872] mb-1.5">Selected Work Titles</span>
                    <p className="font-medium text-[#14161A] leading-relaxed">
                      {selectedTrades.join(' · ')}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#4A4E57] leading-relaxed">
                  You can also send this enquiry directly via WhatsApp to{' '}
                  <span className="font-[var(--font-mono)] font-medium text-[#14161A] tabular-nums">
                    {CONTACT_NUMBERS[0].display}
                  </span>{' '}
                  or by email to{' '}
                  <span className="font-medium text-[#14161A]">{COMPANY_EMAIL}</span>.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppLink(submittedRef)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0D0F13] bg-[#D4A64E] hover:bg-[#C3953E] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enquiry on WhatsApp</span>
                  </a>

                  <a
                    href={buildMailtoLink(submittedRef)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#14161A] hover:bg-[#272B35] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 text-[#D4A64E]" />
                    <span>Enquiry via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyValue('enquiry-copy', buildEnquiryText(submittedRef))}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#14161A] bg-white hover:bg-[#ECEAE3] border border-[#DEDAD2] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedId === 'enquiry-copy' ? (
                      <>
                        <Check className="w-4 h-4 text-[#8C6622]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleNewEstimate}
                    className="px-4 py-3 text-sm font-medium text-[#4A4E57] hover:text-[#14161A] border border-[#DEDAD2] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="border-b border-[#DEDAD2] pb-4">
                  <h3 className="font-[var(--font-display)] text-2xl font-semibold text-[#14161A]">
                    Client Enquiry &amp; Site Estimate Form
                  </h3>
                  <p className="mt-1 text-sm text-[#4A4E57]">
                    Send your project enquiry directly via WhatsApp (
                    <span className="font-[var(--font-mono)] text-[#14161A] tabular-nums">
                      {CONTACT_NUMBERS[0].display}
                    </span>
                    ) or Email (<span className="text-[#14161A] font-medium">{COMPANY_EMAIL}</span>).
                  </p>
                </div>

                {/* Trade Multi-Select Checkboxes (All 8 exact work titles) */}
                <div>
                  <span className="block text-xs font-semibold text-[#14161A] mb-2.5">
                    Required Work Titles ({selectedTrades.length} selected)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {SERVICES.map((service) => {
                      const checked = selectedTrades.includes(service.title);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => onToggleTrade(service.title)}
                          aria-pressed={checked}
                          className={`flex items-center gap-2 px-3 py-2.5 text-xs font-medium rounded-md border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6622] ${
                            checked
                              ? 'bg-[#14161A] text-white border-[#14161A]'
                              : 'bg-white text-[#333740] border-[#D5D0C7] hover:border-[#8C6622]'
                          }`}
                        >
                          <span
                            className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center shrink-0 ${
                              checked
                                ? 'bg-[#D4A64E] border-[#D4A64E] text-[#0D0F13]'
                                : 'border-[#A8A39A]'
                            }`}
                          >
                            {checked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          </span>
                          <span className="truncate">{service.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="est-name" className="block text-xs font-semibold text-[#14161A] mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="est-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Karthik Sundaram"
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D5D0C7] rounded-md text-[#14161A] placeholder:text-[#8E929B] focus:outline-none focus:border-[#8C6622] focus:ring-1 focus:ring-[#8C6622]"
                    />
                  </div>

                  <div>
                    <label htmlFor="est-phone" className="block text-xs font-semibold text-[#14161A] mb-1.5">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="est-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98400 00000"
                      required
                      className="w-full px-3.5 py-2.5 text-sm font-[var(--font-mono)] bg-white border border-[#D5D0C7] rounded-md text-[#14161A] placeholder:text-[#8E929B] focus:outline-none focus:border-[#8C6622] focus:ring-1 focus:ring-[#8C6622]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="est-email" className="block text-xs font-semibold text-[#14161A] mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      id="est-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D5D0C7] rounded-md text-[#14161A] placeholder:text-[#8E929B] focus:outline-none focus:border-[#8C6622] focus:ring-1 focus:ring-[#8C6622]"
                    />
                  </div>

                  <div>
                    <label htmlFor="est-location" className="block text-xs font-semibold text-[#14161A] mb-1.5">
                      Site Location / City
                    </label>
                    <input
                      id="est-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Madurai / Chennai"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D5D0C7] rounded-md text-[#14161A] placeholder:text-[#8E929B] focus:outline-none focus:border-[#8C6622] focus:ring-1 focus:ring-[#8C6622]"
                    />
                  </div>

                  <div>
                    <label htmlFor="est-area" className="block text-xs font-semibold text-[#14161A] mb-1.5">
                      Approx. Area (sq.ft)
                    </label>
                    <input
                      id="est-area"
                      type="text"
                      value={areaSqFt}
                      onChange={(e) => setAreaSqFt(e.target.value)}
                      placeholder="e.g., 2,400"
                      className="w-full px-3.5 py-2.5 text-sm font-[var(--font-mono)] bg-white border border-[#D5D0C7] rounded-md text-[#14161A] placeholder:text-[#8E929B] focus:outline-none focus:border-[#8C6622] focus:ring-1 focus:ring-[#8C6622]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="est-notes" className="block text-xs font-semibold text-[#14161A] mb-1.5">
                    Enquiry Details (Optional)
                  </label>
                  <textarea
                    id="est-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share plot dimensions, terrace leakage area, gate width, or preferred timeline..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D5D0C7] rounded-md text-[#14161A] placeholder:text-[#8E929B] focus:outline-none focus:border-[#8C6622] focus:ring-1 focus:ring-[#8C6622]"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleChannelClick('whatsapp')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0D0F13] bg-[#D4A64E] hover:bg-[#C3953E] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161A]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enquiry via WhatsApp (+91 89730 32916)</span>
                  </a>

                  <a
                    href={buildMailtoLink()}
                    onClick={handleChannelClick('email')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#14161A] hover:bg-[#272B35] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6622]"
                  >
                    <Mail className="w-4 h-4 text-[#D4A64E]" />
                    <span>Enquiry via Email</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
