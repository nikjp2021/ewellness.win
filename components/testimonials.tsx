'use client';

import { ArrowRight, Quote, Star } from 'lucide-react';
import WhatsAppIcon from './whatsapp-icon';
import { CONTACT } from '../data/verticals';

interface Testimonial {
  name: string;
  title: string;
  quote: string;
  rating: number;
  metric: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Chen, LMHC',
    title: 'Founder, Mindful Living Counseling',
    quote: 'My office visit costs dropped 70% in the first month. Clients love the convenience of video follow-ups and the automatic record-keeping saves me 5 hours a week.',
    rating: 5,
    metric: '−70% visit costs',
  },
  {
    name: 'Marcus Rodriguez, NASM-CPT',
    title: 'Head Coach, Apex Performance Lab',
    quote: 'We replaced 3 different tools with eWellness.win. The integrated video sessions + habit tracking + storefront is a game-changer for our athletes.',
    rating: 5,
    metric: '3 tools → 1 platform',
  },
  {
    name: 'Diana Patel, RDN',
    title: 'Founder, Nourished Nutrition',
    quote: 'My nutrition coaching business doubled since switching to video follow-ups. The meal-photo logging and AI insights help me give better guidance in half the time.',
    rating: 5,
    metric: '2× coaching revenue',
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-accent/5">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            What Wellness Professionals Are Saying
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real results from practices already transforming their client experience
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {testimonials.map((t) => {
            const initials = t.name.split(' ').slice(0, 2).map((w) => w[0]).join('');
            return (
              <figure key={t.name} className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <Quote className="absolute -right-2 -top-2 h-16 w-16 text-emerald-600/10" aria-hidden="true" />
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current text-amber-400" aria-hidden="true" />
                    ))}
                  </span>
                  <span className="rounded-full bg-emerald-600/10 px-2.5 py-1 text-[11px] font-bold text-emerald-700">{t.metric}</span>
                </div>
                <blockquote className="relative flex-1 text-muted-foreground">"{t.quote}"</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-sm font-bold text-white ring-2 ring-emerald-100" aria-hidden="true">
                    {initials}
                  </span>
                  <span>
                    <span className="block font-semibold text-foreground">{t.name}</span>
                    <span className="block text-sm text-muted-foreground">{t.title}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
            Chat on WhatsApp for a Custom Demo
          </a>
        </div>
      </div>
    </section>
  );
}