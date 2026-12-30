'use client';

import { FEATURES, VERTICALS } from '../data/verticals';
import FeatureCard from './feature-card';

export default function Features() {
  const banner = VERTICALS[0]!;

  return (
    <section id="storefront" className="bg-accent/5 py-16 md:py-24">
      <div className="container">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">
            Powered by Purpose-Built Features
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            For any business built on a personal record and ongoing consultations — easy for your
            clients, powerful for your team.
          </p>
        </div>

        <figure className="relative mb-10 overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
          <img
            src={banner.image}
            alt={banner.imageAlt}
            loading="lazy"
            className="h-56 w-full object-cover sm:h-72 md:h-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 border-t border-white/15 bg-slate-950/65 p-5 text-white backdrop-blur-md sm:p-7">
            <span>
              <span className="block text-lg font-bold sm:text-xl">One workspace, everything in sync</span>
              <span className="block text-sm text-white/85">Video sessions · client records · delegated tasks · storefront</span>
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              {banner.name} · {banner.modules}/13 modules
            </span>
          </figcaption>
        </figure>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
