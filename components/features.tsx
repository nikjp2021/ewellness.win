'use client';

import { VERTICALS } from '../data/verticals';

export default function Features() {
  return (
    <section id="storefront" className="bg-accent/5 py-16 md:py-24">
      <div className="container">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">
            Storefronts for Every Practice
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VERTICALS.map((v) => (
            <div key={v.id} className="overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
              <img
                src={v.image}
                alt={v.imageAlt}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-foreground">{v.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
