import React from 'react';
import { EXECUTION_PILLARS } from '../data/companyData';

export const CraftsmanshipAndProjects: React.FC = () => {
  return (
    <section id="craftsmanship" className="py-20 bg-[#ECEAE3] border-y border-[#DCD7CD] text-[#14161A]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#8C6622] mb-2">
            Execution Standard
          </p>
          <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
            One accountable crew from footing concrete to exterior turf.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EXECUTION_PILLARS.map((pillar) => (
            <div
              key={pillar.step}
              className="bg-[#F6F5F1] border border-[#DCD7CD] rounded-lg p-7"
            >
              <span className="font-[var(--font-mono)] text-xs font-medium text-[#8C6622] tabular-nums">
                Phase {pillar.step}
              </span>
              <h3 className="mt-3 font-[var(--font-display)] text-xl font-semibold text-[#14161A]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm text-[#4A4E57] leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
