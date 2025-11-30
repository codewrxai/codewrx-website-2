import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function TermsOfService() {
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
          <h1 className="text-white text-3xl md:text-4xl">Terms of Service</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <p className="text-gray-600 mb-8">Last updated: December 1, 2025</p>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-700">
            By accessing and using CODEWRX services, including the Babylon Toolkit and associated AI-powered development tools, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by the above, please do not use this service.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">2. Service Description</h2>
          <p className="text-gray-700 mb-4">
            CODEWRX provides AI-powered game development tools and the Babylon Toolkit for creating and deploying web-based games. Our services include:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>AI-assisted game development tools</li>
            <li>Babylon Toolkit integration</li>
            <li>Unity game engine integration</li>
            <li>Web deployment platform</li>
            <li>Payment processing services</li>
            <li>Community support and resources</li>
          </ul>
          <p className="text-gray-700 mt-4">
            Our services are provided "as is" without warranty of any kind.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">3. Payment Terms</h2>
          <p className="text-gray-700 mb-4">Our pricing structure is as follows:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>Development Tools: Free to use for development and testing</li>
            <li>Licensing Fees: 10% Revenue Share over $100K</li>
            <li>Enterprise Solutions: Custom pricing available upon request</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">4. User Responsibilities</h2>
          <p className="text-gray-700 mb-4">As a user of our services, you are responsible for:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>Maintaining the confidentiality of your account credentials</li>
            <li>Complying with all applicable laws and regulations</li>
            <li>Ensuring your content does not violate third-party rights</li>
            <li>Using our services in accordance with our community guidelines</li>
            <li>Paying all applicable fees in a timely manner</li>
            <li>Reporting any security vulnerabilities or abuse</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">5. Intellectual Property</h2>
          <p className="text-gray-700 mb-4">Regarding intellectual property rights:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>You retain full ownership of the games and content you create</li>
            <li>CODEWRX retains ownership of our platform, tools, and technology</li>
            <li>You must respect third-party intellectual property rights</li>
            <li>We reserve the right to remove content that violates IP rights</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">6. Content Guidelines</h2>
          <p className="text-gray-700 mb-4">Content created using our platform must not contain:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>Illegal, harmful, or offensive material</li>
            <li>Copyright or trademark infringing content</li>
            <li>Malicious code or security vulnerabilities</li>
            <li>Content that violates privacy rights</li>
            <li>Spam or misleading information</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">7. Service Availability</h2>
          <p className="text-gray-700">
            While we strive to maintain high service availability, we do not guarantee uninterrupted access to our platform. We may perform maintenance, updates, or experience downtime that could temporarily affect service availability.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">8. Limitation of Liability</h2>
          <p className="text-gray-700">
            CODEWRX shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services. Our total liability is limited to the amount of fees paid by you in the twelve months preceding the claim.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">9. Privacy and Data Protection</h2>
          <p className="text-gray-700">
            Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these terms by reference.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">10. Termination</h2>
          <p className="text-gray-700 mb-4">Either party may terminate this agreement:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>We may terminate your account for violation of these terms</li>
            <li>You may terminate your account at any time by contacting us</li>
            <li>Upon termination, you retain rights to your created content</li>
            <li>We may suspend services for non-payment of fees</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">11. Changes to Terms</h2>
          <p className="text-gray-700">
            We reserve the right to modify these terms at any time. We will notify users of material changes via email or platform notifications. Continued use of our services after changes constitutes acceptance of the new terms.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">12. Governing Law</h2>
          <p className="text-gray-700">
            These terms are governed by the laws of Delaware, the jurisdiction where CODEWRX is incorporated. Any disputes will be resolved through binding arbitration or in the courts of that jurisdiction.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-purple-700 text-2xl mb-4">13. Contact Information</h2>
          <p className="text-gray-700 mb-4">
            For questions about these Terms of Service, please contact us.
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
