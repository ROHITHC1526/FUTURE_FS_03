import TransformationGallery from '../components/sections/TransformationGallery';
import SuccessStoriesSection from '../components/sections/SuccessStoriesSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import PageTransition from '../components/layout/PageTransition';
import SectionReveal from '../components/ui/SectionReveal';

export default function SuccessStoriesPage() {
  return (
    <PageTransition>
      <section className="relative pt-32 pb-10 bg-black noise-overlay">
        <div className="container-titan text-center">
          <SectionReveal>
            <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver mb-4">
              Real Results
            </p>
            <h1 className="font-display text-6xl md:text-8xl tracking-wider mb-4">
              TRANSFORMATIONS
            </h1>
            <p className="font-body text-gray-200 text-lg max-w-2xl mx-auto font-light">
              Real members, real results. Be inspired by the incredible journeys of TITAN FITNESS members.
            </p>
          </SectionReveal>
        </div>
      </section>
      <TransformationGallery />
      <SuccessStoriesSection />
      <TestimonialsSection />
    </PageTransition>
  );
}
