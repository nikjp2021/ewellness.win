'use client';

import { FEATURES } from '../data/verticals';
import FeatureCard from './feature-card';

export default function Features() {
  return (
    <section id="storefront" className="py-16 md:py-24 bg-accent/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Powered by Purpose-Built Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built for holistic wellness professionals, not just tech teams
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}