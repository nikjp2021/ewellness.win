'use client';

import { ArrowRight, BadgeCheck } from 'lucide-react';
import WhatsAppIcon from './whatsapp-icon';
import { COACHES, CONTACT, PRODUCT_URL } from '../data/verticals';
import Reveal from './reveal';

const IMG = 'https://nwos.ewellness.win/assets';

export default function Portals() {
  return (
    <>
      <section id="portals" className="scroll-mt-20 bg-accent/10 py-16 md:py-24">
        <div className="container">
          <Reveal>
            <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-primary">Dedicated Portals</p>
            <h2 className="mb-12 text-center text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Tailored Access for Clients &amp; Verified Wellness Coaches
            </h2>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-shadow hover:shadow-xl">
                <div className="relative overflow-hidden">
                  <img
                    src={`${IMG}/nexus_client_habits_1797356281325-BG6RJqtH.jpg`}
                    alt="Nexus Wellness client workspace with daily habit tracking"
                    loading="lazy"
                    className="aspect-[16/8] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-800 shadow">
                    Daily wins · streaks · personal plans
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">Open Client Registration</p>
                  <h3 className="mt-1 text-2xl font-bold text-foreground">For Clients</h3>
                  <p className="mt-3 flex-1 text-muted-foreground">
                    Complete your well-being intake, join 1-click video coaching sessions, track daily wins and
                    habits, and review your personal digital record.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={CONTACT.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow transition-colors hover:bg-emerald-700"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                    <a href={PRODUCT_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-md border-2 border-primary px-5 py-3 text-sm font-semibold text-primary hover:bg-primary/5">
                      Create Account
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-shadow hover:shadow-xl">
                <div className="relative overflow-hidden">
                  <img
                    src={`${IMG}/nexus_coach_desk_1797356281993-_sLCIH7w.jpg`}
                    alt="Nexus Wellness Wellness Coach workspace"
                    loading="lazy"
                    className="aspect-[16/8] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-800 shadow">
                    Sessions · case sheets · your storefront
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">Verified Wellness Coach Access</p>
                  <h3 className="mt-1 text-2xl font-bold text-foreground">For Wellness Coaches</h3>
                  <p className="mt-3 flex-1 text-muted-foreground">
                    Manage client schedules, run live video follow-ups, document structured Client Case Sheets, and
                    publish personalized wellness plans, kits and retainers in your own storefront.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={CONTACT.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow transition-colors hover:bg-emerald-700"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                    <a href={PRODUCT_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-md border-2 border-primary px-5 py-3 text-sm font-semibold text-primary hover:bg-primary/5">
                      Apply to Join
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="coaches" className="scroll-mt-20 py-16 md:py-24">
        <div className="container">
          <Reveal>
            <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-primary">Verified Specialists</p>
            <h2 className="mb-4 text-center text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">Featured Wellness Coaches</h2>
            <p className="mb-10 text-center text-muted-foreground">Sign in to book a consultation</p>
          </Reveal>
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {COACHES.map((coach, i) => (
              <Reveal key={coach.name} delay={i * 0.1}>
                <article className="h-full rounded-2xl border border-border bg-background p-6 shadow-sm transition-shadow hover:shadow-lg">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-lg font-bold text-white shadow-md ring-2 ring-emerald-100" aria-hidden="true">
                      {coach.initials}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-1.5 font-bold text-foreground">
                        {coach.name}
                        <BadgeCheck className="h-4 w-4 text-primary" aria-label="Verified" />
                      </h3>
                      <p className="text-sm text-muted-foreground">{coach.credentials}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-muted-foreground">{coach.bio}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <span className="text-sm text-muted-foreground">{coach.region}</span>
                    <span className="font-bold text-foreground">{coach.price}<span className="text-sm font-normal text-muted-foreground"> /session</span></span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
