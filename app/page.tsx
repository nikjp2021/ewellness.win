'use client';

import { useState } from 'react';
import { VERTICALS, PRODUCT_URL } from '../data/verticals';
import Navbar from '../components/navbar';
import Hero from '../components/hero';
import VerticalSelector from '../components/vertical-selector';
import InteractiveDeck from '../components/interactive-deck';
import Portals from '../components/portals';
import Features from '../components/features';
import Testimonials from '../components/testimonials';
import StackComparison from '../components/stack-comparison';
import FAQ from '../components/faq';
import FinalCTA from '../components/final-cta';
import Footer from '../components/footer';

export default function HomePage() {
  const [activeVertical, setActiveVertical] = useState(VERTICALS[0]!.id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const active = VERTICALS.find((v) => v.id === activeVertical) ?? VERTICALS[0]!;

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        activeVertical={activeVertical}
        onVerticalChange={setActiveVertical}
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuToggle={setMobileMenuOpen}
      />

      <main>
        <Hero
          activeVertical={activeVertical}
          onVerticalChange={setActiveVertical}
          onCTAClick={() => {
            document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <VerticalSelector
          verticals={VERTICALS}
          activeVertical={activeVertical}
          onSelect={setActiveVertical}
        />

        <InteractiveDeck vertical={active} />

        <Portals />

        <Features />

        <Testimonials />

        <StackComparison />

        <FAQ />
      </main>

      <div id="demo" className="scroll-mt-20">
        <FinalCTA productUrl={PRODUCT_URL} verticalName={active.name} />
      </div>

      <Footer />
    </div>
  );
}
