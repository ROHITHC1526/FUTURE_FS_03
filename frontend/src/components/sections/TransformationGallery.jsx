import { useState } from 'react';
import { TRANSFORMATIONS } from '../../utils/constants';
import Badge from '../ui/Badge';
import SectionReveal from '../ui/SectionReveal';

/**
 * TITAN FITNESS — Transformation Gallery with Before/After Photo Slider
 */
export default function TransformationGallery() {
  return (
    <section className="section-padding bg-black noise-overlay">
      <div className="container-titan">
        <SectionReveal>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
            Real Results
          </p>
          <h2 className="section-title">TRANSFORMATIONS</h2>
          <p className="section-subtitle">
            Real members, real results. See the incredible transformations achieved at TITAN FITNESS.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRANSFORMATIONS.map((t, index) => (
            <SectionReveal key={t.id} delay={index * 0.1}>
              <TransformationCard transformation={t} />
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TransformationCard({ transformation: t }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const weightChange = t.weightBefore - t.weightAfter;
  const isLoss = weightChange > 0;

  const handleMove = (clientX, rect) => {
    const x = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(5, Math.min(95, x)));
  };

  return (
    <div className="glass-card overflow-hidden group">
      {/* Before/After Photo Slider */}
      <div
        className="relative h-80 md:h-96 overflow-hidden cursor-col-resize select-none"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={(e) => {
          if (isDragging) {
            handleMove(e.clientX, e.currentTarget.getBoundingClientRect());
          }
        }}
        onTouchMove={(e) => {
          handleMove(e.touches[0].clientX, e.currentTarget.getBoundingClientRect());
        }}
      >
        {/* Before Photo (full width behind) */}
        <div className="absolute inset-0">
          <img
            src={t.beforeImage}
            alt={`${t.name} before transformation`}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
          {/* Dark overlay for before side */}
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* After Photo (clipped by slider) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <img
            src={t.afterImage}
            alt={`${t.name} after transformation`}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        </div>

        {/* Slider Line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white z-10 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
          style={{ left: `${sliderPos}%` }}
        >
          {/* Slider Handle */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-lg shadow-black/50 border border-white/30">
            <svg className="w-5 h-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
            </svg>
          </div>
        </div>

        {/* Before / After Labels */}
        <div className="absolute top-3 left-3 z-10">
          <Badge variant="silver">Before</Badge>
        </div>
        <div className="absolute top-3 right-3 z-10">
          <Badge variant="silver">After</Badge>
        </div>

        {/* Weight overlay */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className="font-mono text-xs text-white/70 bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
            {t.weightBefore} KG
          </span>
        </div>
        <div className="absolute bottom-3 right-3 z-10">
          <span className="font-mono text-xs text-white/70 bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
            {t.weightAfter} KG
          </span>
        </div>

        {/* Drag hint */}
        <div className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-8 z-10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <span className="text-white/50 text-xs font-heading uppercase tracking-wider bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm">
            ← Drag to compare →
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white">
              {t.name}
            </h3>
            <p className="text-gray-400 text-sm">
              Age {t.age} · {t.duration}
            </p>
          </div>
          <Badge variant={isLoss ? 'success' : 'info'}>
            {isLoss ? '-' : '+'}{Math.abs(weightChange)}kg
          </Badge>
        </div>

        <p className="text-gray-300 text-sm leading-relaxed mb-3">
          {t.excerpt}
        </p>

        <div className="flex items-center gap-2">
          <Badge variant="silver">{t.goal}</Badge>
          <span className="text-green-400 text-xs">✓ Verified</span>
        </div>
      </div>
    </div>
  );
}
