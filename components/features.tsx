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
            Storefronts for Every Practice
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A storefront is where your practice&apos;s products live: subscriptions, kits, courses and
            other products, curated per edition.
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-base text-muted-foreground">
            Create your own store — your own Shopify version of products, cell retails, or products
            for your practice.
          </p>
        </div>

        {/* Storefront products per edition */}
        <div className="mb-12">
          <h3 className="mb-2 text-2xl font-bold text-foreground">Storefront products per edition</h3>
          {VERTICALS.map((v) => (
            <div key={v.id} className="mb-8 last:mb-0">
              <h4 className="mb-3 text-xl font-bold text-foreground">{v.name}</h4>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {v.storefront.map((p) => (
                  <div key={p.code} className="rounded-xl border border-border bg-background p-4 shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">{p.tag}</span>
                    <h5 className="mt-1 font-bold text-foreground">{p.name}</h5>
                    <p className="mt-1 text-sm text-muted-foreground">{p.detail}</p>
                    <p className="mt-2 font-semibold text-foreground">{p.price}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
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
