import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQS } from '../../utils/constants';
import SectionReveal from '../ui/SectionReveal';
import { HiChevronDown } from 'react-icons/hi';

/**
 * TITAN FITNESS — FAQ Accordion Section with Category Tabs
 */
export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState('General');
  const [openIndex, setOpenIndex] = useState(null);

  const categories = FAQS.map((f) => f.category);
  const currentFAQ = FAQS.find((f) => f.category === activeCategory);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding bg-black noise-overlay">
      <div className="container-titan max-w-3xl">
        <SectionReveal>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
            Got Questions?
          </p>
          <h2 className="section-title">FAQ</h2>
          <p className="section-subtitle">
            Find answers to commonly asked questions about TITAN FITNESS.
          </p>
        </SectionReveal>

        {/* Category Tabs */}
        <SectionReveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
                className={`px-5 py-2 rounded-full font-heading text-xs uppercase tracking-wider transition-all ${
                  activeCategory === cat
                    ? 'bg-titan-silver text-black'
                    : 'bg-white/5 text-gray-400 border border-gray-600 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </SectionReveal>

        {/* Accordion */}
        <SectionReveal delay={0.2}>
          <div className="space-y-3">
            {currentFAQ?.questions.map((item, index) => (
              <div
                key={index}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="font-heading text-sm md:text-base font-semibold text-white pr-4">
                    {item.q}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <HiChevronDown className="h-5 w-5 text-titan-silver shrink-0" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-5 border-t border-gray-600/30 pt-4">
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
