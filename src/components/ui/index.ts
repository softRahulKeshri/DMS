/**
 * UI Components Export Index
 *
 * Centralizes exports for all UI components to enable clean imports
 * throughout the application.
 *
 * This pattern provides several benefits:
 * - Clean import statements: import { Button, Input } from '@/components/ui'
 * - Easier refactoring when moving components
 * - Better tree-shaking support
 * - Single source of truth for component exports
 */

export { default as Button } from "./Button";
export { default as Input } from "./Input";
export { default as TagInput } from "./TagInput";
export { default as LoadingSpinner } from "./LoadingSpinner";

// Export types for external usage
export type { ButtonProps, InputProps } from "@/types";
