'use client';

import { ArrowRight, Mail } from 'lucide-react';
import { CONTACT } from '../data/verticals';
import Reveal from './reveal';

export default function FinalCTA({ productUrl, verticalName }: { productUrl: string; verticalName: string }) {
  return (
    <section className="bg-primary py-16 text-white md:py-24">
      <div className="container text-center">
        <Reveal>
          <h2 className="mx-auto mb-4 max-w-3xl text-3xl font-extrabold tracking-tight md:text-4xl">
            Step Straight Into {verticalName} in Under 60 Seconds
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-white/85">
            Test the live Client portal, browse the vertical-matched Storefront, try the Wellness Coach workflow,
            or open Admin to flip individual modules ON/OFF. No credit card required.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={productUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary shadow-lg transition-colors hover:bg-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
            >
              Try eWellness.win Live
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Book a White-Label Setup Call
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
