import { HOW_IT_WORKS } from '../../utils/constants';
import SectionReveal from '../ui/SectionReveal';

/**
 * TITAN FITNESS — How It Works (3-step process)
 */
export default function HowItWorks() {
  return (
    <section className="section-padding bg-black relative">
      <div className="container-titan">
        <SectionReveal>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
            Getting Started
          </p>
          <h2 className="section-title">HOW IT WORKS</h2>
          <p className="section-subtitle">
            Your transformation journey begins with just three simple steps.
          </p>
        </SectionReveal>

        <div className="relative max-w-4xl mx-auto">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-16 left-[16.66%] right-[16.66%] h-[2px] bg-gradient-to-r from-transparent via-titan-silver/30 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {HOW_IT_WORKS.map((step, index) => (
              <SectionReveal key={step.step} delay={index * 0.15}>
                <div className="text-center relative">
                  {/* Step Number */}
                  <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-titan-silver/30 bg-gray-900 mb-6">
                    <span className="font-display text-3xl text-titan-silver">
                      {step.step}
                    </span>
                    {/* Pulse ring */}
                    <div className="absolute inset-0 rounded-full border border-titan-silver/20 animate-pulse-ring" />
                  </div>

                  {/* Icon */}
                  <div className="text-4xl mb-4">{step.icon}</div>

                  {/* Title */}
                  <h3 className="font-heading text-xl font-bold uppercase tracking-wider text-white mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
