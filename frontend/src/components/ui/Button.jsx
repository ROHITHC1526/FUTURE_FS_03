import { useCallback } from 'react';

/**
 * TITAN FITNESS — Reusable Button Component
 * Variants: primary, outline, ghost, gold, danger
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  loading = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  ...props
}) {
  const handleClick = useCallback(
    (e) => {
      // Ripple effect
      const btn = e.currentTarget;
      const ripple = document.createElement('span');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.className = 'ripple';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);

      if (onClick && !disabled && !loading) onClick(e);
    },
    [onClick, disabled, loading]
  );

  const baseClasses =
    'relative inline-flex items-center justify-center font-heading font-semibold uppercase tracking-widest overflow-hidden transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-titan-silver/30 disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-8 py-3 text-sm',
    lg: 'px-10 py-4 text-base',
  };

  const variantClasses = {
    primary:
      'bg-gradient-to-br from-titan-silver to-titan-silver-light text-black hover:shadow-[0_8px_30px_rgba(192,192,192,0.3)] hover:-translate-y-0.5 active:translate-y-0',
    outline:
      'border border-titan-silver text-titan-silver bg-transparent hover:bg-titan-silver/10 hover:shadow-[0_8px_30px_rgba(192,192,192,0.15)] hover:-translate-y-0.5',
    ghost:
      'border border-gray-600 text-gray-200 bg-transparent hover:border-titan-silver hover:text-titan-silver hover:bg-titan-silver/5',
    gold: 'bg-gradient-to-br from-titan-gold to-titan-gold-light text-black hover:shadow-[0_8px_30px_rgba(201,168,76,0.3)] hover:-translate-y-0.5',
    danger:
      'bg-danger/90 text-white hover:bg-danger hover:shadow-[0_8px_30px_rgba(255,59,59,0.3)] hover:-translate-y-0.5',
  };

  return (
    <button
      type={type}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      onClick={handleClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {Icon && iconPosition === 'left' && !loading && <Icon className="mr-2 h-4 w-4" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="ml-2 h-4 w-4" />}
    </button>
  );
}
