/**
 * Authentication Page Component
 * 
 * Manages the complete authentication flow for the Document Management System.
 * 
 * Features:
 * - Two-step authentication (mobile number → OTP verification)
 * - Smooth transitions between authentication steps
 * - Error handling with recovery options
 * - Responsive design for mobile and desktop
 * - Loading states and user feedback
 * 
 * Architecture decisions:
 * - Uses state machine pattern for auth flow management
 * - Implements progressive disclosure (show only relevant step)
 * - Provides clear visual hierarchy and user guidance
 * - Handles edge cases like network failures gracefully
 * - Follows security best practices for auth flows
 */

import { useState } from 'react';
import OTPGenerateForm from './OTPGenerateForm';
import OTPValidateForm from './OTPValidateForm';

type AuthStep = 'generate' | 'validate';

interface AuthPageProps {
  className?: string;
}

/**
 * Authentication Page Component
 * 
 * Orchestrates the complete OTP-based authentication flow.
 * Manages state transitions between mobile input and OTP verification.
 */
const AuthPage = ({ className = "" }: AuthPageProps) => {
  const [currentStep, setCurrentStep] = useState<AuthStep>('generate');
  const [mobileNumber, setMobileNumber] = useState<string>('');

  /**
   * Handles successful OTP generation
   * Transitions to OTP validation step with mobile number
   */
  const handleOTPGenerated = (mobile: string) => {
    setMobileNumber(mobile);
    setCurrentStep('validate');
  };

  /**
   * Handles back navigation from OTP validation to mobile input
   * Clears mobile number and returns to first step
   */
  const handleBackToMobileInput = () => {
    setMobileNumber('');
    setCurrentStep('generate');
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100 flex items-center justify-center p-4 ${className}`}>
      <div className="w-full max-w-md">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex justify-center space-x-4 mb-4">
            <div className="flex items-center">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                ${currentStep === 'generate' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-primary-100 text-primary-600'
                }
              `}>
                1
              </div>
              <span className="ml-2 text-sm text-secondary-600">Mobile</span>
            </div>
            
            <div className="flex items-center">
              <div className={`
                w-16 h-0.5 mt-4
                ${currentStep === 'validate' 
                  ? 'bg-primary-600' 
                  : 'bg-secondary-200'
                }
              `} />
            </div>
            
            <div className="flex items-center">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                ${currentStep === 'validate' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-secondary-200 text-secondary-500'
                }
              `}>
                2
              </div>
              <span className="ml-2 text-sm text-secondary-600">Verify</span>
            </div>
          </div>
        </div>

        {/* Authentication Forms */}
        <div className="transition-all duration-300 ease-in-out">
          {currentStep === 'generate' && (
            <OTPGenerateForm 
              onOTPGenerated={handleOTPGenerated}
              className="animate-slideIn"
            />
          )}
          
          {currentStep === 'validate' && (
            <OTPValidateForm 
              mobileNumber={mobileNumber}
              onBack={handleBackToMobileInput}
              className="animate-slideIn"
            />
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center">
          <p className="text-xs text-secondary-500">
            Secure authentication powered by OTP verification
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
