import { Check, X } from 'lucide-react';
import { COACHES, STACK_COMPARISON, VERTICALS } from '../data/verticals';

export default function StackComparison() {
  return (
    <section id="for-practices" className="py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">
            For Practices
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Verified coaches and the editions that fit other practices.
          </p>
        </div>

        {/* Coaches */}
        <div className="mb-12">
          <h3 className="mb-4 text-2xl font-bold text-foreground">Coaches</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {COACHES.map((coach) => (
              <div key={coach.name} className="rounded-xl border border-border bg-background p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-sm font-bold text-white" aria-hidden="true">
                    {coach.initials}
                  </span>
                  <div>
                    <h4 className="font-bold text-foreground">{coach.name}</h4>
                    <p className="text-sm text-muted-foreground">{coach.credentials}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{coach.bio}</p>
                <p className="mt-2 text-sm font-semibold text-foreground">{coach.price}<span className="text-sm font-normal text-muted-foreground"> /session</span></p>
              </div>
            ))}
          </div>
        </div>

        {/* Editions & Uses */}
        <div className="mb-12">
          <h3 className="mb-4 text-2xl font-bold text-foreground">Editions &amp; Uses</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {VERTICALS.map((v) => (
              <div key={v.id} className="rounded-xl border border-border bg-background p-5 shadow-sm">
                <h4 className="font-bold text-foreground">{v.name}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{v.audience}</p>
                <p className="mt-2 text-sm text-muted-foreground">{v.useCaseTitle}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-center text-sm font-bold uppercase tracking-wider text-muted-foreground">
            {STACK_COMPARISON.title}
          </p>
          <div className="overflow-x-auto rounded-2xl shadow-lg ring-1 ring-black/5">
            <table className="w-full min-w-[520px] border-collapse overflow-hidden bg-background">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="px-4 py-3.5 text-left font-semibold">Feature</th>
                  <th className="px-4 py-3.5 text-left font-semibold">Typical 6-Tool Stack</th>
                  <th className="bg-emerald-700 px-4 py-3.5 text-left font-semibold">eWellness.win</th>
                </tr>
              </thead>
              <tbody>
                {STACK_COMPARISON.rows.map((row, index) => (
                  <tr
                    key={row.feature}
                    className={`transition-colors hover:bg-emerald-50/60 ${index % 2 ? 'bg-accent/5' : ''} ${index < STACK_COMPARISON.rows.length - 1 ? 'border-b border-border' : ''}`}
                  >
                    <td className="px-4 py-3.5 font-medium text-foreground">{row.feature}</td>
                    <td className="px-4 py-3.5 text-muted-foreground">
                      <span className="flex items-start gap-2">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                        {row.competitor}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-foreground">
                      <span className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                        <span dangerouslySetInnerHTML={{ __html: row.ewellness }} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
