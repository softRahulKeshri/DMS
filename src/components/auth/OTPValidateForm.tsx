/**
 * OTP Validation Form Component
 * 
 * Handles the second step of authentication - OTP verification and token generation.
 * 
 * Features:
 * - 6-digit OTP input with auto-focus and validation
 * - Automatic submission when 6 digits are entered
 * - Resend OTP functionality with cooldown timer
 * - Loading states and error handling
 * - Accessibility support for screen readers
 * 
 * Architecture decisions:
 * - Uses controlled input pattern for OTP digits
 * - Implements auto-submit for better UX (no manual submit button needed)
 * - Provides resend functionality with rate limiting
 * - Clear visual feedback for validation states
 * - Follows WCAG guidelines for form accessibility
 */

import { useState, useRef, useEffect } from 'react';
import { OTPValidationFormData, LoadingState } from '@/types';
import { DMSApiService } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

interface OTPValidateFormProps {
  mobileNumber: string;
  onBack: () => void;
  className?: string;
}

/**
 * OTP Validation Form Component
 * 
 * Renders form for OTP verification and handles authentication completion.
 */
const OTPValidateForm = ({ mobileNumber, onBack, className = "" }: OTPValidateFormProps) => {
  const { login } = useAuth();
  const [formData, setFormData] = useState<OTPValidationFormData>({
    otp: '',
  });
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [error, setError] = useState<string>('');
  const [resendCooldown, setResendCooldown] = useState<number>(0);
  const otpInputRef = useRef<HTMLInputElement>(null);

  /**
   * Auto-focus on OTP input when component mounts
   */
  useEffect(() => {
    if (otpInputRef.current) {
      otpInputRef.current.focus();
    }
  }, []);

  /**
   * Countdown timer for resend OTP cooldown
   */
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => {
        setResendCooldown(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [resendCooldown]);

  /**
   * Validates OTP format
   */
  const validateOTP = (otp: string): string => {
    if (!otp.trim()) {
      return 'OTP is required';
    }
    
    if (!/^\d{6}$/.test(otp)) {
      return 'Please enter a valid 6-digit OTP';
    }
    
    return '';
  };

  /**
   * Handles OTP input changes with auto-validation and submission
   */
  const handleOTPChange = (value: string) => {
    // Allow only numbers and limit to 6 digits
    const cleanedValue = value.replace(/\D/g, '').slice(0, 6);
    
    setFormData(prev => ({
      ...prev,
      otp: cleanedValue
    }));
    
    // Clear previous errors when user starts typing
    if (error) {
      setError('');
    }

    // Auto-submit when 6 digits are entered
    if (cleanedValue.length === 6) {
      setTimeout(() => handleOTPSubmission(cleanedValue), 100);
    }
  };

  /**
   * Handles OTP validation API call
   */
  const handleOTPSubmission = async (otp: string) => {
    const validationError = validateOTP(otp);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoadingState('loading');
    setError('');

    try {
      const response = await DMSApiService.validateOTP({
        mobile_number: mobileNumber,
        otp: otp
      });

      if (response.success && response.token) {
        setLoadingState('success');
        
        // Login user with received token
        login(response.token, mobileNumber);
        
      } else {
        setLoadingState('error');
        setError(response.message || 'Invalid OTP. Please try again.');
      }
      
    } catch (error) {
      setLoadingState('error');
      
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Failed to validate OTP. Please try again.');
      }
    }
  };

  /**
   * Handles form submission (backup for manual submission)
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await handleOTPSubmission(formData.otp);
  };

  /**
   * Handles resend OTP functionality
   */
  const handleResendOTP = async () => {
    if (resendCooldown > 0) return;

    setLoadingState('loading');
    setError('');

    try {
      await DMSApiService.generateOTP({
        mobile_number: mobileNumber
      });

      setResendCooldown(30); // 30 second cooldown
      setFormData({ otp: '' }); // Clear current OTP
      
      if (otpInputRef.current) {
        otpInputRef.current.focus();
      }
      
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Failed to resend OTP. Please try again.');
      }
    } finally {
      setLoadingState('idle');
    }
  };

  return (
    <div className={`max-w-md mx-auto ${className}`}>
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">AS</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-secondary-800 mb-2">
            Enter OTP
          </h2>
          <p className="text-secondary-600 mb-2">
            We've sent a 6-digit code to
          </p>
          <p className="text-lg font-medium text-primary-600">
            +91 {mobileNumber}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            ref={otpInputRef}
            type="text"
            label="Enter OTP"
            placeholder="000000"
            value={formData.otp}
            onChange={handleOTPChange}
            error={error}
            required
            disabled={loadingState === 'loading'}
            className="text-center text-2xl tracking-[0.5em] font-mono"
            maxLength={6}
            autoComplete="one-time-code"
            inputMode="numeric"
            pattern="\d{6}"
            aria-describedby="otp-help"
          />

          <div id="otp-help" className="text-xs text-secondary-500 text-center">
            Enter the 6-digit code sent to your mobile number
          </div>

          {/* Loading indicator */}
          {loadingState === 'loading' && (
            <div className="flex justify-center">
              <div className="flex items-center space-x-3 text-primary-600">
                <div className="animate-spin h-5 w-5 border-2 border-primary-600 border-t-primary-200 rounded-full"></div>
                <span className="text-sm font-medium">Verifying OTP...</span>
              </div>
            </div>
          )}

          {/* Manual submit button (backup) */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={formData.otp.length !== 6 || loadingState === 'loading'}
            loading={loadingState === 'loading'}
            className="w-full"
          >
            Verify OTP
          </Button>
        </form>

        {/* Actions */}
        <div className="mt-6 space-y-4">
          {/* Resend OTP */}
          <div className="text-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleResendOTP}
              disabled={resendCooldown > 0 || loadingState === 'loading'}
              className="text-primary-600"
            >
              {resendCooldown > 0 
                ? `Resend OTP in ${resendCooldown}s` 
                : 'Resend OTP'
              }
            </Button>
          </div>

          {/* Back button */}
          <div className="text-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              disabled={loadingState === 'loading'}
              className="text-secondary-600"
            >
              ← Change mobile number
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTPValidateForm;
