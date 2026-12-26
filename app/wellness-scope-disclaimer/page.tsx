export const metadata = {
  title: 'Wellness Scope Disclaimer — eWellness.win',
  description: 'Wellness Scope Disclaimer for eWellness.win Nexus Wellness Platform',
};

export default function WellnessScopeDisclaimer() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-3xl font-bold text-foreground mb-8">Wellness Scope Disclaimer</h1>
      
      <div className="prose prose-gray max-w-none">
        <div className="bg-accent/10 border-l-4 border-accent p-6 mb-8 rounded-r-lg">
          <h3 className="text-accent dark:text-accent/80">⚠️ Important Notice</h3>
          <p className="mb-0">This platform provides educational wellness information only. Not medical advice.</p>
        </div>
        
        <h2>Educational Purpose Only</h2>
        <p>
          eWellness.win (Powered by Nexus Wellness OS) is an educational holistic wellness 
          and coaching platform. All consultations, assessments, records, guides, and protocols 
          are strictly for wellness education purposes.
        </p>

        <h2>Not Medical Treatment</h2>
        <p>
          The content and services provided are NOT intended to diagnose, treat, cure, or 
          prevent any disease, disorder, or condition. Do not rely on this platform as a 
          substitute for professional medical advice.
        </p>

        <h2>Compliance with FDA Guidelines</h2>
        <p>
          We comply with FDA guidance for non-medical wellness products and services. 
          Our terminology follows approved wellness nomenclature.
        </p>

        <h2>Terminology Used</h2>
        <p>
          <strong>Client</strong> (not patient), 
          <strong>Wellness Consultant</strong> (not doctor), 
          <strong>Holistic Wellness Record (HWR)</strong> (not medical prescription)
        </p>

        <h2>Limited Liability</h2>
        <p>
          While we provide tools for wellness education and coaching, the actual delivery 
          of wellness services is performed by independent practitioners. We are not 
          responsible for the outcomes of individual wellness practices.
        </p>

        <h2>Healthcare Provider Disclaimer</h2>
        <p>
          Wellness Consultants are not healthcare providers. They are qualified wellness 
          practitioners offering educational guidance and coaching services.
        </p>

        <h2>Emergency Situations</h2>
        <p>
          If you are experiencing a medical emergency, contact emergency services immediately 
          at 911 (US) or your local emergency number.
        </p>

        <h2>By Using This Platform</h2>
        <p>
          By accessing eWellness.win, you acknowledge that you understand and agree to 
          these limitations and that you will seek appropriate medical care when needed.
        </p>

        <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md mt-8">
          <p className="font-semibold mb-2">Helpful Resources:</p>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>
              National Center for Complementary and Integrative Health (NCCIH):{' '}
              <a href="https://www.nccih.nih.gov" className="text-primary underline">
                nccih.nih.gov
              </a>
            </li>
            <li>
              FDA Guidance on Dietary Supplements:{' '}
              <a 
                href="https://www.fda.gov/food/dietary-supplements" 
                className="text-primary underline"
              >
                fda.gov/supplements
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}