import Link from 'next/link';
import { Mail, Phone } from 'lucide-react';
import WhatsAppIcon from './whatsapp-icon';
import { CONTACT, PRODUCT_URL, VERTICALS } from '../data/verticals';

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-slate-950 text-slate-300">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2" aria-label="eWellness.win home">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5c0 4.5-3 8.5-7 9.5C8 19.5 5 15.5 5 11V6l7-3z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <span className="text-lg font-bold text-white">
                eWellness<span className="text-emerald-400">.win</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate-400">
              Electronic wellness, everyday wins. Powered by Nexus Wellness OS: live video follow-ups, personal
              digital records, delegated tasks and editions for seven kinds of practice.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 text-slate-300 transition-colors hover:text-white">
                <Mail className="h-4 w-4" aria-hidden="true" /> {CONTACT.email}
              </a>
              <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-2 text-slate-300 transition-colors hover:text-white">
                <Phone className="h-4 w-4" aria-hidden="true" /> {CONTACT.phone}
              </a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-300 transition-colors hover:text-white">
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label="Editions">
            <h3 className="mb-4 font-semibold text-white">The eWellness.win Series</h3>
            <ul className="space-y-2.5 text-sm">
              {VERTICALS.map((v) => (
                <li key={v.id}>
                  <a href={v.url} target="_blank" rel="noreferrer" className="text-slate-400 transition-colors hover:text-white">
                    {v.domain}
                    <span className="text-slate-600"> · {v.modules}/13 modules</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Product">
            <h3 className="mb-4 font-semibold text-white">Live Product</h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href={PRODUCT_URL} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white">Try Live Interactive Demo</a></li>
              <li><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white">Chat on WhatsApp</a></li>
              <li><a href={PRODUCT_URL} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white">Client Sign In</a></li>
              <li><a href={PRODUCT_URL} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white">Wellness Coach Sign In</a></li>
              <li><a href="#how-it-works" className="text-slate-400 hover:text-white">6-Slide Walkthrough</a></li>
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h3 className="mb-4 font-semibold text-white">Legal</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/privacy-policy" className="text-slate-400 hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-slate-400 hover:text-white">Terms of Service</Link></li>
              <li><Link href="/wellness-scope-disclaimer" className="text-slate-400 hover:text-white">Wellness Scope Disclaimer</Link></li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center">
          <p className="mb-2 text-sm text-slate-500">
            Educational holistic wellness guidance only. Not intended to diagnose, treat, cure, or prevent any disease.
          </p>
          <p className="text-xs text-slate-600">
            © 2026 eWellness.win · Powered by Nexus Wellness OS ·{' '}
            <a href="/sitemap.xml" className="hover:text-white">sitemap.xml</a> ·{' '}
            <a href="/robots.txt" className="hover:text-white">robots.txt</a> ·{' '}
            <a href="/llms.txt" className="hover:text-white">llms.txt</a>
          </p>
        </div>
      </div>
    </footer>
  );
}