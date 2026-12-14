import React, { useState } from 'react';
import { Check, ArrowUpRight, Layers, ShieldCheck, Wrench } from 'lucide-react';
import {
  SERVICES,
  ServiceCategory,
  ServiceItem,
} from '../data/companyData';

interface ServicesSectionProps {
  selectedTradesForEstimate: string[];
  onToggleTradeForEstimate: (tradeTitle: string) => void;
  onProceedToEstimate: () => void;
}

const CATEGORIES: ServiceCategory[] = [
  'All Trades',
  'Structure & Shell',
  'MEP & Protection',
  'Exterior & Grounds',
];

const TradeBlueprintVisual: React.FC<{ variant: 'plumbing' | 'fencing'; title: string }> = ({
  variant,
  title,
}) => {
  if (variant === 'plumbing') {
    return (
      <div
        className="w-full h-full bg-[#131720] flex flex-col justify-between p-5 text-white"
        aria-label={`${title} technical manifold schematic`}
      >
        <div className="flex items-center justify-between text-[11px] font-[var(--font-mono)] text-[#D4A64E]">
          <span>MANIFOLD SCHEMATIC · 10 BAR</span>
          <span>CPVC / SWR</span>
        </div>
        <svg viewBox="0 0 320 130" fill="none" className="w-full h-auto my-2">
          <rect x="12" y="18" width="296" height="94" rx="2" stroke="#D4A64E" strokeOpacity="0.22" />
          {/* Pressurized horizontal supply headers */}
          <line x1="28" y1="45" x2="292" y2="45" stroke="#D4A64E" strokeWidth="3" />
          <line x1="28" y1="75" x2="292" y2="75" stroke="#94A3B8" strokeWidth="2.5" />
          {/* Vertical drop branches */}
          {[72, 128, 184, 240].map((x) => (
            <g key={x}>
              <line x1={x} y1="45" x2={x} y2="98" stroke="#D4A64E" strokeWidth="1.8" />
              <circle cx={x} cy="45" r="4" fill="#131720" stroke="#F0D794" strokeWidth="1.8" />
              <rect x={x - 6} y="61" width="12" height="6" fill="#C99B44" />
            </g>
          ))}
          {/* Pressure gauge dial */}
          <circle cx="42" cy="45" r="9" fill="#0D0F13" stroke="#F0D794" strokeWidth="1.5" />
          <line x1="42" y1="45" x2="47" y2="40" stroke="#F0D794" strokeWidth="1.5" />
        </svg>
        <div className="flex items-center justify-between text-[11px] text-neutral-400">
          <span>Zone-Isolated Hot &amp; Cold Lines</span>
          <span className="font-[var(--font-mono)]">SDR-11</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full bg-[#15181E] flex flex-col justify-between p-5 text-white"
      aria-label={`${title} perimeter elevation blueprint`}
    >
      <div className="flex items-center justify-between text-[11px] font-[var(--font-mono)] text-[#D4A64E]">
        <span>PERIMETER ELEVATION · 2100 MM</span>
        <span>GI + RCC PLINTH</span>
      </div>
      <svg viewBox="0 0 320 130" fill="none" className="w-full h-auto my-2">
        {/* Concrete plinth base */}
        <rect x="16" y="92" width="288" height="22" fill="#232832" stroke="#D4A64E" strokeOpacity="0.4" />
        {/* Vertical anchor posts */}
        {[28, 118, 208, 292].map((x) => (
          <g key={x}>
            <rect x={x - 3} y="24" width="6" height="68" fill="#D4A64E" />
            <rect x={x - 5} y="20" width="10" height="4" fill="#F0D794" />
          </g>
        ))}
        {/* Horizontal privacy/security rails */}
        {[34, 48, 62, 76].map((y) => (
          <line key={y} x1="28" y1={y} x2="292" y2={y} stroke="#CBD5E1" strokeOpacity="0.7" strokeWidth="2.2" />
        ))}
        {/* Dimension callout line */}
        <line x1="118" y1="14" x2="208" y2="14" stroke="#D4A64E" strokeOpacity="0.65" strokeWidth="1" strokeDasharray="3 3" />
      </svg>
      <div className="flex items-center justify-between text-[11px] text-neutral-400">
        <span>Deep-Anchored Steel Posts &amp; Plinth</span>
        <span className="font-[var(--font-mono)]">POWDER COAT</span>
      </div>
    </div>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedTradesForEstimate,
  onToggleTradeForEstimate,
  onProceedToEstimate,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All Trades');
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredServices =
    activeCategory === 'All Trades'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  const inspectedService: ServiceItem =
    SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];

  const handleCategoryChange = (cat: ServiceCategory) => {
    setActiveCategory(cat);
    const nextList = cat === 'All Trades' ? SERVICES : SERVICES.filter((s) => s.category === cat);
    if (nextList.length > 0 && !nextList.some((s) => s.id === activeServiceId)) {
      setActiveServiceId(nextList[0].id);
    }
  };

  return (
    <section id="services" className="py-20 lg:py-24 bg-[#F6F5F1] text-[#14161A]">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Header + Interactive Filter Segmented Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DEDAD2]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6622] mb-2">
              Complete Trade Capabilities
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold tracking-tight text-[#14161A] text-balance">
              Eight specialized trades executed with unified supervision.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by trade category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EAE7DF] rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6622] ${
                    isActive
                      ? 'bg-[#14161A] text-white shadow-xs'
                      : 'text-[#4A4E57] hover:text-[#14161A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Bento Grid + Sticky Technical Specification Drawer */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Asymmetric Bento Cards Grid (Left 7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {filteredServices.map((service) => {
              const isInspected = service.id === inspectedService.id;
              const isAdded = selectedTradesForEstimate.includes(service.title);
              const imgFailed = failedImages[service.id];
              const useWideSpan =
                activeCategory === 'All Trades' && service.featuredSpan ? 'sm:col-span-2' : '';

              return (
                <article
                  key={service.id}
                  onClick={() => setActiveServiceId(service.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveServiceId(service.id);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isInspected}
                  className={`${useWideSpan} group bg-white border rounded-lg overflow-hidden transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6622] ${
                    isInspected
                      ? 'border-[#B58938] ring-1 ring-[#B58938]'
                      : 'border-[#DEDAD2] hover:border-[#A8A39A]'
                  }`}
                >
                  {/* Visual Media Slot (4:3 / 16:9 ratio or bespoke SVG schematic) */}
                  <div
                    className={`relative overflow-hidden bg-[#15181E] ${
                      useWideSpan ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    {service.image && !imgFailed ? (
                      <img
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    ) : service.blueprintVariant ? (
                      <TradeBlueprintVisual
                        variant={service.blueprintVariant}
                        title={service.title}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#1C2028] to-[#0D0F13] flex items-center justify-center p-6">
                        <span className="font-[var(--font-display)] text-xl text-[#D4A64E]">
                          {service.title}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Clean Card Copy (Zero Pill Sandwiches) */}
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3 text-xs text-[#646872] mb-2">
                      <span>
                        {service.category}
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="font-[var(--font-mono)] tabular-nums">
                          {service.typicalTimeline}
                        </span>
                      </span>
                      {isAdded && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8C6622]">
                          <Check className="w-3.5 h-3.5" />
                          <span>In Estimate</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#14161A] group-hover:text-[#8C6622] transition-colors">
                      {service.index}. {service.title}
                    </h3>

                    <p className="mt-2 text-sm text-[#4A4E57] leading-relaxed">
                      {service.shortSummary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Technical Specification Inspector (Right 5 cols) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-[#0D0F13] text-white border border-[#272B35] rounded-lg p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <p className="text-xs font-medium text-[#D4A64E]">
                  Trade Specification · {inspectedService.category}
                </p>
                <h3 className="mt-1 font-[var(--font-display)] text-2xl font-semibold text-white">
                  {inspectedService.index}. {inspectedService.title}
                </h3>
              </div>
              <span className="font-[var(--font-mono)] text-xs text-neutral-400 tabular-nums shrink-0">
                {inspectedService.index} / 08
              </span>
            </div>

            <p className="mt-5 text-sm text-neutral-300 leading-relaxed">
              {inspectedService.shortSummary}
            </p>

            {/* Deliverables List */}
            <div className="mt-6">
              <h4 className="text-xs font-semibold tracking-wide text-neutral-400 mb-3 flex items-center gap-2">
                <Wrench className="w-3.5 h-3.5 text-[#D4A64E]" />
                <span>Scope Deliverables</span>
              </h4>
              <ul className="space-y-2.5">
                {inspectedService.deliverables.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm text-neutral-200">
                    <Check className="w-4 h-4 text-[#D4A64E] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Material & Schedule Metadata */}
            <div className="mt-6 pt-5 border-t border-white/10 space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-[#D4A64E] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-neutral-400">Material Standard</span>
                  <span className="text-neutral-200 font-medium">{inspectedService.materialSpec}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#D4A64E] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-neutral-400">Typical Execution Window</span>
                  <span className="text-neutral-200 font-[var(--font-mono)] tabular-nums">
                    {inspectedService.typicalTimeline}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-7 pt-5 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onToggleTradeForEstimate(inspectedService.title)}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E1A4] ${
                  selectedTradesForEstimate.includes(inspectedService.title)
                    ? 'bg-white/15 text-[#E6C77A] border border-[#D4A64E]/50 hover:bg-white/20'
                    : 'bg-[#D4A64E] text-[#0D0F13] hover:bg-[#E5BA65]'
                }`}
              >
                {selectedTradesForEstimate.includes(inspectedService.title) ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Selected for Estimate</span>
                  </>
                ) : (
                  <span>Include in Estimate</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!selectedTradesForEstimate.includes(inspectedService.title)) {
                    onToggleTradeForEstimate(inspectedService.title);
                  }
                  onProceedToEstimate();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-medium text-neutral-200 hover:text-white border border-white/20 hover:border-white/40 rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99B44]"
              >
                <span>Request Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
