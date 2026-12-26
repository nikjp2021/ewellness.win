'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { PRODUCT_URL } from '../data/verticals';

const NAV_LINKS = [
  { href: '#editions', label: 'Editions' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#portals', label: 'Portals' },
  { href: '#coaches', label: 'For Practices' },
];

export default function Navbar({
  mobileMenuOpen,
  onMobileMenuToggle,
}: {
  activeVertical?: string;
  onVerticalChange?: (vertical: string) => void;
  mobileMenuOpen: boolean;
  onMobileMenuToggle: (open: boolean) => void;
}) {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label="eWellness.win home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5c0 4.5-3 8.5-7 9.5C8 19.5 5 15.5 5 11V6l7-3z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
            </svg>
          </span>
          <span className="text-lg font-bold text-foreground">
            eWellness<span className="text-primary">.win</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={PRODUCT_URL} target="_blank" rel="noreferrer" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Wellness Coach Sign In
          </a>
          <a
            href={PRODUCT_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Client Sign In
          </a>
        </div>

        <button
          className="flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 transition-colors hover:bg-accent/10 md:hidden"
          onClick={() => onMobileMenuToggle(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="flex flex-col gap-1 p-4" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="min-h-11 px-3 py-2.5 text-sm transition-colors hover:bg-accent/10"
                onClick={() => onMobileMenuToggle(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
              <a href={PRODUCT_URL} target="_blank" rel="noreferrer" className="min-h-11 px-3 py-2.5 text-center text-sm hover:bg-accent/10">
                Wellness Coach Sign In
              </a>
              <a href={PRODUCT_URL} target="_blank" rel="noreferrer" className="min-h-11 w-full rounded-md bg-primary px-3 py-2.5 text-center text-sm font-medium text-white">
                Client Sign In
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
