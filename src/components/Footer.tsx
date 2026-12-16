import React from 'react';
import { BrixonCrestLogo } from './BrixonCrestLogo';
import { COMPANY_EMAIL, COMPANY_NAME, SERVICES } from '../data/companyData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#090B0E] text-neutral-400 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Crest & Wordmark */}
          <div className="md:col-span-7 flex items-start gap-5">
            <BrixonCrestLogo variant="plaque" className="w-20 h-auto shrink-0" />
            <div>
              <p className="font-[var(--font-display)] text-xl font-semibold text-white">
                {COMPANY_NAME}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-md">
                Integrated civil construction, waterproofing, architectural grill fabrication,
                painting, plumbing, electrical, house fencing, and turf making under one crest.
              </p>
              <p className="mt-3 text-xs">
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="text-[#E6C77A] hover:text-white transition-colors"
                >
                  {COMPANY_EMAIL}
                </a>
              </p>
            </div>
          </div>

          {/* Work Titles Directory */}
          <div className="md:col-span-5">
            <h4 className="text-xs font-semibold tracking-wide text-white mb-3">
              Work Titles
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-[#E6C77A] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
          </p>
          <nav aria-label="Footer Navigation" className="flex items-center gap-6">
            <a href="#services" className="hover:text-neutral-300 transition-colors">
              Services
            </a>
            <a href="#craftsmanship" className="hover:text-neutral-300 transition-colors">
              Craftsmanship
            </a>
            <a href="#feedback" className="hover:text-neutral-300 transition-colors">
              Feedback
            </a>
            <a href="#contact" className="hover:text-neutral-300 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
