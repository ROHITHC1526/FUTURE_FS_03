import { useIntersection } from '../../hooks/useIntersection';
import { useCounter } from '../../hooks/useCounter';
import { STATS } from '../../utils/constants';

/**
 * TITAN FITNESS — Animated Stats Counter Bar
 */
export default function HeroCounters() {
  const [ref, isVisible] = useIntersection({ threshold: 0.3 });

  return (
    <div
      ref={ref}
      className="relative py-16 bg-gray-900/80 backdrop-blur-sm border-y border-gray-600/30"
    >
      <div className="container-titan">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, index) => (
            <CounterItem
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              isVisible={isVisible}
              delay={index * 200}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function CounterItem({ value, suffix, label, isVisible, delay }) {
  const count = useCounter(value, {
    duration: 2000 + delay,
    start: isVisible,
    suffix,
  });

  return (
    <div className="text-center">
      <div className="stat-value mb-2">{count}</div>
      <div className="font-heading text-sm uppercase tracking-widest text-gray-400">
        {label}
      </div>
    </div>
  );
}
