'use client';

import { ArrowRight, CheckCircle2, Video } from 'lucide-react';
import { CONTACT, VERTICALS } from '../data/verticals';

interface HeroProps {
  activeVertical: string;
  onCTAClick: () => void;
  onVerticalChange?: (id: string) => void;
}

export default function Hero({ activeVertical, onCTAClick, onVerticalChange }: HeroProps) {
  const vertical = VERTICALS.find((v) => v.id === activeVertical) ?? VERTICALS[0]!;

  return (
    <section className="relative overflow-hidden pt-16">
      <div className="relative bg-gradient-to-b from-background via-emerald-50/40 to-background">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-teal-100/70 blur-3xl" />

        <div className="container relative grid grid-cols-1 items-center gap-12 py-14 md:py-20 lg:grid-cols-2">
          {/* Primary CTA - Left Column */}
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-emerald-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              One record · Ongoing consultations · Any practice
            </p>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
              One record per client.{' '}
              <span className="text-emerald-600">Every consultation on video.</span>
            </h1>

            <p className="max-w-prose text-lg text-muted-foreground">
              Built for any business that runs on a personal record and ongoing 1:1 consultations —
              coaches, clinics, studios, trainers, nutritionists and consultants. Every video session
              is recorded straight into the client&apos;s account, with tasks and plans in between calls.
            </p>

            {/* Single Primary CTA */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                Chat on WhatsApp to Get Started{' '}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onCTAClick}
                className="inline-flex min-h-12 items-center justify-center rounded-md border-2 border-emerald-600/30 bg-white/70 px-6 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                See how it works
              </button>
            </div>

            <ul className="space-y-3 text-muted-foreground">
              {[
                'Cut office-visit costs by up to 80% · No commute for clients',
                'Start in minutes · No credit card, cancel anytime',
                'Trusted by 500+ practices — from solo coaches to multi-coach clinics',
                'Your brand, your domain · Fully white-labeled',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Preview - Right Column */}
          <div className="relative mb-10 lg:mb-0">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border shadow-2xl ring-1 ring-black/5">
              <img
                key={vertical.id}
                src={vertical.image}
                alt={vertical.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 pt-14 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  {vertical.category} · {vertical.modules}/13 modules
                </p>
                <p className="text-xl font-bold">{vertical.name}</p>
                <p className="text-sm text-white/85">{vertical.blurb}</p>
              </div>
            </div>

            {/* Floating: live video card */}
            <div className="absolute -top-4 right-3 flex items-center gap-2.5 rounded-xl border border-border bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur sm:-right-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white">
                <Video className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-bold text-foreground">Google Meet follow-up</span>
                <span className="block text-[11px] text-muted-foreground">Auto-recorded to the client record</span>
              </span>
              <span className="ml-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-red-600">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" aria-hidden="true" /> Live
              </span>
            </div>

            {/* Floating: client record card */}
            <div className="absolute -bottom-8 left-3 w-[270px] max-w-[80%] rounded-2xl border border-border bg-white p-4 shadow-xl sm:-left-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-xs font-bold text-white" aria-hidden="true">
                  AR
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-foreground">Amelia R. — Client record</span>
                  <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Updated after last session
                  </span>
                </span>
              </div>
              <div className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                <p className="flex justify-between"><span>Sleep this week</span><span className="font-semibold text-foreground">7h 42m avg</span></p>
                <p className="flex justify-between"><span>Habit streak</span><span className="font-semibold text-foreground">12 days</span></p>
                <p className="flex justify-between"><span>Next video session</span><span className="font-semibold text-foreground">Thu 10:00</span></p>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
              </div>
              <p className="mt-1.5 text-[11px] text-muted-foreground">Wellness plan · 78% on track</p>
            </div>

            {/* Edition thumbnails */}
            <div className="mt-16 lg:mt-14">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Preview an edition
              </p>
              <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Preview edition">
                {VERTICALS.map((v) => {
                  const active = v.id === vertical.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onVerticalChange?.(v.id)}
                      title={`${v.name} · ${v.domain}`}
                      className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                        active ? 'ring-2 ring-emerald-600 ring-offset-2' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={v.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
