'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import { CONTACT, PRODUCT_URL, WORKSPACE_TABS, type Vertical } from '../data/verticals';

const STEP_LABELS = ['The Use Case', 'Video & Records', 'Delegated Tasks', 'Tailored Workspace', 'Storefront', 'Launch Demo'] as const;
const PILLARS = ['Sleep & Recovery', 'Nutrition & Hydration', 'Movement & Energy', 'Stress & Mindset'];
type Role = keyof typeof WORKSPACE_TABS;

function track(event: string, props: Record<string, unknown>) {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...props });
}

export default function InteractiveDeck({ vertical }: { vertical: Vertical }) {
  const [activeStep, setActiveStep] = useState(0);
  const [role, setRole] = useState<Role>('client');
  const reduce = useReducedMotion();

  const go = useCallback(
    (next: number) => {
      const clamped = Math.min(STEP_LABELS.length - 1, Math.max(0, next));
      setActiveStep(clamped);
      track('deck_slide_viewed', { vertical_id: vertical.id, slide_index: clamped });
    },
    [vertical.id],
  );

  useEffect(() => {
    track('deck_slide_viewed', { vertical_id: vertical.id, slide_index: 0 });
  }, [vertical.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(activeStep + 1);
      if (e.key === 'ArrowLeft') go(activeStep - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeStep, go]);

  const hiddenCount = 13 - vertical.modules;

  return (
    <section id="how-it-works" className="scroll-mt-20 py-16 md:py-24">
      <div className="container">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            {vertical.name} · {vertical.domain} · Slide {activeStep + 1} / 6
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            Flip Through the {vertical.name} Story Deck
          </h2>
        </div>

        {/* Step tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Product walkthrough steps">
          {STEP_LABELS.map((label, i) => (
            <button
              key={label}
              role="tab"
              aria-selected={i === activeStep}
              onClick={() => go(i)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                i === activeStep ? 'bg-primary text-white shadow' : 'border border-border bg-background text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="font-bold">{String(i + 1).padStart(2, '0')}</span>
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-background shadow-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${vertical.id}-${activeStep}`}
              initial={reduce ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="p-6 md:p-10"
              role="tabpanel"
              aria-live="polite"
            >
              {activeStep === 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">01 · The Use Case</p>
                  <h3 className="mt-2 text-2xl font-bold text-foreground">{vertical.useCaseTitle}</h3>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">Built for {vertical.audience}.</p>
                  <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{vertical.useCaseBody}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">Google Meet</span>
                    <span className="rounded-full bg-accent/20 px-4 py-2 text-sm font-semibold text-foreground">{vertical.modules} of 13 modules enabled</span>
                    <span className="rounded-full bg-accent/20 px-4 py-2 text-sm font-semibold text-foreground">Every session recorded to the client account</span>
                  </div>
                </div>
              )}

              {activeStep === 1 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">02 · Live Video &amp; Interaction Records</p>
                  <h3 className="mt-2 text-2xl font-bold text-foreground">Every Session Recorded Straight Into the Client Account</h3>
                  <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{vertical.videoBody}</p>
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {['Active Video Engine: Google Meet (Default · Switchable)', 'Provider Role: Wellness Coach', 'Holistic Wellness Record (HWR) synced after each call', '4-pillar action plans attached to the record'].map((t) => (
                      <li key={t} className="flex items-start gap-2 text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />{t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeStep === 2 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">03 · Between-Session Wins &amp; Delegated Tasks</p>
                  <h3 className="mt-2 text-2xl font-bold text-foreground">Clear Daily Tasks Turn Every Session Into Measurable Wins</h3>
                  <p className="mt-4 max-w-3xl text-lg text-muted-foreground">Track daily wellness wins, log sleep and meal habits, and join 1-click Google Meet follow-ups from home.</p>
                  <p className="mt-6 text-sm font-semibold text-foreground">Example Delegated Tasks in {vertical.name}</p>
                  <ol className="mt-3 space-y-2">
                    {vertical.tasks.map((t, i) => (
                      <li key={t} className="flex items-center gap-3 rounded-lg border border-border bg-white px-4 py-3 text-muted-foreground">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{i + 1}</span>{t}
                      </li>
                    ))}
                  </ol>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {PILLARS.map((p) => (
                      <span key={p} className="rounded-full bg-accent/20 px-3 py-1.5 text-sm text-foreground">{p}</span>
                    ))}
                  </div>
                </div>
              )}

              {activeStep === 3 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">04 · Focused Workspace, Zero Bloat</p>
                  <h3 className="mt-2 text-2xl font-bold text-foreground">Only the {vertical.modules} Capabilities This Practice Needs</h3>
                  <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
                    {vertical.name} on Nexus Wellness OS defaults to Google Meet + Google AI (switchable anytime).
                    {hiddenCount > 0 ? ` ${hiddenCount} module${hiddenCount === 1 ? '' : 's'} kept out of sight until you toggle them on in Admin.` : ' All 13 modules enabled.'}
                  </p>
                  <div className="mt-6 flex gap-2" role="tablist" aria-label="Workspace role preview">
                    {(['client', 'coach', 'admin'] as Role[]).map((r) => (
                      <button
                        key={r}
                        role="tab"
                        aria-selected={role === r}
                        onClick={() => setRole(r)}
                        className={`min-h-11 rounded-md px-4 py-2 text-sm font-medium capitalize transition-colors ${role === r ? 'bg-primary text-white' : 'border border-border text-muted-foreground hover:text-foreground'}`}
                      >
                        {r === 'coach' ? 'Wellness Coach' : r}
                      </button>
                    ))}
                  </div>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {WORKSPACE_TABS[role].map((tab) => (
                      <li key={tab} className="rounded-lg bg-accent/10 px-4 py-3 text-sm font-medium text-foreground">{tab}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeStep === 4 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">05 · {vertical.name} Storefront</p>
                  <h3 className="mt-2 text-2xl font-bold text-foreground">Curated Kits, Retainers &amp; Coaching Plans</h3>
                  <p className="mt-3 max-w-3xl text-muted-foreground">
                    Every offering is curated specifically for {vertical.name} ({vertical.domain}) with built-in Pay-Later installments and wellness coach attribution.
                  </p>
                  <div className="mt-6 grid gap-4 md:grid-cols-3">
                    {vertical.storefront.map((item) => (
                      <article key={item.code} className="flex flex-col rounded-xl border border-border p-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-primary">{item.tag}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{item.code}</p>
                        <h4 className="mt-1 font-semibold text-foreground">{item.name}</h4>
                        <p className="mt-1 flex-1 text-sm text-muted-foreground">{item.detail}</p>
                        <p className="mt-3 font-bold text-foreground">{item.price}</p>
                      </article>
                    ))}
                  </div>
                  <a href={PRODUCT_URL} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    Open the live {vertical.name} storefront <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}

              {activeStep === 5 && (
                <div className="text-center">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">06 · Experience {vertical.domain} Live</p>
                  <h3 className="mt-2 text-2xl font-bold text-foreground">Step Straight Into {vertical.name}</h3>
                  <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                    Test the live Client portal, browse the vertical-matched Storefront, try the Wellness Coach workflow, or open the Admin console to flip individual modules ON/OFF.
                  </p>
                  <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
                    <a
                      href={CONTACT.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Chat on WhatsApp to Get Started
                    </a>
                    <a
                      href={PRODUCT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-md border border-primary text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label="Open live demo"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only">Open live demo</span>
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="border-t border-border px-4 py-4 sm:px-6 md:px-10">
            <p className="mb-3 text-center text-sm text-muted-foreground sm:hidden">
              Slide {activeStep + 1} of {STEP_LABELS.length}
            </p>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => go(activeStep - 1)}
                disabled={activeStep === 0}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous
              </button>
              <span className="hidden text-sm text-muted-foreground sm:inline">Slide {activeStep + 1} of {STEP_LABELS.length}</span>
              <button
                type="button"
                onClick={() => go(activeStep + 1)}
                disabled={activeStep === STEP_LABELS.length - 1}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
              >
                Next Slide <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
