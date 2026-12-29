'use client';

import { MessageCircle, ArrowRight } from 'lucide-react';
import { CONTACT } from '../data/verticals';
import Reveal from './reveal';

export default function FinalCTA({ productUrl, verticalName }: { productUrl: string; verticalName: string }) {
  return (
    <section className="bg-emerald-600 py-16 text-white md:py-24">
      <div className="container text-center">
        <Reveal>
          <h2 className="mx-auto mb-4 max-w-3xl text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Ready to Replace Office Visits with Live Video Follow-Ups?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-white/90">
            Join 500+ wellness practices already using eWellness.win to reduce no-shows, 
            increase client retention, and scale their coaching business seamlessly.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-emerald-600 shadow-lg transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp to Get Started{' '}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}