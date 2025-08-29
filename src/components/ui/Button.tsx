import { ButtonHTMLAttributes, forwardRef } from "react";
import { ButtonProps } from "@/types";

/**
 * Button Component
 *
 * A highly reusable button component that follows design system principles.
 *
 * Features:
 * - Multiple variants (primary, secondary, outline, ghost, danger)
 * - Different sizes (sm, md, lg)
 * - Loading state with spinner
 * - Disabled state handling
 * - Full accessibility support
 * - TypeScript integration with proper prop types
 *
 * Design decisions:
 * - Uses forwardRef for ref forwarding (important for form libraries)
 * - Extends native button attributes for maximum flexibility
 * - Loading state prevents multiple clicks and shows visual feedback
 * - CSS classes are composed using template literals for better maintainability
 *
 * Usage example:
 * <Button variant="primary" size="md" onClick={handleClick}>
 *   Click me
 * </Button>
 */

interface ExtendedButtonProps
  extends ButtonProps,
    Omit<
      ButtonHTMLAttributes<HTMLButtonElement>,
      "onClick" | "disabled" | "type" | "className"
    > {}

const Button = forwardRef<HTMLButtonElement, ExtendedButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      disabled = false,
      loading = false,
      children,
      className = "",
      onClick,
      type = "button",
      ...rest
    },
    ref
  ) => {
    /**
     * Determines if button should be disabled
     * Button is disabled when explicitly disabled or in loading state
     */
    const isDisabled = disabled || loading;

    /**
     * Handles click events with loading state protection
     * Prevents multiple clicks when loading
     */
    const handleClick = () => {
      if (!isDisabled && onClick) {
        onClick();
      }
    };

    /**
     * Composes CSS classes based on props
     * Uses Tailwind utility classes with our custom design tokens
     */
    const getButtonClasses = () => {
      const baseClasses = "btn";
      const variantClasses = {
        primary: "btn-primary",
        secondary: "btn-secondary",
        outline: "btn-outline",
        ghost: "btn-ghost",
        danger: "btn-danger",
      };
      const sizeClasses = {
        sm: "btn-sm",
        md: "btn-md",
        lg: "btn-lg",
      };

      return `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim();
    };

    /**
     * Loading spinner component
     * Inline SVG for better performance than icon libraries
     */
    const LoadingSpinner = () => (
      <svg
        className="animate-spin -ml-1 mr-2 h-4 w-4"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    );

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        onClick={handleClick}
        className={getButtonClasses()}
        aria-disabled={isDisabled}
        {...rest}
      >
        {loading && <LoadingSpinner />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
