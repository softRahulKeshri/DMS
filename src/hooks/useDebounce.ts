/**
 * Custom Hook: useDebounce
 *
 * Debounces a value by delaying updates until after a specified delay.
 * Useful for optimizing API calls during user input.
 *
 * Features:
 * - Generic type support for any value type
 * - Configurable delay timing
 * - Automatic cleanup on unmount
 * - Memory leak prevention
 * 
 * Architecture decisions:
 * - Uses useEffect with cleanup for timer management
 * - Provides type-safe generic implementation
 * - Optimizes performance by reducing unnecessary updates
 * - Follows React hooks best practices
 *
 * Real-world usage:
 * - Search input optimization
 * - API call rate limiting
 * - Form validation delays
 * - Auto-save functionality
 */

import { useState, useEffect } from 'react';

/**
 * Debounce hook that delays updating a value until after specified delay
 * 
 * @param value - The value to debounce
 * @param delay - The delay in milliseconds
 * @returns The debounced value
 */
const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Set up a timer to update the debounced value after the delay
    const timeoutId = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup function to clear the timeout if value changes before delay
    return () => {
      clearTimeout(timeoutId);
    };
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
