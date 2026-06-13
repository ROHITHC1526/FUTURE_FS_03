import { forwardRef } from 'react';

/**
 * TITAN FITNESS — Input Component with floating label
 */
const Input = forwardRef(function Input(
  {
    label,
    error,
    icon: Icon,
    className = '',
    type = 'text',
    ...props
  },
  ref
) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <input
          ref={ref}
          type={type}
          className={`input-field ${Icon ? 'pl-10' : ''} ${
            error ? 'border-danger focus:border-danger' : ''
          }`}
          placeholder={label}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-xs text-danger font-body">{error}</p>
      )}
    </div>
  );
});

export default Input;
