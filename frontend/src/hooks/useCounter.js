import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook for animated counting with easing
 * @param {number} end - Target number
 * @param {Object} options
 * @param {number} options.duration - Animation duration in ms
 * @param {boolean} options.start - Whether to start counting
 * @param {string} options.suffix - Suffix to append (e.g., '+')
 * @returns {string} The current formatted count value
 */
export function useCounter(end, { duration = 2000, start = false, suffix = '' } = {}) {
  const [count, setCount] = useState(0);
  const frameRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (!start) {
      setCount(0);
      return;
    }

    startTimeRef.current = null;

    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      
      setCount(Math.floor(easedProgress * end));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [end, duration, start]);

  const formatted = count.toLocaleString() + suffix;
  return formatted;
}

export default useCounter;
