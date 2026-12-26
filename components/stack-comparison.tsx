import { STACK_COMPARISON } from '../data/verticals';

export default function StackComparison() {
  return (
    <section id="for-practices" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {STACK_COMPARISON.title}
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <table className="w-full border-collapse rounded-xl overflow-hidden shadow-lg">
            <thead>
              <tr className="bg-primary text-white">
                <th className="px-4 py-3 text-left font-semibold">Feature</th>
                <th className="px-4 py-3 text-left font-semibold">Typical 6-Tool Stack</th>
                <th className="px-4 py-3 text-left font-semibold">eWellness.win</th>
              </tr>
            </thead>
            <tbody>
              {STACK_COMPARISON.rows.map((row, index) => (
                <tr 
                  key={row.feature} 
                  className={`border-b ${index < STACK_COMPARISON.rows.length - 1 ? 'border-border' : ''}`}
                >
                  <td className="px-4 py-3 font-medium text-foreground">{row.feature}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.competitor}</td>
                  <td 
                    className="px-4 py-3 font-semibold"
                    dangerouslySetInnerHTML={{ __html: row.ewellness }}
                  />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}