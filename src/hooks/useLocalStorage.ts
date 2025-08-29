import { useState, useEffect, useCallback } from "react";
import { safeJsonParse } from "@/utils";

/**
 * Custom Hook: useLocalStorage
 *
 * A robust hook for managing localStorage state with React.
 *
 * Features:
 * - Synchronizes React state with localStorage
 * - Handles JSON serialization/deserialization
 * - Provides error handling for localStorage operations
 * - TypeScript support with generic types
 * - SSR-safe (doesn't break on server-side rendering)
 * - Automatic state updates when localStorage changes externally
 *
 * Design decisions:
 * - Uses generic type T for type safety
 * - Handles localStorage errors gracefully (quota exceeded, disabled storage)
 * - Provides both value and setter, similar to useState API
 * - Uses useCallback to prevent unnecessary re-renders
 *
 * Performance considerations:
 * - Only reads from localStorage on mount
 * - Batches localStorage writes
 * - Memoizes setter function
 *
 * @param key - localStorage key
 * @param initialValue - Initial value if key doesn't exist
 * @returns [value, setValue] tuple similar to useState
 *
 * Example usage:
 * const [user, setUser] = useLocalStorage<User>('user', null)
 * const [theme, setTheme] = useLocalStorage('theme', 'light')
 */

type SetValue<T> = (value: T | ((prevValue: T) => T)) => void;

const useLocalStorage = <T>(key: string, initialValue: T): [T, SetValue<T>] => {
  /**
   * Initialize state with value from localStorage or initialValue
   * This function is only called once during component mount
   */
  const [storedValue, setStoredValue] = useState<T>(() => {
    // SSR safety check
    if (typeof window === "undefined") {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);

      // If no item exists, return initial value
      if (item === null) {
        return initialValue;
      }

      // Try to parse the stored value
      return safeJsonParse(item, initialValue);
    } catch (error) {
      // Log error in development for debugging
      if (import.meta.env.DEV) {
        console.warn(`Error reading localStorage key "${key}":`, error);
      }
      return initialValue;
    }
  });

  /**
   * Memoized setter function that updates both state and localStorage
   * Supports functional updates like useState
   */
  const setValue: SetValue<T> = useCallback(
    (value) => {
      try {
        // Allow value to be a function to support functional updates
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;

        // Update React state
        setStoredValue(valueToStore);

        // SSR safety check
        if (typeof window !== "undefined") {
          // Update localStorage
          if (valueToStore === undefined) {
            window.localStorage.removeItem(key);
          } else {
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
          }
        }
      } catch (error) {
        // Handle localStorage errors (quota exceeded, disabled, etc.)
        if (import.meta.env.DEV) {
          console.warn(`Error setting localStorage key "${key}":`, error);
        }
      }
    },
    [key, storedValue]
  );

  /**
   * Listen for changes to localStorage from other tabs/windows
   * This ensures the component stays in sync with external changes
   */
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          const newValue = safeJsonParse(e.newValue, initialValue);
          setStoredValue(newValue);
        } catch (error) {
          if (import.meta.env.DEV) {
            console.warn(
              `Error parsing storage event for key "${key}":`,
              error
            );
          }
        }
      }
    };

    // Only add listener in browser environment
    if (typeof window !== "undefined") {
      window.addEventListener("storage", handleStorageChange);

      // Cleanup listener on unmount
      return () => {
        window.removeEventListener("storage", handleStorageChange);
      };
    }

    // Return undefined for SSR case
    return undefined;
  }, [key, initialValue]);

  return [storedValue, setValue];
};

export default useLocalStorage;
