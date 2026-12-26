'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, PlayCircle } from 'lucide-react';
import { PRODUCT_URL, VERTICALS } from '../data/verticals';

interface HeroProps {
  activeVertical: string;
  onCTAClick: () => void;
  onVerticalChange?: (id: string) => void;
}

export default function Hero({ activeVertical, onCTAClick, onVerticalChange }: HeroProps) {
  const vertical = VERTICALS.find((v) => v.id === activeVertical) ?? VERTICALS[0]!;
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-16">
      {/* Edition switcher strip, mirrors the product top bar */}
      <div className="bg-slate-950 text-white">
        <div className="container flex flex-wrap items-center gap-x-3 gap-y-2 py-3">
          <span className="text-sm">
            <span className="font-semibold">
              eWellness<span className="text-emerald-400">.win</span> Series
            </span>
            <span className="text-slate-400"> · Powered by Nexus Wellness OS · Switch live editions:</span>
          </span>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Switch edition preview">
            {VERTICALS.map((v) => {
              const active = v.id === vertical.id;
              return (
                <button
                  key={v.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => onVerticalChange?.(v.id)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    active ? 'bg-white text-slate-950' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: v.accent }} aria-hidden="true" />
                  {v.domain}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-background to-accent/10">
        <div className="container grid grid-cols-1 items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              eWellness.win · {vertical.category} · Powered by Nexus OS
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
              Electronic Wellness, Everyday Wins
              <span className="block text-slate-500">Powered by Nexus Wellness OS</span>
            </h1>
            <p className="max-w-prose text-lg text-muted-foreground">
              Capture general health &amp; well-being, host instant HD video follow-ups, record every session to
              the client account, and toggle modules ON or OFF for any practice.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={PRODUCT_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white shadow transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Start Client Account
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onCTAClick}
                className="inline-flex min-h-12 items-center justify-center rounded-md border-2 border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <PlayCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                Try Live Interactive Demo
              </button>
            </div>
            <ul className="space-y-2.5 text-muted-foreground">
              {[
                '1-Click Online Video Follow-Ups (Zero Commute Cost)',
                'Recorded Session Logs, Vitals & Delegated Tasks',
                'Switch Modules ON/OFF & Rename Tabs Per Brand',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={vertical.id}
                  src={vertical.image}
                  alt={vertical.imageAlt}
                  className="h-full w-full object-cover"
                  initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-5 pt-12 text-white">
                <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: vertical.accent === '#65A30D' ? '#A3E635' : '#5EEAD4' }}>
                  {vertical.category}
                </p>
                <p className="text-xl font-bold">{vertical.name}</p>
                <p className="text-sm text-white/85">{vertical.blurb}</p>
              </div>
            </div>
            <div className="absolute -bottom-4 left-5 rounded-xl border border-border bg-background px-4 py-3 shadow-lg">
              <p className="text-sm font-bold text-foreground">
                {vertical.modules} of 13 modules <span className="font-normal text-muted-foreground">enabled</span>
              </p>
              <p className="text-xs text-muted-foreground">Google Meet default · switchable in Admin</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
