import BlogSection from '../components/sections/BlogSection';
import PageTransition from '../components/layout/PageTransition';
import SectionReveal from '../components/ui/SectionReveal';

export default function BlogPage() {
  return (
    <PageTransition>
      <section className="relative pt-32 pb-10 bg-black noise-overlay">
        <div className="container-titan text-center">
          <SectionReveal>
            <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver mb-4">
              Knowledge Hub
            </p>
            <h1 className="font-display text-6xl md:text-8xl tracking-wider mb-4">
              BLOG
            </h1>
            <p className="font-body text-gray-200 text-lg max-w-2xl mx-auto font-light">
              Expert articles on training, nutrition, mindset, and the science behind body transformation.
            </p>
          </SectionReveal>
        </div>
      </section>
      <BlogSection />
    </PageTransition>
  );
}
