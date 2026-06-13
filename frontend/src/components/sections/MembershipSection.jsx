import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { MEMBERSHIP_PLANS } from '../../utils/constants';
import { openAuthModal } from '../../store/uiSlice';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import SectionReveal from '../ui/SectionReveal';
import { HiCheck, HiX } from 'react-icons/hi';
import toast from 'react-hot-toast';

/**
 * TITAN FITNESS — Membership Plans Section
 */
export default function MembershipSection() {
  const [annual, setAnnual] = useState(false);
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((s) => s.auth);

  const handleChoosePlan = (planName) => {
    if (!isAuthenticated) {
      dispatch(openAuthModal());
    } else {
      toast.success(`You selected the ${planName} plan! Our team will contact you.`, {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
        duration: 5000,
      });
    }
  };

  return (
    <section id="membership" className="section-padding bg-gray-900 noise-overlay">
      <div className="container-titan">
        <SectionReveal>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
            Choose Your Plan
          </p>
          <h2 className="section-title">MEMBERSHIP</h2>
          <p className="section-subtitle">
            Invest in yourself. Choose the plan that fits your ambitions.
          </p>
        </SectionReveal>

        {/* Annual Toggle */}
        <SectionReveal delay={0.1}>
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`font-heading text-sm uppercase tracking-wider ${!annual ? 'text-white' : 'text-gray-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
                annual ? 'bg-titan-silver' : 'bg-gray-600'
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 rounded-full bg-black transition-transform duration-300 ${
                  annual ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`font-heading text-sm uppercase tracking-wider ${annual ? 'text-white' : 'text-gray-400'}`}>
              Annual
            </span>
            {annual && (
              <Badge variant="success">Save 20%</Badge>
            )}
          </div>
        </SectionReveal>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {MEMBERSHIP_PLANS.map((plan, index) => {
            const price = annual ? Math.round(plan.price * 0.8) : plan.price;
            const isPopular = plan.badge === 'MOST POPULAR';
            const isElite = plan.badge === 'ELITE';

            return (
              <SectionReveal key={plan.id} delay={index * 0.1}>
                <Card
                  variant={isElite ? 'gold' : isPopular ? 'featured' : 'default'}
                  className={`p-8 relative ${isPopular ? 'md:-mt-4 md:mb-4 ring-1 ring-titan-silver/50' : ''}`}
                  hover={false}
                >
                  {/* Badge */}
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge variant={isElite ? 'gold' : 'silver'}>{plan.badge}</Badge>
                    </div>
                  )}

                  {/* Plan Name */}
                  <h3 className="font-display text-3xl tracking-wider text-center mb-2 mt-2">
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="text-center mb-8">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-gray-400 text-lg">₹</span>
                      <span className={`font-mono text-5xl font-bold ${
                        isElite ? 'text-titan-gold' : 'text-white'
                      }`}>
                        {price.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm font-heading mt-1">
                      /{annual ? 'month (billed annually)' : 'month'}
                    </p>
                    {annual && (
                      <p className="text-gray-500 text-xs line-through mt-1">
                        ₹{plan.price.toLocaleString()}/month
                      </p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm">
                        {feature.included ? (
                          <HiCheck className="h-5 w-5 text-success shrink-0" />
                        ) : (
                          <HiX className="h-5 w-5 text-gray-600 shrink-0" />
                        )}
                        <span className={feature.included ? 'text-gray-200' : 'text-gray-500'}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant={isElite ? 'gold' : isPopular ? 'primary' : 'outline'}
                    className="w-full"
                    onClick={() => handleChoosePlan(plan.name)}
                  >
                    {isPopular ? 'Get Started' : 'Choose Plan'}
                  </Button>
                </Card>
              </SectionReveal>
            );
          })}
        </div>

        {/* Referral note */}
        <SectionReveal delay={0.4}>
          <p className="text-center text-gray-400 text-sm mt-8">
            🎉 Refer a friend and get an additional <span className="text-titan-silver font-semibold">10% off</span> your membership!
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
