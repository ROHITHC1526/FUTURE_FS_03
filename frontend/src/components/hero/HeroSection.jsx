import { useEffect, useRef, useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import Hero3DScene from './Hero3DScene';
import HeroCTA from './HeroCTA';

/**
 * TITAN FITNESS — Full Hero Section (100vh)
 */
export default function HeroSection() {
  const headlineRef = useRef(null);
  const [headlineVisible, setHeadlineVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeadlineVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const headlineText = 'TRANSFORM YOUR BODY INTO YOUR GREATEST ';
  const letters = headlineText.split('');

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* 3D Background */}
      <Suspense fallback={<div className="absolute inset-0 bg-black" />}>
        <Hero3DScene />
      </Suspense>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 z-[1]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Headline - letter by letter */}
        <h1
          ref={headlineRef}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wider leading-[1.05] mb-6"
        >
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 30 }}
              animate={headlineVisible ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.4,
                delay: 0.5 + i * 0.025,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ display: letter === ' ' ? 'inline' : 'inline-block' }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          className="font-body text-base sm:text-lg md:text-xl text-gray-200 font-light max-w-2xl mx-auto"
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={headlineVisible ? { opacity: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.8, delay: 2.0 }}
        >
          AI-Powered Fitness, Nutrition & Transformation Tracking
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headlineVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 2.4 }}
        >
          <HeroCTA />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
      >
        <span className="font-heading text-xs uppercase tracking-[0.3em] text-gray-400">
          Scroll Down
        </span>
        <motion.div
          className="w-5 h-8 border-2 border-gray-400 rounded-full flex justify-center pt-1"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1.5 h-1.5 bg-titan-silver rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
