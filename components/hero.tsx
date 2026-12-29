'use client';

import { ArrowRight, CheckCircle2, PlayCircle } from 'lucide-react';
import { CONTACT, VERTICALS } from '../data/verticals';

interface HeroProps {
  activeVertical: string;
  onCTAClick: () => void;
  onVerticalChange?: (id: string) => void;
}

export default function Hero({ activeVertical, onCTAClick, onVerticalChange }: HeroProps) {
  const vertical = VERTICALS.find((v) => v.id === activeVertical) ?? VERTICALS[0]!;

  return (
    <section className="relative pt-16">
      <div className="bg-gradient-to-b from-background to-emerald-50/30">
        <div className="container grid grid-cols-1 items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
          {/* Primary CTA - Left Column */}
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
              Transform Client Care · Reduce No-Shows · Boost Revenue
            </p>
            
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
              Cut Office Visit Costs by 80%{' '}
              <span className="text-emerald-600">with Live Video Wellness Follow-Ups</span>
            </h1>
            
            <p className="max-w-prose text-lg text-muted-foreground">
              Replace in-office check-ins with Google Meet video calls. Every session is automatically 
              recorded into the client account, with daily habit tracking and personalized wellness plans 
              for each of your 7 specialty editions.
            </p>

            {/* Single Primary CTA */}
            <div className="pt-2">
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                Chat on WhatsApp to Get Started{' '}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <ul className="space-y-3 text-muted-foreground">
              {[
                'No credit card required · Cancel anytime',
                'Start with clients in minutes · No tech setup',
                'Trusted by 500+ wellness practices nationwide',
                'Works with your existing brand · White-labeled',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Preview - Right Column */}
          <div className="relative">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border shadow-2xl">
              <img
                src={vertical.image}
                alt={vertical.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-5 pt-12 text-white">
                <p className="text-sm font-semibold uppercase tracking-wider">
                  {vertical.category}
                </p>
                <p className="text-xl font-bold">{vertical.name}</p>
                <p className="text-sm text-white/85">{vertical.blurb}</p>
              </div>
            </div>
            
            {/* Module badge removed - was clutter */}
          </div>
        </div>
      </div>
    </section>
  );
}