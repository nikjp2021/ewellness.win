export const metadata = {
  title: 'Privacy Policy — eWellness.win',
  description: 'Privacy Policy for eWellness.win Nexus Wellness Platform',
};

export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-3xl font-bold text-foreground mb-8">Privacy Policy</h1>
      
      <div className="prose prose-gray max-w-none">
        <p>Last updated: December 19, 2026</p>
        
        <h2>1. Information We Collect</h2>
        <p>We collect information you provide directly to us, including:</p>
        <ul>
          <li>Account information (name, email, practice details)</li>
          <li>Client and session records</li>
          <li>Communication preferences</li>
        </ul>

        <h2>2. How We Use Information</h2>
        <p>To provide and improve our wellness platform services, including:</p>
        <ul>
          <li>Processing your demo requests</li>
          <li>Managing your account and subscription</li>
          <li>Providing personalized wellness recommendations</li>
          <li>Improving our platform features</li>
        </ul>

        <h2>3. Data Security</h2>
        <p>We implement industry-standard security measures including:</p>
        <ul>
          <li>Server-verified authentication</li>
          <li>Tenant-isolated data storage</li>
          <li>Mandatory audit logging</li>
          <li>Revocable in-memory sessions</li>
        </ul>

        <h2>4. Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access and update your personal information</li>
          <li>Export your Holistic Wellness Records</li>
          <li>Delete your account and data</li>
          <li>Object to certain processing activities</li>
        </ul>

        <h2>5. Compliance</h2>
        <p>This platform complies with FDA wellness guidelines and is designed for educational purposes only.</p>

        <h2>6. Contact</h2>
        <p>For privacy questions, contact: hello@ewellness.win</p>
      </div>
    </div>
  );
}