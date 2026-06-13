import MembershipSection from '../components/sections/MembershipSection';
import FAQSection from '../components/sections/FAQSection';
import PageTransition from '../components/layout/PageTransition';
import SectionReveal from '../components/ui/SectionReveal';

export default function MembershipPage() {
  return (
    <PageTransition>
      <section className="relative pt-32 pb-10 bg-black noise-overlay">
        <div className="container-titan text-center">
          <SectionReveal>
            <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver mb-4">
              Invest In Yourself
            </p>
            <h1 className="font-display text-6xl md:text-8xl tracking-wider mb-4">
              MEMBERSHIP
            </h1>
            <p className="font-body text-gray-200 text-lg max-w-2xl mx-auto font-light">
              Choose the perfect plan for your fitness goals. All plans include access to our state-of-the-art facility.
            </p>
          </SectionReveal>
        </div>
      </section>
      <MembershipSection />
      <FAQSection />
    </PageTransition>
  );
}
