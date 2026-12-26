'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  answerShort?: boolean;
}

const faqItems: FAQItem[] = [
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

  return (
    <section id="faq" className="py-16 md:py-24 bg-accent/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
        </div>
        
        <div className="max-w-3xl mx-auto">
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
    </section>
  );
}