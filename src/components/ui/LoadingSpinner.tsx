/**
 * Loading Spinner Component
 * 
 * A reusable loading spinner with professional branding colors.
 * 
 * Features:
 * - Multiple sizes (sm, md, lg)
 * - Professional brand colors
 * - Smooth animation
 * - Accessibility support
 * - Center alignment option
 */

import { BaseComponentProps } from '@/types';

interface LoadingSpinnerProps extends BaseComponentProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'accent' | 'secondary';
  centered?: boolean;
}

/**
 * Loading Spinner Component
 * 
 * Displays an animated loading spinner with consistent branding.
 */
const LoadingSpinner = ({ 
  size = 'md', 
  color = 'primary', 
  centered = false,
  className = "" 
}: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6', 
    lg: 'w-8 h-8'
  };

  const colorClasses = {
    primary: 'border-primary-600 border-t-primary-200',
    accent: 'border-accent-600 border-t-accent-200',
    secondary: 'border-secondary-600 border-t-secondary-200'
  };

  const spinnerClasses = `
    animate-spin rounded-full border-2
    ${sizeClasses[size]} 
    ${colorClasses[color]}
    ${className}
  `.trim();

  const wrapper = centered ? 'flex justify-center items-center' : '';

  return (
    <div className={wrapper}>
      <div 
        className={spinnerClasses}
        role="status"
        aria-label="Loading..."
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
