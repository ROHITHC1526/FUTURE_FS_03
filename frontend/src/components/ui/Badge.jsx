/**
 * TITAN FITNESS — Badge Component
 */
export default function Badge({ children, variant = 'silver', className = '' }) {
  const variantClasses = {
    silver: 'badge-silver',
    gold: 'badge-gold',
    success: 'bg-success/15 text-success border border-success/30 inline-flex items-center px-3 py-1 rounded-full text-xs font-heading font-semibold uppercase tracking-wider',
    danger: 'bg-danger/15 text-danger border border-danger/30 inline-flex items-center px-3 py-1 rounded-full text-xs font-heading font-semibold uppercase tracking-wider',
    info: 'bg-info/15 text-info border border-info/30 inline-flex items-center px-3 py-1 rounded-full text-xs font-heading font-semibold uppercase tracking-wider',
  };

  return (
    <span className={`${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
}
