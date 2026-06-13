import TrainersSection from '../components/sections/TrainersSection';
import PageTransition from '../components/layout/PageTransition';
import SectionReveal from '../components/ui/SectionReveal';

export default function TrainersPage() {
  return (
    <PageTransition>
      <section className="relative pt-32 pb-10 bg-black noise-overlay">
        <div className="container-titan text-center">
          <SectionReveal>
            <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver mb-4">
              Expert Guidance
            </p>
            <h1 className="font-display text-6xl md:text-8xl tracking-wider mb-4">
              OUR TRAINERS
            </h1>
            <p className="font-body text-gray-200 text-lg max-w-2xl mx-auto font-light">
              Certified professionals with decades of combined experience. Hover over cards to see full bios and book a session.
            </p>
          </SectionReveal>
        </div>
      </section>
      <TrainersSection />
    </PageTransition>
  );
}
