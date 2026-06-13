import { useIntersection } from '../../hooks/useIntersection';

/**
 * TITAN FITNESS — Section Reveal Wrapper
 * Animates children into view on scroll
 */
export default function SectionReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) {
  const [ref, isVisible] = useIntersection({ threshold: 0.1 });

  const directionStyles = {
    up: { transform: isVisible ? 'translateY(0)' : 'translateY(50px)' },
    down: { transform: isVisible ? 'translateY(0)' : 'translateY(-50px)' },
    left: { transform: isVisible ? 'translateX(0)' : 'translateX(-50px)' },
    right: { transform: isVisible ? 'translateX(0)' : 'translateX(50px)' },
    none: {},
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        ...directionStyles[direction],
        transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
