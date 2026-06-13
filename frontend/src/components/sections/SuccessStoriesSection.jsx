import { Link } from 'react-router-dom';
import { TRANSFORMATIONS } from '../../utils/constants';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import SectionReveal from '../ui/SectionReveal';

/**
 * TITAN FITNESS — Success Stories Section (featured on landing page)
 */
export default function SuccessStoriesSection() {
  return (
    <section className="section-padding bg-gray-900 noise-overlay">
      <div className="container-titan">
        <SectionReveal>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
            Inspiring Journeys
          </p>
          <h2 className="section-title">SUCCESS STORIES</h2>
          <p className="section-subtitle">
            Real people, real transformations. Get inspired by our members' incredible journeys.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRANSFORMATIONS.map((t, index) => {
            const change = t.weightBefore - t.weightAfter;
            const isLoss = change > 0;
            return (
              <SectionReveal key={t.id} delay={index * 0.1}>
                <div className="glass-card overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform duration-300">
                  {/* Before/After Photo Split */}
                  <div className="relative h-56 overflow-hidden">
                    {/* Before photo (left half) */}
                    <div className="absolute inset-0 w-1/2">
                      <img
                        src={t.beforeImage}
                        alt={`${t.name} before`}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute bottom-2 left-2">
                        <span className="text-[9px] font-heading uppercase tracking-widest text-white/60 bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
                          Before
                        </span>
                      </div>
                    </div>

                    {/* After photo (right half) */}
                    <div className="absolute inset-0 left-1/2 w-1/2">
                      <img
                        src={t.afterImage}
                        alt={`${t.name} after`}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                      <div className="absolute bottom-2 right-2">
                        <span className="text-[9px] font-heading uppercase tracking-widest text-white/60 bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
                          After
                        </span>
                      </div>
                    </div>

                    {/* Center divider */}
                    <div className="absolute inset-y-0 left-1/2 w-0.5 bg-white/30 z-10" />

                    {/* Change badge */}
                    <div className="absolute top-3 right-3 z-10">
                      <Badge variant={isLoss ? 'success' : 'info'}>
                        {isLoss ? '-' : '+'}{Math.abs(change)}kg
                      </Badge>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-heading text-base font-bold uppercase tracking-wider text-white mb-1">
                      {t.name}
                    </h3>
                    <p className="text-gray-400 text-xs mb-2">
                      Age {t.age} · {t.duration} · {t.goal}
                    </p>
                    <p className="text-gray-300 text-xs leading-relaxed line-clamp-2">
                      {t.excerpt}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-green-400 text-xs">✓ Verified</span>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>

        <SectionReveal delay={0.4}>
          <div className="text-center mt-10">
            <Link to="/success-stories">
              <Button variant="outline">View All Success Stories</Button>
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
