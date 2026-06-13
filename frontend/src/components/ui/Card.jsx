/**
 * TITAN FITNESS — Glassmorphism Card Component
 */
export default function Card({
  children,
  variant = 'default',
  hover = true,
  className = '',
  onClick,
  ...props
}) {
  const variantClasses = {
    default: 'glass-card',
    featured: 'glass-card border-titan-silver/30',
    gold: 'glass-card border-titan-gold/30',
  };

  const hoverClasses = hover
    ? 'gradient-border hover:scale-[1.02] hover:bg-white/[0.06] transition-all duration-400'
    : '';

  return (
    <div
      className={`${variantClasses[variant]} ${hoverClasses} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
}
