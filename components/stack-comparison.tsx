import { Check, X } from 'lucide-react';
import { STACK_COMPARISON } from '../data/verticals';

export default function StackComparison() {
  return (
    <section id="for-practices" className="py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">
            {STACK_COMPARISON.title}
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            One login, one record, one bill — instead of stitching together scheduling, video,
            records, tasks and payments for every client.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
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
