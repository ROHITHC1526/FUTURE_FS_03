import { SERVICES } from '../../utils/constants';
import Card from '../ui/Card';
import SectionReveal from '../ui/SectionReveal';

/**
 * TITAN FITNESS — Services Section
 */
export default function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-gray-900 noise-overlay">
      <div className="container-titan">
        <SectionReveal>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
            What We Offer
          </p>
          <h2 className="section-title">OUR SERVICES</h2>
          <p className="section-subtitle">
            World-class facilities and expert guidance to transform every aspect of your fitness journey.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <SectionReveal key={service.id} delay={index * 0.1}>
              <Card className="p-8 h-full group cursor-pointer">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="font-heading text-xl font-bold uppercase tracking-wider text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-titan-silver font-heading text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">

                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Card>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
