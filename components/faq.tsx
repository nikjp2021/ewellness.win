'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { VERTICALS } from '../data/verticals';

interface FAQItem {
  question: string;
  answer: string;
  answerShort?: boolean;
}

const faqItems: FAQItem[] = [
  {
    question: 'Is this only for wellness businesses?',
    answer: 'No. eWellness.win fits any business that keeps a personal record for each client and meets them on an ongoing 1:1 basis — coaching, clinics and therapy, fitness, yoga and breathwork studios, nutrition, and consulting or advisory practices. Pick the closest edition, then rename tabs and toggle modules to match how you work.',
  },
  {
    question: 'Can I run this under my own domain, logo, and brand colors?',
    answer: 'Absolutely. Every tenant gets full white-label control over domain, logo, colors, and modular feature visibility.',
  },
  {
    question: 'Do my clients need a Google account to log in?',
    answer: 'Clients can sign in with email/password or Google Sign-In. Both options work perfectly and both are secure.',
  },
  {
    question: 'Can I switch away from Google Meet to Zoom or another video link?',
    answer: 'Google Meet is the default, but you can switch to Zoom, a built-in room, or any custom video link provider at any time.',
  },
  {
    question: 'Can I hide features my team doesn\'t need?',
    answer: 'Choose Lean, Growth, or Full Suite presets, or customize individual feature toggles to match exactly what you need.',
  },
  {
    question: 'Is this built for non-medical wellness coaching compliance?',
    answer: 'We use FDA-compliant wellness terminology throughout. All content is educational only — not positioned as medical treatment.',
  },
  {
    question: 'How quickly can I explore the real product?',
    answer: 'Instant role-based interactive demos. Jump into Client Portal Demo, Consultant Console, or Storefront Demo in seconds.',
  },
];

export default function FAQ() {
  const [openItem, setOpenItem] = useState<number | null>(null);
  const sideImage = VERTICALS.find((v) => v.id === 'mind') ?? VERTICALS[0]!;

  return (
    <section id="faq" className="py-16 md:py-24 bg-accent/5">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <figure className="relative overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5 lg:sticky lg:top-24">
            <img
              src={sideImage.image}
              alt={sideImage.imageAlt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover lg:aspect-[3/4] lg:max-h-[560px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-slate-950/65 p-5 text-white backdrop-blur-md">
              <span className="block text-base font-bold">Between sessions, progress keeps moving</span>
              <span className="block text-sm text-white/85">Daily check-ins and tasks land in the same record as every video session.</span>
            </figcaption>
          </figure>

          <div>
          <div className="border border-border rounded-xl bg-background">
            {faqItems.map((item, index) => (
              <div 
                key={index} 
                className={`border-b border-border last:border-b-0 ${
                  openItem === index ? 'bg-primary/5' : ''
                }`}
              >
                <button
                  onClick={() => setOpenItem(openItem === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-accent/5 transition-colors"
                >
                  <span className="font-medium text-foreground">{item.question}</span>
                  <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-accent/10">
                    {openItem === index ? (
                      <Minus className="h-4 w-4 text-primary" />
                    ) : (
                      <Plus className="h-4 w-4 text-muted-foreground" />
                    )}
                  </span>
                </button>
                {openItem === index && (
                  <div className="px-6 pb-4">
                    <p className="text-muted-foreground">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}