import { InputHTMLAttributes, forwardRef, useId } from "react";
import { InputProps } from "@/types";

/**
 * Input Component
 *
 * A comprehensive input component that handles various input types and states.
 *
 * Features:
 * - Multiple input types support
 * - Label and error message handling
 * - Controlled and uncontrolled modes
 * - Accessibility compliance (ARIA labels, IDs)
 * - Error state styling
 * - TypeScript integration
 *
 * Design decisions:
 * - Uses forwardRef for form library compatibility
 * - Generates unique IDs for accessibility
 * - Separates controlled/uncontrolled logic cleanly
 * - Error styling is applied conditionally
 * - Label association via htmlFor attribute
 *
 * Edge cases handled:
 * - Empty string vs undefined for controlled inputs
 * - Proper ARIA attributes for screen readers
 * - Error state visual indicators
 */

interface ExtendedInputProps
  extends InputProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      | "onChange"
      | "onBlur"
      | "onKeyDown"
      | "value"
      | "defaultValue"
      | "type"
      | "className"
      | "disabled"
      | "required"
      | "maxLength"
      | "max"
      | "inputMode"
      | "pattern"
      | "autoComplete"
    > {}

const Input = forwardRef<HTMLInputElement, ExtendedInputProps>(
  (
    {
      type = "text",
      placeholder,
      value,
      defaultValue,
      disabled = false,
      required = false,
      onChange,
      onBlur,
      onKeyDown,
      error,
      label,
      className = "",
      maxLength,
      max,
      inputMode,
      pattern,
      autoComplete,
      ...rest
    },
    ref
  ) => {
    const inputId = useId();

    /**
     * Handles input change events
     * Extracts value from event and calls onChange prop
     */
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(event.target.value);
      }
    };

    /**
     * Handles input blur events
     * Used for validation triggers in form libraries
     */
    const handleBlur = () => {
      if (onBlur) {
        onBlur();
      }
    };

    /**
     * Composes CSS classes based on props and state
     * Applies error styling when error prop is present
     */
    const getInputClasses = () => {
      const baseClasses = "input";
      const errorClasses = error ? "input-error" : "";

      return `${baseClasses} ${errorClasses} ${className}`.trim();
    };

    /**
     * Determines if input is controlled or uncontrolled
     * Controlled: value prop is provided
     * Uncontrolled: defaultValue or no value prop
     */
    const isControlled = value !== undefined;

    return (
      <div className="space-y-1">
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-secondary-700"
          >
            {label}
            {required && (
              <span className="text-error-500 ml-1" aria-label="required">
                *
              </span>
            )}
          </label>
        )}

        {/* Input Field */}
        <input
          ref={ref}
          id={inputId}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          max={max}
          inputMode={inputMode}
          pattern={pattern}
          autoComplete={autoComplete}
          className={getInputClasses()}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...(isControlled
            ? {
                value: value || "",
                onChange: handleChange,
              }
            : {
                defaultValue,
                onChange: handleChange,
              })}
          onBlur={handleBlur}
          onKeyDown={onKeyDown}
          {...rest}
        />

        {/* Error Message */}
        {error && (
          <p
            id={`${inputId}-error`}
            className="text-sm text-error-600"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
