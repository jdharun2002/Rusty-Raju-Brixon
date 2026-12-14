import React, { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { BrixonCrestLogo } from './BrixonCrestLogo';
import { COMPANY_NAME, CONTACT_NUMBERS } from '../data/companyData';

interface HeroSectionProps {
  onRequestEstimate: () => void;
}

const PROOF_METRICS = [
  { value: '25', label: 'Core Building & Home Trades' },
  { value: '03', label: 'Direct Project Desk Lines' },
  { value: '100%', label: 'In-House Coordinated Delivery' },
  { value: '20 Years', label: 'Field Experience' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onRequestEstimate }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="relative bg-[#0D0F13] text-white overflow-hidden">
      {/* Architectural backdrop photo with measured dark contrast scrim */}
      <div className="absolute inset-0">
        {!heroImgFailed ? (
          <img
            src="/src/assets/images/hero_building_construction_1797277339045.jpg"
            alt="Precision modern brick and reinforced concrete building construction by Rusty-Raju-Brixon"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="w-full h-full object-cover object-center opacity-45"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#171B22] via-[#0D0F13] to-[#12151C]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D0F13]/95 via-[#0D0F13]/82 to-[#0D0F13]/72"
        />
      </div>

      {/* Main Split Content */}
      <div className="relative max-w-[1280px] mx-auto px-6 pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Value Proposition & Action */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4A64E] mb-4">
              <span>{COMPANY_NAME}</span>
              <span aria-hidden="true" className="mx-2 text-neutral-500">·</span>
              <span className="text-neutral-300">Civil, MEP, Metalwork &amp; Grounds</span>
            </p>

            <h1
              className="font-[var(--font-display)] font-semibold tracking-tight text-white text-balance leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.75rem)' }}
            >
              Enduring structures built, sealed, wired, and landscaped under one crest.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-[60ch]">
              From reinforced building construction and crystalline water proofing to custom grill work,
              interior painting, concealed plumbing, electrical systems, house fencing, and turf making—one
              accountable crew executes every phase on schedule.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestEstimate}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0D0F13] bg-[#D4A64E] hover:bg-[#E5BA65] active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E1A4]"
              >
                <span>Schedule Site Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${CONTACT_NUMBERS[0].tel}`}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 text-sm font-medium text-white border border-white/25 hover:border-[#D4A64E] hover:text-[#F0D794] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99B44]"
              >
                <Phone className="w-4 h-4 text-[#D4A64E]" />
                <span className="font-[var(--font-mono)] tabular-nums">{CONTACT_NUMBERS[0].display}</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-400">
              <span>Residential &amp; Commercial Projects</span>
              <span aria-hidden="true">·</span>
              <span>On-Site Measurement &amp; Itemized BOQ</span>
              <span aria-hidden="true">·</span>
              <span>Single-Point Supervision</span>
            </div>
          </div>

          {/* Right Column: Bespoke Rolls-Royce-Inspired Vertical Crest Showcase */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-sm bg-[#12151C]/90 border border-[#C99B44]/30 rounded-lg p-8 flex flex-col items-center text-center">
              <BrixonCrestLogo variant="plaque" className="w-40 sm:w-44 h-auto drop-shadow-2xl" />

              <div className="mt-6 w-full pt-5 border-t border-white/10">
                <p className="text-xs font-medium tracking-wide text-neutral-400 mb-3">
                  Direct Project Lines
                </p>
                <div className="space-y-1.5">
                  {CONTACT_NUMBERS.map((num) => (
                    <a
                      key={num.id}
                      href={`tel:${num.tel}`}
                      className="flex items-center justify-between text-xs py-1 px-2 rounded hover:bg-white/5 transition-colors group"
                    >
                      <span className="text-neutral-400 group-hover:text-neutral-200 truncate pr-3">
                        {num.label}
                      </span>
                      <span className="font-[var(--font-mono)] tabular-nums text-[#E6C77A] whitespace-nowrap shrink-0">
                        {num.display}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-14 pt-8 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {PROOF_METRICS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-semibold text-[#E6C77A] tabular-nums">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-neutral-300 leading-snug">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
