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

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import OTPGenerateForm from "./OTPGenerateForm";
import OTPValidateForm from "./OTPValidateForm";
import Button from "@/components/ui/Button";

type AuthStep = "generate" | "validate";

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
  const { login } = useAuth();
  const [currentStep, setCurrentStep] = useState<AuthStep>("generate");
  const [mobileNumber, setMobileNumber] = useState<string>("");
  const [showDemoMode, setShowDemoMode] = useState<boolean>(false);

  /**
   * Handles successful OTP generation
   * Transitions to OTP validation step with mobile number
   */
  const handleOTPGenerated = (mobile: string) => {
    setMobileNumber(mobile);
    setCurrentStep("validate");
  };

  /**
   * Handles back navigation from OTP validation to mobile input
   * Clears mobile number and returns to first step
   */
  const handleBackToMobileInput = () => {
    setMobileNumber("");
    setCurrentStep("generate");
  };

  /**
   * Handles demo mode login bypass
   * Useful for testing when OTP service is unavailable
   */
  const handleDemoLogin = () => {
    try {
      // Create a demo token and mobile number for testing
      const demoToken = `demo_token_${Date.now()}`;
      const demoMobile = "9876543210";

      login(demoToken, demoMobile);
    } catch (error) {
      console.error("Demo login failed:", error);
    }
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100 flex items-center justify-center p-4 ${className}`}
    >
      <div className="w-full max-w-md">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex justify-center space-x-4 mb-4">
            <div className="flex items-center">
              <div
                className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                ${
                  currentStep === "generate"
                    ? "bg-primary-600 text-white"
                    : "bg-primary-100 text-primary-600"
                }
              `}
              >
                1
              </div>
              <span className="ml-2 text-sm text-secondary-600">Mobile</span>
            </div>

            <div className="flex items-center">
              <div
                className={`
                w-16 h-0.5 mt-4
                ${
                  currentStep === "validate"
                    ? "bg-primary-600"
                    : "bg-secondary-200"
                }
              `}
              />
            </div>

            <div className="flex items-center">
              <div
                className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                ${
                  currentStep === "validate"
                    ? "bg-primary-600 text-white"
                    : "bg-secondary-200 text-secondary-500"
                }
              `}
              >
                2
              </div>
              <span className="ml-2 text-sm text-secondary-600">Verify</span>
            </div>
          </div>
        </div>

        {/* Authentication Forms */}
        <div className="transition-all duration-300 ease-in-out">
          {currentStep === "generate" && (
            <OTPGenerateForm
              onOTPGenerated={handleOTPGenerated}
              className="animate-slideIn"
            />
          )}

          {currentStep === "validate" && (
            <OTPValidateForm
              mobileNumber={mobileNumber}
              onBack={handleBackToMobileInput}
              className="animate-slideIn"
            />
          )}
        </div>

        {/* Demo Mode Toggle - Development/Testing Only */}
        <div className="mt-6 text-center">
          <div className="bg-gradient-to-r from-accent-50 to-primary-50 border border-accent-200 rounded-lg p-3 mb-3">
            <p className="text-xs text-accent-800 font-medium mb-1">
              👋 New here? Want to explore the features?
            </p>
            <p className="text-xs text-accent-600">
              Most numbers aren't registered. Use Demo Mode to see the full DMS
              interface!
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDemoMode(!showDemoMode)}
            className="text-secondary-500 text-xs border border-secondary-200 hover:bg-secondary-50"
          >
            {showDemoMode ? "Hide" : "Show"} Demo Options
          </Button>
        </div>

        {/* Demo Mode Panel */}
        {showDemoMode && (
          <div className="mt-4 p-4 bg-accent-50 border border-accent-200 rounded-lg animate-slideIn">
            <div className="text-center">
              <h3 className="text-sm font-medium text-accent-800 mb-2">
                🚀 Demo Mode
              </h3>
              <p className="text-xs text-accent-700 mb-4">
                Skip authentication for testing purposes when OTP service is
                unavailable.
                <br />
                <span className="font-medium">
                  For evaluation and demonstration only.
                </span>
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDemoLogin}
                className="border-accent-400 text-accent-700 hover:bg-accent-100"
              >
                🔓 Enter Demo Mode
              </Button>
              <p className="text-xs text-accent-600 mt-2">
                Demo user: +91 9876543210
              </p>
            </div>
          </div>
        )}

        {/* Footer Info */}
        <div className="mt-8 text-center">
          <p className="text-xs text-secondary-500">
            Secure authentication powered by OTP verification
          </p>
          <div className="flex justify-center items-center mt-2 space-x-2">
            <div className="w-4 h-4 bg-gradient-to-br from-primary-600 to-primary-800 rounded"></div>
            <p className="text-xs text-secondary-400">
              Powered by{" "}
              <a
                href="https://allsoft.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-800"
              >
                Allsoft®
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
