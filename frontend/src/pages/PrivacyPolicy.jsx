import { Link } from 'react-router-dom';
import PageTransition from '../components/layout/PageTransition';
import { HiArrowLeft, HiLockClosed } from 'react-icons/hi';

export default function PrivacyPolicy() {
  return (
    <PageTransition>
      <section className="min-h-screen bg-black text-white pt-32 pb-20 px-4 noise-overlay">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 mb-8 text-gray-400 hover:text-titan-silver transition-colors font-heading text-sm uppercase tracking-wider"
          >
            <HiArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-6 border border-blue-500/20">
              <HiLockClosed className="h-8 w-8 text-blue-400" />
            </div>
            <h1 className="font-display text-5xl tracking-wider mb-3">PRIVACY POLICY</h1>
            <p className="text-gray-400 text-sm font-heading uppercase tracking-wider">
              Last updated: June 2026
            </p>
          </div>

          {/* Content */}
          <div className="glass-card p-8 md:p-12 space-y-10">

            <div>
              <p className="text-gray-300 leading-relaxed">
                TITAN FITNESS Pvt. Ltd. ("we", "us", "our") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, store, and safeguard your information when you visit our website, use our mobile application, or access our gym facilities and services.
              </p>
            </div>

            <PrivacySection number="1" title="Information We Collect">
              <p className="text-gray-300 leading-relaxed mb-4">We collect the following types of information:</p>
              
              <h4 className="font-heading text-sm font-bold text-titan-silver uppercase tracking-wider mb-3">Personal Information (Provided by You)</h4>
              <ul className="list-disc pl-5 space-y-2 text-gray-300 leading-relaxed mb-6">
                <li>Full name, email address, phone number, and date of birth</li>
                <li>Physical address and emergency contact details</li>
                <li>Membership registration and payment information</li>
                <li>Fitness goals, health conditions, and dietary preferences (shared voluntarily)</li>
                <li>Profile photos and transformation images (uploaded voluntarily)</li>
                <li>Communication history (support tickets, emails, chat messages)</li>
              </ul>

              <h4 className="font-heading text-sm font-bold text-titan-silver uppercase tracking-wider mb-3">Automatically Collected Information</h4>
              <ul className="list-disc pl-5 space-y-2 text-gray-300 leading-relaxed">
                <li>Device information (browser type, operating system, device ID)</li>
                <li>IP address and approximate geographic location</li>
                <li>Website usage data (pages visited, time spent, click patterns)</li>
                <li>Cookies and similar tracking technologies</li>
                <li>Gym access logs (check-in/check-out timestamps)</li>
              </ul>
            </PrivacySection>

            <PrivacySection number="2" title="How We Use Your Information">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li><strong className="text-white">Service Delivery:</strong> To manage your membership, process bookings, and provide personalized fitness and nutrition recommendations.</li>
                <li><strong className="text-white">AI-Powered Features:</strong> To generate BMI calculations, diet plans, and workout recommendations using our AI tools. Your data is processed securely and not shared with third-party AI providers without anonymization.</li>
                <li><strong className="text-white">Communication:</strong> To send booking confirmations, password resets, account notifications, and service updates.</li>
                <li><strong className="text-white">Marketing:</strong> To send promotional offers, newsletters, and fitness tips (with your explicit consent). You can opt out at any time.</li>
                <li><strong className="text-white">Analytics:</strong> To improve our website, app, and services through aggregated usage analytics.</li>
                <li><strong className="text-white">Security:</strong> To detect and prevent fraudulent activity, unauthorized access, and abuse of our platform.</li>
                <li><strong className="text-white">Legal Compliance:</strong> To comply with applicable laws, regulations, and legal processes.</li>
              </ul>
            </PrivacySection>

            <PrivacySection number="3" title="Data Sharing & Third Parties">
              <p className="text-gray-300 leading-relaxed mb-4">
                We do not sell, trade, or rent your personal information to third parties. We may share data with:
              </p>
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li><strong className="text-white">Payment Processors:</strong> Razorpay / Stripe for secure payment processing. They are PCI-DSS compliant.</li>
                <li><strong className="text-white">Email Service Providers:</strong> For sending transactional and marketing emails (Gmail SMTP, SendGrid).</li>
                <li><strong className="text-white">Analytics Tools:</strong> Google Analytics for anonymous website usage tracking.</li>
                <li><strong className="text-white">Cloud Hosting:</strong> Our servers are hosted on secure cloud infrastructure with encryption at rest and in transit.</li>
                <li><strong className="text-white">Legal Authorities:</strong> When required by law, court order, or to protect our rights and safety.</li>
              </ul>
            </PrivacySection>

            <PrivacySection number="4" title="Data Security">
              <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 space-y-3 text-gray-300 leading-relaxed">
                <p className="text-white font-heading uppercase tracking-wider text-sm mb-3">Security Measures We Employ:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    'SSL/TLS encryption (HTTPS)',
                    'Bcrypt password hashing (12 salt rounds)',
                    'JWT-based authentication with HttpOnly cookies',
                    'Rate limiting on all API endpoints',
                    'CORS and Helmet security headers',
                    'Regular security audits and monitoring',
                    'Encrypted database connections',
                    'Role-based access control (RBAC)',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-green-400 text-sm">🔒</span>
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </PrivacySection>

            <PrivacySection number="5" title="Cookies & Tracking">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li><strong className="text-white">Essential Cookies:</strong> Required for authentication, session management, and security. Cannot be disabled.</li>
                <li><strong className="text-white">Analytics Cookies:</strong> Help us understand how visitors interact with our website. Can be disabled in browser settings.</li>
                <li><strong className="text-white">Marketing Cookies:</strong> Used to deliver relevant ads and track campaign effectiveness. Only set with your consent.</li>
                <li>You can manage cookie preferences through your browser settings. Disabling essential cookies may affect website functionality.</li>
              </ul>
            </PrivacySection>

            <PrivacySection number="6" title="Your Rights">
              <p className="text-gray-300 leading-relaxed mb-4">
                Under applicable data protection laws, you have the following rights:
              </p>
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li><strong className="text-white">Right to Access:</strong> Request a copy of the personal data we hold about you.</li>
                <li><strong className="text-white">Right to Rectification:</strong> Request correction of inaccurate or incomplete data.</li>
                <li><strong className="text-white">Right to Deletion:</strong> Request deletion of your personal data (subject to legal retention requirements).</li>
                <li><strong className="text-white">Right to Object:</strong> Object to processing of your data for marketing purposes.</li>
                <li><strong className="text-white">Right to Portability:</strong> Request your data in a commonly used, machine-readable format.</li>
                <li><strong className="text-white">Right to Withdraw Consent:</strong> Withdraw consent for marketing communications at any time.</li>
              </ul>
              <p className="text-gray-400 text-sm mt-4">
                To exercise any of these rights, email us at <span className="text-titan-gold">privacy@titanfitness.com</span>. We will respond within 30 days.
              </p>
            </PrivacySection>

            <PrivacySection number="7" title="Data Retention">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>Active membership data is retained throughout the membership period and for 2 years after termination.</li>
                <li>Transaction and billing records are retained for 7 years as required by Indian tax laws.</li>
                <li>Marketing preferences are retained until you withdraw consent.</li>
                <li>Website analytics data is retained in anonymized form indefinitely.</li>
                <li>Deleted accounts: Personal data is purged within 90 days of account deletion request.</li>
              </ul>
            </PrivacySection>

            <PrivacySection number="8" title="Children's Privacy">
              <p className="text-gray-300 leading-relaxed">
                Our services are not directed to individuals under 13 years of age. We do not knowingly collect personal information from children under 13. Members between 13–18 must have parental consent. If we discover that we have collected data from a child under 13 without parental consent, we will delete it promptly.
              </p>
            </PrivacySection>

            <PrivacySection number="9" title="Changes to This Policy">
              <p className="text-gray-300 leading-relaxed">
                We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. The updated policy will be posted on our website with a new revision date. We encourage you to review this page periodically. For significant changes, we will notify registered members via email.
              </p>
            </PrivacySection>

            <PrivacySection number="10" title="Contact Us">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/30">
                  <p className="text-gray-400 text-xs font-heading uppercase tracking-wider mb-2">Privacy Officer</p>
                  <p className="text-titan-silver">privacy@titanfitness.com</p>
                </div>
                <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/30">
                  <p className="text-gray-400 text-xs font-heading uppercase tracking-wider mb-2">General Support</p>
                  <p className="text-titan-silver">support@titanfitness.com</p>
                </div>
                <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/30">
                  <p className="text-gray-400 text-xs font-heading uppercase tracking-wider mb-2">Phone</p>
                  <p className="text-titan-silver">+91 70366 36671</p>
                </div>
                <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/30">
                  <p className="text-gray-400 text-xs font-heading uppercase tracking-wider mb-2">Address</p>
                  <p className="text-titan-silver text-sm">TITAN FITNESS, 123 Fitness Avenue, MG Road, Bangalore 560001</p>
                </div>
              </div>
            </PrivacySection>

          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function PrivacySection({ number, title, children }) {
  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-3">
        <span className="shrink-0 w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 text-sm font-bold border border-blue-500/20">
          {number}
        </span>
        {title}
      </h2>
      {children}
    </div>
  );
}