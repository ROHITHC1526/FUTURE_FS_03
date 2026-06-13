import { Link } from 'react-router-dom';
import PageTransition from '../components/layout/PageTransition';
import { HiArrowLeft, HiDocumentText } from 'react-icons/hi';

export default function TermsOfService() {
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
            <div className="w-16 h-16 rounded-full bg-titan-silver/10 flex items-center justify-center mx-auto mb-6 border border-titan-silver/20">
              <HiDocumentText className="h-8 w-8 text-titan-silver" />
            </div>
            <h1 className="font-display text-5xl tracking-wider mb-3">TERMS OF SERVICE</h1>
            <p className="text-gray-400 text-sm font-heading uppercase tracking-wider">
              Last updated: June 2026
            </p>
          </div>

          {/* Content */}
          <div className="glass-card p-8 md:p-12 space-y-10">

            <div>
              <p className="text-gray-300 leading-relaxed">
                Welcome to TITAN FITNESS. By accessing our website, mobile application, or using our gym facilities, you agree to be bound by these Terms of Service. Please read them carefully before using our services.
              </p>
            </div>

            <TermsSection number="1" title="Membership Agreement">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>All memberships are personal and non-transferable unless approved through our formal transfer process (see Refund Policy).</li>
                <li>Members must provide accurate and truthful information during registration. False information may result in immediate termination.</li>
                <li>Membership begins on the date of purchase and continues for the selected plan duration (monthly, quarterly, or annual).</li>
                <li>Members under 18 years of age require written consent from a parent or legal guardian.</li>
                <li>TITAN FITNESS reserves the right to refuse membership to any individual at its sole discretion.</li>
              </ul>
            </TermsSection>

            <TermsSection number="2" title="Payments & Billing">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>Membership fees must be paid in advance according to the selected plan. We accept UPI, credit/debit cards, net banking, and cash at the front desk.</li>
                <li>Recurring memberships will auto-renew unless cancelled at least 48 hours before the renewal date.</li>
                <li>Failure to make timely payments may result in suspension or cancellation of membership benefits, and access to facilities will be restricted.</li>
                <li>TITAN FITNESS may revise pricing with 30 days written notice. Existing members on active plans will not be affected until their next renewal cycle.</li>
                <li>All prices are inclusive of applicable GST (18%) unless stated otherwise.</li>
              </ul>
            </TermsSection>

            <TermsSection number="3" title="Booking & Cancellation">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>Personal training sessions and group classes may require prior booking through our website or mobile app.</li>
                <li>Cancellations must be made at least 12 hours before the scheduled session. Late cancellations will be counted as attended sessions.</li>
                <li>No-shows will be charged the full session fee. Three consecutive no-shows may result in temporary booking restrictions.</li>
                <li>TITAN FITNESS reserves the right to cancel or reschedule classes due to trainer unavailability, maintenance, or unforeseen circumstances.</li>
                <li>Members affected by facility-initiated cancellations will receive full credit for the affected session.</li>
              </ul>
            </TermsSection>

            <TermsSection number="4" title="Health, Safety & Liability">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>Members are strongly advised to consult a healthcare professional before starting any fitness program, particularly if they have pre-existing medical conditions.</li>
                <li>TITAN FITNESS provides fitness guidance, not medical advice. Our trainers are certified fitness professionals, not medical practitioners.</li>
                <li>Members assume full responsibility for their physical condition during workouts. TITAN FITNESS shall not be liable for injuries resulting from improper use of equipment, overexertion, or failure to follow trainer guidance.</li>
                <li>Report any equipment malfunction or safety hazard to staff immediately. Continued use of damaged equipment is at the member's own risk.</li>
                <li>Emergency medical equipment (AED, first aid kit) is available on premises. Staff are trained in basic first aid and CPR.</li>
              </ul>
            </TermsSection>

            <TermsSection number="5" title="Code of Conduct">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>Members are expected to maintain respectful behavior toward staff, trainers, and fellow members at all times.</li>
                <li>Harassment, discrimination, intimidation, or any form of aggressive behavior will not be tolerated and may result in immediate membership termination without refund.</li>
                <li>Proper gym attire and clean indoor footwear are mandatory. Members must carry a towel and wipe down equipment after use.</li>
                <li>Photography and videography inside the gym require prior permission from management.</li>
                <li>Personal belongings are the member's responsibility. Use lockers provided. TITAN FITNESS is not liable for lost, stolen, or damaged items.</li>
                <li>Food consumption is restricted to designated areas. Alcohol and tobacco products are strictly prohibited on premises.</li>
              </ul>
            </TermsSection>

            <TermsSection number="6" title="Facility Usage">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li><strong className="text-white">Basic Plan:</strong> Access from 6:00 AM to 10:00 PM. Premium and Elite members enjoy 24/7 access.</li>
                <li>Members must scan their ID/app at entry. Allowing non-members to enter using your credentials is a violation and may result in termination.</li>
                <li>Equipment must be returned to its designated position after use. Dropping weights intentionally is prohibited except in designated zones.</li>
                <li>TITAN FITNESS may temporarily close facilities for maintenance, renovations, or public health emergencies. Members will be notified in advance where possible.</li>
              </ul>
            </TermsSection>

            <TermsSection number="7" title="Intellectual Property">
              <p className="text-gray-300 leading-relaxed">
                All content on the TITAN FITNESS website and application — including logos, workout plans, AI-generated recommendations, images, text, and software — is the intellectual property of TITAN FITNESS Pvt. Ltd. Unauthorized reproduction, distribution, or commercial use of our content is strictly prohibited and may result in legal action under the Indian Copyright Act, 1957.
              </p>
            </TermsSection>

            <TermsSection number="8" title="AI & Technology Services">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>Our AI-powered tools (BMI calculator, diet planner, workout recommendations) are designed for informational purposes and should not replace professional medical or nutritional advice.</li>
                <li>Body transformation tracking and AI analysis are tools to assist your journey. Results may vary based on individual factors.</li>
                <li>We use cookies and analytics to improve user experience. By using our platform, you consent to our data collection practices as outlined in our Privacy Policy.</li>
              </ul>
            </TermsSection>

            <TermsSection number="9" title="Termination">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>TITAN FITNESS may terminate or suspend your membership immediately, without prior notice, for violations of these Terms of Service.</li>
                <li>Upon termination, your right to access facilities and services ceases immediately.</li>
                <li>In cases of termination for cause (misconduct, fraud, violation of rules), no refund will be provided.</li>
                <li>Members may voluntarily terminate their membership by contacting support. Refund eligibility will be determined per our Refund Policy.</li>
              </ul>
            </TermsSection>

            <TermsSection number="10" title="Governing Law & Dispute Resolution">
              <p className="text-gray-300 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or related to these Terms shall first be attempted to be resolved through mediation. If mediation fails, disputes shall be subject to the exclusive jurisdiction of the courts of Bangalore, Karnataka. The language of all proceedings shall be English.
              </p>
            </TermsSection>

            <TermsSection number="11" title="Changes to Terms">
              <p className="text-gray-300 leading-relaxed">
                TITAN FITNESS reserves the right to update or modify these Terms of Service at any time. Changes will be posted on our website with an updated revision date. Continued use of our services after such changes constitutes acceptance of the revised terms. We will notify members of significant changes via email.
              </p>
            </TermsSection>

            <TermsSection number="12" title="Contact Information">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/30">
                  <p className="text-gray-400 text-xs font-heading uppercase tracking-wider mb-2">Email</p>
                  <p className="text-titan-silver">support@titanfitness.com</p>
                </div>
                <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/30">
                  <p className="text-gray-400 text-xs font-heading uppercase tracking-wider mb-2">Phone</p>
                  <p className="text-titan-silver">+91 70366 36671</p>
                </div>
              </div>
            </TermsSection>

          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function TermsSection({ number, title, children }) {
  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-3">
        <span className="shrink-0 w-8 h-8 rounded-full bg-titan-silver/10 flex items-center justify-center text-titan-silver text-sm font-bold border border-titan-silver/20">
          {number}
        </span>
        {title}
      </h2>
      {children}
    </div>
  );
}