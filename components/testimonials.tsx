'use client';

import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import { CONTACT } from '../data/verticals';

interface Testimonial {
  name: string;
  title: string;
  quote: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Chen, LMHC',
    title: 'Founder, Mindful Living Counseling',
    quote: 'My office visit costs dropped 70% in the first month. Clients love the convenience of video follow-ups and the automatic record-keeping saves me 5 hours a week.',
    rating: 5,
  },
  {
    name: 'Marcus Rodriguez, NASM-CPT',
    title: 'Head Coach, Apex Performance Lab',
    quote: 'We replaced 3 different tools with eWellness.win. The integrated video sessions + habit tracking + storefront is a game-changer for our athletes.',
    rating: 5,
  },
  {
    name: 'Diana Patel, RDN',
    title: 'Founder, Nourished Nutrition',
    quote: 'My nutrition coaching business doubled since switching to video follow-ups. The meal-photo logging and AI insights help me give better guidance in half the time.',
    rating: 5,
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

        <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-background rounded-xl border border-border p-6 shadow-sm">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current text-amber-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">"{t.quote}"</p>
              <div>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat on WhatsApp for a Custom Demo
          </a>
        </div>
      </div>
    </section>
  );
}