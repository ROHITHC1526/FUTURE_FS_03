import { useState } from 'react';
import Button from '../ui/Button';
import SectionReveal from '../ui/SectionReveal';

/**
 * TITAN FITNESS — Newsletter + Referral CTA Section
 */
export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setEmail('');
    }
  };

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-titan-silver/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-titan-gold/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container-titan relative z-10 max-w-3xl">
        <SectionReveal>
          <div className="text-center">
            <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver mb-4">
              Stay Connected
            </p>
            <h2 className="font-display text-4xl md:text-6xl tracking-wider mb-4">
              JOIN THE TITAN FAMILY
            </h2>
            <p className="text-gray-300 text-lg font-light mb-8">
              Get weekly workout tips, nutrition advice, and exclusive member deals delivered to your inbox.
            </p>

            {/* Newsletter Form */}
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-8">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="input-field flex-1"
                required
              />
              <Button type="submit" disabled={submitted}>
                {submitted ? '✓ Subscribed!' : 'Subscribe'}
              </Button>
            </form>

            <p className="text-gray-500 text-xs mb-10">
              Join 12,000+ subscribers. No spam, unsubscribe anytime.
            </p>

            {/* Referral CTA */}
            <div className="glass-card p-6 inline-block">
              <div className="flex items-center gap-4">
                <span className="text-4xl">🎁</span>
                <div className="text-left">
                  <p className="font-heading text-lg font-bold text-white uppercase tracking-wider">
                    Refer a Friend, Get 10% Off
                  </p>
                  <p className="text-gray-400 text-sm">
                    Share your unique referral code and both you and your friend save on membership.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
