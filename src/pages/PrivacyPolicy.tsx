import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header with back button */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 py-6 px-6">
        <div className="max-w-4xl mx-auto">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-white hover:text-purple-100 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-white text-3xl md:text-4xl">Privacy Policy</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <p className="text-gray-600 mb-8">Last updated: December 1, 2025</p>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">1. Information We Collect</h2>
          <p className="text-gray-700 mb-4">
            We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support. This may include:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>Personal information (name, email address, contact details)</li>
            <li>Account information (username, password, preferences)</li>
            <li>Usage data (how you interact with our services)</li>
            <li>Technical information (IP address, browser type, device information)</li>
            <li>Game development data (projects, assets, code)</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">2. How We Use Your Information</h2>
          <p className="text-gray-700 mb-4">We use the information we collect to:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>Provide, maintain, and improve our services</li>
            <li>Process transactions and payments</li>
            <li>Send communications about our services</li>
            <li>Provide customer support</li>
            <li>Comply with legal obligations</li>
            <li>Protect against fraud and abuse</li>
            <li>Analyze usage patterns to enhance user experience</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">3. Information Sharing and Disclosure</h2>
          <p className="text-gray-700 mb-4">
            We do not sell, trade, or rent your personal information to third parties. We may share information in the following circumstances:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>With service providers who assist in operating our platform</li>
            <li>When required by law or legal process</li>
            <li>To protect the rights, property, or safety of CODEWRX or others</li>
            <li>In connection with a merger, acquisition, or sale of assets</li>
            <li>With your explicit consent</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">4. Data Security</h2>
          <p className="text-gray-700">
            We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption, secure data storage, access controls, and regular security assessments.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">5. Data Retention</h2>
          <p className="text-gray-700">
            We retain your personal information for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our agreements. When we no longer need your information, we will securely delete or anonymize it.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">6. Your Rights and Choices</h2>
          <p className="text-gray-700 mb-4">You have the following rights regarding your personal information:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>Access and review your personal information</li>
            <li>Update or correct inaccurate information</li>
            <li>Delete your personal information</li>
            <li>Opt out of certain communications</li>
            <li>Request data portability</li>
            <li>Object to processing of your information</li>
          </ul>
          <p className="text-gray-700 mt-4">
            To exercise these rights, please use the website to contact us.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">7. Cookies and Tracking</h2>
          <p className="text-gray-700">
            We use cookies and similar tracking technologies to enhance your experience, analyze usage patterns, and provide personalized content. You can control cookie settings through your browser preferences.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">8. International Data Transfers</h2>
          <p className="text-gray-700">
            Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information during such transfers.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">9. Children's Privacy</h2>
          <p className="text-gray-700">
            Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe we have collected such information, please contact us immediately.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">10. Changes to This Policy</h2>
          <p className="text-gray-700">
            We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">11. Contact Us</h2>
          <p className="text-gray-700 mb-4">
            If you have any questions about this Privacy Policy please contact us.
          </p>
          <div className="text-gray-700">
            <p>CODEWRX CO.</p>
            <p>2030 W Baseline Rd #18218170</p>
            <p>Phoenix, AZ</p>
            <p>85041</p>
          </div>
        </section>
      </div>
    </div>
  );
}
