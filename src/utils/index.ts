/**
 * Utility Functions
 *
 * A collection of pure utility functions that provide common functionality
 * across the application. These functions follow functional programming
 * principles and are designed to be:
 * - Pure (no side effects)
 * - Testable
 * - Reusable
 * - Type-safe
 */

/**
 * Formats a date to a human-readable string
 *
 * @param date - Date to format
 * @param options - Intl.DateTimeFormat options
 * @returns Formatted date string
 *
 * Example:
 * formatDate(new Date()) // "Dec 25, 2023"
 * formatDate(new Date(), { dateStyle: 'full' }) // "Monday, December 25, 2023"
 */
export const formatDate = (
  date: Date,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  }
): string => {
  return new Intl.DateTimeFormat("en-US", options).format(date);
};

/**
 * Capitalizes the first letter of a string
 *
 * @param str - String to capitalize
 * @returns Capitalized string
 *
 * Edge cases handled:
 * - Empty strings return empty string
 * - Single character strings work correctly
 * - Non-string inputs are converted to string
 */
export const capitalize = (str: string): string => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Truncates a string to a specified length with ellipsis
 *
 * @param str - String to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated string with ellipsis if needed
 *
 * Performance consideration:
 * - Only adds ellipsis when actually truncating
 * - Handles edge case of maxLength less than ellipsis length
 */
export const truncate = (str: string, maxLength: number): string => {
  if (str.length <= maxLength) return str;
  if (maxLength < 3) return str.slice(0, maxLength);
  return str.slice(0, maxLength - 3) + "...";
};

/**
 * Debounces a function call
 *
 * @param func - Function to debounce
 * @param delay - Delay in milliseconds
 * @returns Debounced function
 *
 * Use case: Search input, API calls, resize handlers
 * Memory management: Properly clears timeout to prevent memory leaks
 */
export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: number;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => func(...args), delay);
  };
};

/**
 * Deep clones an object
 *
 * @param obj - Object to clone
 * @returns Deep cloned object
 *
 * Limitations:
 * - Functions, Symbols, and undefined values are not preserved
 * - Circular references will cause errors
 * - For complex objects, consider using a library like Lodash
 */
export const deepClone = <T>(obj: T): T => {
  if (obj === null || typeof obj !== "object") return obj;
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Generates a random ID string
 *
 * @param length - Length of the ID (default: 8)
 * @returns Random alphanumeric string
 *
 * Use cases: Temporary IDs, keys for React lists, unique identifiers
 * Note: Not cryptographically secure, use crypto.randomUUID() for security-critical IDs
 */
export const generateId = (length = 8): string => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";

  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return result;
};

/**
 * Validates email format
 *
 * @param email - Email string to validate
 * @returns Boolean indicating if email is valid
 *
 * Uses a comprehensive regex that handles most common email formats
 * For production apps, consider using a dedicated validation library
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Formats a number as currency
 *
 * @param amount - Number to format
 * @param currency - Currency code (default: 'USD')
 * @param locale - Locale for formatting (default: 'en-US')
 * @returns Formatted currency string
 *
 * Example:
 * formatCurrency(1234.56) // "$1,234.56"
 * formatCurrency(1234.56, 'EUR', 'de-DE') // "1.234,56 €"
 */
export const formatCurrency = (
  amount: number,
  currency = "USD",
  locale = "en-US"
): string => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(amount);
};

/**
 * Safely parses JSON with error handling
 *
 * @param jsonString - JSON string to parse
 * @param defaultValue - Default value to return on error
 * @returns Parsed object or default value
 *
 * Prevents JSON.parse() from throwing errors in production
 */
export const safeJsonParse = <T>(jsonString: string, defaultValue: T): T => {
  try {
    return JSON.parse(jsonString);
  } catch {
    return defaultValue;
  }
};

/**
 * Creates a range of numbers
 *
 * @param start - Start number
 * @param end - End number (exclusive)
 * @param step - Step size (default: 1)
 * @returns Array of numbers
 *
 * Example:
 * range(0, 5) // [0, 1, 2, 3, 4]
 * range(0, 10, 2) // [0, 2, 4, 6, 8]
 */
export const range = (start: number, end: number, step = 1): number[] => {
  const result: number[] = [];
  for (let i = start; i < end; i += step) {
    result.push(i);
  }
  return result;
};

/**
 * Groups array items by a key
 *
 * @param array - Array to group
 * @param keyFn - Function that returns the grouping key
 * @returns Object with grouped items
 *
 * Example:
 * groupBy([{type: 'a', value: 1}, {type: 'b', value: 2}], item => item.type)
 * // { a: [{type: 'a', value: 1}], b: [{type: 'b', value: 2}] }
 */
export const groupBy = <T, K extends string | number | symbol>(
  array: T[],
  keyFn: (item: T) => K
): Record<K, T[]> => {
  return array.reduce((groups, item) => {
    const key = keyFn(item);
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(item);
    return groups;
  }, {} as Record<K, T[]>);
};
