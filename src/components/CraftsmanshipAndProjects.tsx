import React from 'react';
import { EXECUTION_PILLARS, PROJECT_CASE_STUDIES } from '../data/companyData';

export const CraftsmanshipAndProjects: React.FC = () => {
  return (
    <>
      {/* Section 3: Coordinated Execution Standard */}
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

      {/* Section 4: Proof of Execution / Completed Works */}
      <section id="projects" className="py-20 lg:py-24 bg-[#F6F5F1] text-[#14161A]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DEDAD2]">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#8C6622] mb-2">
                Completed Works
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
                Measured site outcomes across civil, MEP, and perimeter trades.
              </h2>
            </div>
            <p className="text-sm text-[#4A4E57] max-w-sm">
              Every project combines verified material grades, pressure-tested utilities, and clean site handover.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROJECT_CASE_STUDIES.map((project) => (
              <article
                key={project.id}
                className="bg-white border border-[#DEDAD2] rounded-lg p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-[#646872] mb-3">
                    <span>{project.index}</span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>{project.location}</span>
                  </div>

                  <h3 className="font-[var(--font-display)] text-2xl font-semibold text-[#14161A]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#4A4E57] leading-relaxed">
                    {project.outcomeSummary}
                  </p>

                  <p className="mt-4 text-xs text-[#646872] leading-relaxed">
                    <span className="font-medium text-[#14161A]">Trades delivered: </span>
                    {project.tradesIncluded.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#ECEAE3] grid grid-cols-2 gap-4">
                  <div>
                    <span className="block text-[11px] text-[#646872]">Executed Scope</span>
                    <span className="font-[var(--font-mono)] text-base font-medium text-[#14161A] tabular-nums">
                      {project.areaMetric}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#646872]">Completion Time</span>
                    <span className="font-[var(--font-mono)] text-base font-medium text-[#14161A] tabular-nums">
                      {project.durationMetric}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
