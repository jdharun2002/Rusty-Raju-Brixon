import React, { useState } from 'react';
import { AlertCircle, Check, Copy, MessageSquare, Star } from 'lucide-react';
import { COMPANY_NAME, SERVICES } from '../data/companyData';

const WHATSAPP_FEEDBACK_NUMBER = '918973032916';
const WHATSAPP_FEEDBACK_DISPLAY = '+91 89730 32916';

export const FeedbackSection: React.FC = () => {
  const [clientName, setClientName] = useState('');
  const [siteLocation, setSiteLocation] = useState('');
  const [workTrade, setWorkTrade] = useState(SERVICES[0].title);
  const [rating, setRating] = useState<number>(5);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [sentToWhatsApp, setSentToWhatsApp] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const buildFeedbackText = () => {
    const lines = [
      `Client Feedback for ${COMPANY_NAME}`,
      `Name: ${clientName.trim()}`,
      siteLocation.trim() ? `Location: ${siteLocation.trim()}` : null,
      `Work Trade: ${workTrade}`,
      `Rating: ${rating} / 5`,
      `Feedback: ${message.trim()}`,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const whatsAppUrl = `https://wa.me/${WHATSAPP_FEEDBACK_NUMBER}?text=${encodeURIComponent(
    buildFeedbackText()
  )}`;

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setErrorMsg('');

    if (clientName.trim().length < 2) {
      e.preventDefault();
      setErrorMsg('Please enter your name before sending feedback.');
      return;
    }

    if (message.trim().length < 5) {
      e.preventDefault();
      setErrorMsg('Please write a brief feedback message.');
      return;
    }

    setSentToWhatsApp(true);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(buildFeedbackText());
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  const handleReset = () => {
    setClientName('');
    setSiteLocation('');
    setWorkTrade(SERVICES[0].title);
    setRating(5);
    setMessage('');
    setErrorMsg('');
    setSentToWhatsApp(false);
    setCopiedMessage(false);
  };

  return (
    <section
      id="feedback"
      className="py-20 bg-[#F6F5F1] text-[#14161A]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct WhatsApp Feedback Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#8C6622] mb-2">
                Client Feedback
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold tracking-tight text-[#14161A] text-balance">
                Send your feedback straight to our WhatsApp desk.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4A4E57] leading-relaxed">
                Completed a build, waterproofing coat, grill installation, or turf project with us?
                Share your review or site follow-up directly with Raju on WhatsApp.
              </p>
            </div>

            <div className="bg-[#F6F5F1] border border-[#D5D0C7] rounded-lg p-5 space-y-2">
              <p className="text-xs font-medium text-[#8C6622]">
                Direct WhatsApp Feedback Line
              </p>
              <p className="font-[var(--font-mono)] text-lg font-medium text-[#14161A] tabular-nums">
                {WHATSAPP_FEEDBACK_DISPLAY}
              </p>
              <p className="text-xs text-[#4A4E57]">
                Raju · Owner &amp; Engineer · Instant WhatsApp delivery
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Feedback Form */}
          <div className="lg:col-span-7 bg-white border border-[#DEDAD2] rounded-lg p-6 sm:p-8">
            <div className="border-b border-[#ECEAE3] pb-4 mb-6">
              <h3 className="font-[var(--font-display)] text-2xl font-semibold text-[#14161A]">
                Client Feedback Form
              </h3>
              <p className="mt-1 text-sm text-[#4A4E57]">
                Your message opens pre-filled in WhatsApp for one-tap delivery to{' '}
                <span className="font-[var(--font-mono)] text-[#14161A] tabular-nums">
                  {WHATSAPP_FEEDBACK_DISPLAY}
                </span>
                .
              </p>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="fb-name"
                    className="block text-xs font-semibold text-[#14161A] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g., Arjun Prakash"
                    required
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F5F1] border border-[#D5D0C7] rounded-md text-[#14161A] placeholder:text-[#8E929B] focus:outline-none focus:border-[#8C6622] focus:ring-1 focus:ring-[#8C6622]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="fb-location"
                    className="block text-xs font-semibold text-[#14161A] mb-1.5"
                  >
                    Site Location (Optional)
                  </label>
                  <input
                    id="fb-location"
                    type="text"
                    value={siteLocation}
                    onChange={(e) => setSiteLocation(e.target.value)}
                    placeholder="e.g., Madurai / Chennai"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F5F1] border border-[#D5D0C7] rounded-md text-[#14161A] placeholder:text-[#8E929B] focus:outline-none focus:border-[#8C6622] focus:ring-1 focus:ring-[#8C6622]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label
                    htmlFor="fb-trade"
                    className="block text-xs font-semibold text-[#14161A] mb-1.5"
                  >
                    Work Trade
                  </label>
                  <select
                    id="fb-trade"
                    value={workTrade}
                    onChange={(e) => setWorkTrade(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F5F1] border border-[#D5D0C7] rounded-md text-[#14161A] focus:outline-none focus:border-[#8C6622] focus:ring-1 focus:ring-[#8C6622]"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Multiple / Turnkey Project">
                      Multiple / Turnkey Project
                    </option>
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#14161A] mb-1.5">
                    Workmanship Rating ({rating} / 5)
                  </span>
                  <div
                    role="group"
                    aria-label="Select rating out of 5 stars"
                    className="flex items-center gap-1.5"
                  >
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = star <= rating;
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          aria-label={`${star} out of 5 stars`}
                          aria-pressed={rating === star}
                          className={`w-10 h-10 rounded-md border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6622] ${
                            active
                              ? 'bg-[#14161A] border-[#14161A] text-[#D4A64E]'
                              : 'bg-[#F6F5F1] border-[#D5D0C7] text-[#8E929B] hover:border-[#8C6622]'
                          }`}
                        >
                          <Star
                            className="w-4 h-4"
                            fill={active ? 'currentColor' : 'none'}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="fb-message"
                  className="block text-xs font-semibold text-[#14161A] mb-1.5"
                >
                  Your Feedback
                </label>
                <textarea
                  id="fb-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share how our work quality, finishing, or crew coordination performed on your site..."
                  required
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F6F5F1] border border-[#D5D0C7] rounded-md text-[#14161A] placeholder:text-[#8E929B] focus:outline-none focus:border-[#8C6622] focus:ring-1 focus:ring-[#8C6622]"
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

              {sentToWhatsApp && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#14161A] bg-[#F6F5F1] border border-[#C99B44]/50 rounded-md px-4 py-3">
                  <div className="flex items-center gap-2 font-medium">
                    <Check className="w-4 h-4 text-[#8C6622] shrink-0" />
                    <span>
                      WhatsApp message ready for {WHATSAPP_FEEDBACK_DISPLAY}.
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyText}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-white border border-[#D5D0C7] rounded hover:border-[#8C6622] cursor-pointer whitespace-nowrap"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#8C6622]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Text</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-2.5 py-1.5 text-xs font-medium text-[#4A4E57] hover:text-[#14161A] cursor-pointer whitespace-nowrap"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              )}

              <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0D0F13] bg-[#D4A64E] hover:bg-[#C3953E] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161A]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Feedback on WhatsApp</span>
                </a>

                <span className="text-xs text-[#646872] font-[var(--font-mono)] tabular-nums">
                  To: {WHATSAPP_FEEDBACK_DISPLAY}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
