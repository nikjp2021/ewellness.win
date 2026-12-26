'use client';

import { ArrowRight } from 'lucide-react';
import type { Vertical } from '../data/verticals';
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
            Seven Specialized Editions Built for Live Video Follow-Ups, Storefronts &amp; Everyday Wins
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-muted-foreground">
            Select any <span className="font-medium text-foreground">*.ewellness.win</span> edition below to flip
            through its 6-page story deck: how practitioners replace costly office follow-ups with online video
            calls, publish vertical-matched storefront offerings, and delegate tasks between sessions.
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
                    <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                      {v.modules}/13 modules
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: v.accent }}>
                      {v.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-foreground">{v.name}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground">{v.blurb}</p>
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
        </div>
      </div>
    </section>
  );
}
