import { Link } from 'react-router-dom';
import PageTransition from '../components/layout/PageTransition';
import { HiArrowLeft, HiShieldCheck } from 'react-icons/hi';

export default function RefundPolicy() {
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
            <div className="w-16 h-16 rounded-full bg-titan-gold/10 flex items-center justify-center mx-auto mb-6 border border-titan-gold/20">
              <HiShieldCheck className="h-8 w-8 text-titan-gold" />
            </div>
            <h1 className="font-display text-5xl tracking-wider mb-3">REFUND POLICY</h1>
            <p className="text-gray-400 text-sm font-heading uppercase tracking-wider">
              Last updated: June 2026
            </p>
          </div>

          {/* Content */}
          <div className="glass-card p-8 md:p-12 space-y-10">

            <div>
              <p className="text-gray-300 leading-relaxed">
                At TITAN FITNESS, we are committed to your satisfaction. We understand that circumstances change, and we want to make the refund process as smooth as possible. Please read this policy carefully before making a purchase.
              </p>
            </div>

            <PolicySection number="1" title="Membership Refunds">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>
                  <strong className="text-white">Within 48 Hours of Purchase:</strong> Full refund, no questions asked. If you signed up and changed your mind within 48 hours, we will process a complete refund to your original payment method.
                </li>
                <li>
                  <strong className="text-white">Within 7 Days:</strong> Pro-rated refund minus a ₹199 processing fee. If you've used the gym facilities, we will deduct the per-day cost before issuing the refund.
                </li>
                <li>
                  <strong className="text-white">After 7 Days:</strong> Membership fees are non-refundable once the 7-day window has passed. However, you may freeze your membership (see Section 4) or transfer it to another person (see Section 5).
                </li>
                <li>
                  <strong className="text-white">Annual Memberships:</strong> Annual plans may be cancelled within 14 days for a full refund, or within 30 days for a pro-rated refund minus one month's fees.
                </li>
              </ul>
            </PolicySection>

            <PolicySection number="2" title="Personal Training Session Refunds">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>
                  <strong className="text-white">Unused Sessions:</strong> Unused personal training sessions from a purchased package may be refunded at 80% of the remaining session value within 30 days of purchase.
                </li>
                <li>
                  <strong className="text-white">Cancellation Policy:</strong> Sessions must be cancelled at least 12 hours in advance. Late cancellations or no-shows will be counted as used sessions and are non-refundable.
                </li>
                <li>
                  <strong className="text-white">Trainer Unavailability:</strong> If your trainer is unavailable and we cannot provide a suitable replacement, you will receive a full credit or refund for the affected session.
                </li>
                <li>
                  <strong className="text-white">Free Consultations:</strong> Complimentary consultation sessions are non-chargeable and therefore do not qualify for refunds.
                </li>
              </ul>
            </PolicySection>

            <PolicySection number="3" title="Group Class Refunds">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>
                  <strong className="text-white">Class Packs:</strong> Unused class credits from purchased class packs are refundable within 30 days at 80% value.
                </li>
                <li>
                  <strong className="text-white">Drop-in Classes:</strong> Single class drop-in fees are non-refundable once the class has commenced.
                </li>
                <li>
                  <strong className="text-white">Cancelled Classes:</strong> If TITAN FITNESS cancels a class, affected participants will receive a full credit automatically applied to their account.
                </li>
              </ul>
            </PolicySection>

            <PolicySection number="4" title="Membership Freeze">
              <p className="text-gray-300 leading-relaxed mb-4">
                Instead of a refund, you may choose to freeze your membership under the following conditions:
              </p>
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>
                  <strong className="text-white">Medical Reasons:</strong> Freeze for up to 90 days with a valid medical certificate. No freeze fee applies.
                </li>
                <li>
                  <strong className="text-white">Travel / Personal Reasons:</strong> Premium and Elite members can freeze for up to 30 days per year at no additional charge. Basic members may freeze for ₹199/month.
                </li>
                <li>
                  <strong className="text-white">Extended Freeze:</strong> Freezes beyond the standard allowance will be charged at 25% of your monthly membership fee per month of freeze.
                </li>
              </ul>
            </PolicySection>

            <PolicySection number="5" title="Membership Transfer">
              <ul className="list-disc pl-5 space-y-3 text-gray-300 leading-relaxed">
                <li>
                  Active memberships can be transferred to another individual for a one-time transfer fee of ₹499.
                </li>
                <li>
                  The recipient must complete a new registration and agree to our Terms of Service.
                </li>
                <li>
                  Transfers are limited to one per membership period (monthly/annually).
                </li>
                <li>
                  Promotional or discounted memberships may not be transferable.
                </li>
              </ul>
            </PolicySection>

            <PolicySection number="6" title="How to Request a Refund">
              <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 space-y-3 text-gray-300 leading-relaxed">
                <p className="text-white font-heading uppercase tracking-wider text-sm mb-4">Refund Process:</p>
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-titan-silver/10 flex items-center justify-center text-titan-silver text-sm font-bold border border-titan-silver/20">1</span>
                  <p>Email us at <span className="text-titan-gold">support@titanfitness.com</span> with your membership ID, reason for refund, and preferred refund method.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-titan-silver/10 flex items-center justify-center text-titan-silver text-sm font-bold border border-titan-silver/20">2</span>
                  <p>Our team will review your request within <strong className="text-white">3 business days</strong>.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-titan-silver/10 flex items-center justify-center text-titan-silver text-sm font-bold border border-titan-silver/20">3</span>
                  <p>Approved refunds are processed within <strong className="text-white">7–10 business days</strong> to your original payment method.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-titan-silver/10 flex items-center justify-center text-titan-silver text-sm font-bold border border-titan-silver/20">4</span>
                  <p>You will receive an email confirmation once the refund has been initiated.</p>
                </div>
              </div>
            </PolicySection>

            <PolicySection number="7" title="Non-Refundable Items">
              <ul className="list-disc pl-5 space-y-2 text-gray-300 leading-relaxed">
                <li>Registration or joining fees (if applicable during promotions)</li>
                <li>TITAN Merchandise (apparel, accessories, supplements)</li>
                <li>Used or expired session credits</li>
                <li>Special event or workshop fees after the event date</li>
                <li>Referral credits and promotional vouchers</li>
              </ul>
            </PolicySection>

            <PolicySection number="8" title="Disputes & Exceptions">
              <p className="text-gray-300 leading-relaxed">
                If you believe your refund request was incorrectly denied, you may escalate the matter by contacting our Grievance Officer at <span className="text-titan-gold">grievance@titanfitness.com</span>. We are committed to fair resolution and will respond within 5 business days. TITAN FITNESS reserves the right to make exceptions to this policy on a case-by-case basis at its sole discretion.
              </p>
            </PolicySection>

            <PolicySection number="9" title="Contact Information">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/30">
                  <p className="text-gray-400 text-xs font-heading uppercase tracking-wider mb-2">Email</p>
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
                <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/30">
                  <p className="text-gray-400 text-xs font-heading uppercase tracking-wider mb-2">Support Hours</p>
                  <p className="text-titan-silver text-sm">Mon–Sat: 9 AM – 8 PM IST</p>
                </div>
              </div>
            </PolicySection>

          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function PolicySection({ number, title, children }) {
  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-3">
        <span className="shrink-0 w-8 h-8 rounded-full bg-titan-gold/10 flex items-center justify-center text-titan-gold text-sm font-bold border border-titan-gold/20">
          {number}
        </span>
        {title}
      </h2>
      {children}
    </div>
  );
}
