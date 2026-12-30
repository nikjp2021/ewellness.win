'use client';

import { ArrowRight } from 'lucide-react';
import WhatsAppIcon from './whatsapp-icon';
import { CONTACT, VERTICALS } from '../data/verticals';
import Reveal from './reveal';

export default function FinalCTA({ productUrl, verticalName }: { productUrl: string; verticalName: string }) {
  const bg = VERTICALS[0]!;

  return (
    <section className="relative overflow-hidden py-16 text-white md:py-24">
      <img
        src={bg.image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-emerald-700/92 via-emerald-800/88 to-teal-900/90" />

      <div className="container relative text-center">
        <Reveal>
          <h2 className="mx-auto mb-4 max-w-3xl text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Ready to Replace Office Visits with Live Video Follow-Ups?
          </h2>
          <p className="mx-auto mb-6 max-w-2xl text-white/90">
            Join 500+ wellness practices already using eWellness.win to reduce no-shows,
            increase client retention, and scale their coaching business seamlessly.
          </p>
          <ul className="mb-8 flex flex-wrap items-center justify-center gap-2" aria-label="Built for">
            {['Coaches', 'Clinics & therapists', 'Fitness trainers', 'Yoga & breathwork studios', 'Nutritionists', 'Consultants'].map((label) => (
              <li key={label} className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur">
                {label}
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-emerald-600 shadow-lg transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp to Get Started{' '}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
            >
              Try the live demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
