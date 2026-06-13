/**
 * TITAN FITNESS — Skeleton Loading Component
 */
export default function Skeleton({ className = '', variant = 'rect', count = 1 }) {
  const baseClass = 'animate-pulse bg-gray-700 rounded';
  const variants = {
    rect: 'h-4 w-full',
    circle: 'h-12 w-12 rounded-full',
    card: 'h-48 w-full rounded-xl',
    title: 'h-8 w-3/4',
    text: 'h-4 w-full',
    avatar: 'h-16 w-16 rounded-full',
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`${baseClass} ${variants[variant]}`} />
      ))}
    </div>
  );
}
