/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { CraftsmanshipAndProjects } from './components/CraftsmanshipAndProjects';
import { FeedbackSection } from './components/FeedbackSection';
import { ContactEstimateSection } from './components/ContactEstimateSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedTrades, setSelectedTrades] = useState<string[]>(['Building Construction']);

  const handleToggleTrade = (tradeTitle: string) => {
    setSelectedTrades((prev) =>
      prev.includes(tradeTitle)
        ? prev.filter((item) => item !== tradeTitle)
        : [...prev, tradeTitle]
    );
  };

  const scrollToEstimate = () => {
    const el = document.getElementById('estimate');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F1] text-[#14161A]">
      <Navbar onRequestEstimate={scrollToEstimate} />

      <main className="flex-1">
        <HeroSection onRequestEstimate={scrollToEstimate} />

        <ServicesSection
          selectedTradesForEstimate={selectedTrades}
          onToggleTradeForEstimate={handleToggleTrade}
          onProceedToEstimate={scrollToEstimate}
        />

        <CraftsmanshipAndProjects />

        <FeedbackSection />

        <ContactEstimateSection
          selectedTrades={selectedTrades}
          onToggleTrade={handleToggleTrade}
          onResetTrades={() => setSelectedTrades(['Building Construction'])}
        />
      </main>

      <Footer />
    </div>
  );
}
