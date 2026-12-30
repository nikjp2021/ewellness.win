'use client';

import { ArrowRight, UserRoundPlus } from 'lucide-react';
import WhatsAppIcon from './whatsapp-icon';
import { CONTACT, type Vertical } from '../data/verticals';
import Reveal from './reveal';

interface VerticalSelectorProps {
  verticals: Vertical[];
  activeVertical: string;
  onSelect: (vertical: string) => void;
}

export default function VerticalSelector({ verticals, activeVertical, onSelect }: VerticalSelectorProps) {
  const goToDeck = (id: string) => {
    onSelect(id);
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="editions" className="scroll-mt-20 bg-accent/10 py-16 md:py-24">
      <div className="container">
        <Reveal>
          <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-primary">
            The eWellness.win Series · Powered by Nexus Wellness OS · 6-Slide Walkthrough
          </p>
          <h2 className="mx-auto mb-4 max-w-3xl text-center text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            Start with the closest match — the record underneath is the same
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-muted-foreground">
            Every edition runs on one idea: a personal record per client plus ongoing video consultations.
            Language, modules and storefront offerings adapt to your practice — from coaching and clinics
            to fitness, studios and nutrition, with Ayurveda &amp; therapy centres covered by Roots.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {verticals.map((v, i) => {
            const active = v.id === activeVertical;
            return (
              <Reveal key={v.id} delay={(i % 3) * 0.08}>
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    active ? 'border-primary ring-2 ring-primary/30' : 'border-border'
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={v.image}
                      alt={v.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-3 top-3 rounded-full bg-slate-950/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                      {v.modules}/13 modules
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: v.accent }}>
                      {v.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-foreground">{v.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{v.blurb}</p>
                    <p className="mt-2 flex-1 text-xs font-medium uppercase tracking-wide text-muted-foreground/80">For {v.audience}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">{v.domain}</span>
                      <button
                        type="button"
                        onClick={() => goToDeck(v.id)}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Explore the ${v.name} 6-slide deck`}
                      >
                        {active ? 'Viewing 6-slide deck' : 'Explore deck'}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* Fills the grid after Roots — "your practice" tile */}
          <Reveal delay={0.08}>
            <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-800 p-6 text-white shadow-sm">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                  <UserRoundPlus className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-bold">Don&apos;t see your exact practice?</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  If you keep a personal record for each client and meet them on an ongoing basis,
                  this is built for you. Pick the closest edition, then rename tabs and toggle
                  modules under your own brand and domain.
                </p>
              </div>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-emerald-700 shadow transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp — find your edition
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
