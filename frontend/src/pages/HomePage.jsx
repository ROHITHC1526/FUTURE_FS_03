import HeroSection from '../components/hero/HeroSection';
import HeroCounters from '../components/hero/HeroCounters';
import QuotesCarousel from '../components/sections/QuotesCarousel';
import ServicesSection from '../components/sections/ServicesSection';
import HowItWorks from '../components/sections/HowItWorks';
import TrainersSection from '../components/sections/TrainersSection';
import TransformationGallery from '../components/sections/TransformationGallery';
import MembershipSection from '../components/sections/MembershipSection';
import SuccessStoriesSection from '../components/sections/SuccessStoriesSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import BMICalculator from '../components/tools/BMICalculator';
import DietPlanner from '../components/tools/DietPlanner';
import BlogSection from '../components/sections/BlogSection';
import NewsletterSection from '../components/sections/NewsletterSection';
import FAQSection from '../components/sections/FAQSection';
import ContactSection from '../components/sections/ContactSection';
import PageTransition from '../components/layout/PageTransition';

/**
 * TITAN FITNESS — Home Page
 * Assembles all 18 landing page sections in order
 */
export default function HomePage() {
  return (
    <PageTransition>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Stats Counter Bar */}
      <HeroCounters />

      {/* Divider */}
      <div className="section-divider" />

      {/* 3. Motivational Quotes Carousel */}
      <QuotesCarousel />

      {/* 4. Services Section */}
      <ServicesSection />

      {/* Divider */}
      <div className="section-divider" />

      {/* 5. How It Works */}
      <HowItWorks />

      {/* 6. Trainers Section */}
      <TrainersSection />

      {/* Divider */}
      <div className="section-divider" />

      {/* 7. Transformation Gallery */}
      <TransformationGallery />

      {/* 8. Membership Plans */}
      <MembershipSection />

      {/* Divider */}
      <div className="section-divider" />

      {/* 9. Success Stories */}
      <SuccessStoriesSection />

      {/* 10. Testimonials */}
      <TestimonialsSection />

      {/* Divider */}
      <div className="section-divider" />

      {/* 11. BMI Calculator */}
      <BMICalculator />

      {/* 12. Diet Planner Preview */}
      <DietPlanner />

      {/* Divider */}
      <div className="section-divider" />

      {/* 13. Blog Preview */}
      <BlogSection />

      {/* 14. Newsletter + Referral CTA */}
      <NewsletterSection />

      {/* 15. FAQ */}
      <FAQSection />

      {/* 16. Contact Section */}
      <ContactSection />
    </PageTransition>
  );
}
