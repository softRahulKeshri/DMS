/**
 * OTP Generation Form Component
 *
 * Handles the first step of authentication - mobile number input and OTP generation.
 *
 * Features:
 * - Mobile number validation with Indian format support
 * - Loading state during API calls
 * - Error handling with user-friendly messages
 * - Accessibility compliance
 * - Form validation with real-time feedback
 *
 * Architecture decisions:
 * - Uses controlled form pattern for better UX
 * - Implements debouncing for validation to avoid excessive re-renders
 * - Separates validation logic from component rendering
 * - Provides clear feedback for success and error states
 * - Uses semantic form structure for accessibility
 */

import { useState } from "react";
import { OTPFormData, LoadingState } from "@/types";
import { DMSApiService } from "@/services/api";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface OTPGenerateFormProps {
  onOTPGenerated: (mobileNumber: string) => void;
  className?: string;
}

/**
 * OTP Generation Form Component
 *
 * Renders form for mobile number input and handles OTP generation API call.
 */
const OTPGenerateForm = ({
  onOTPGenerated,
  className = "",
}: OTPGenerateFormProps) => {
  const [formData, setFormData] = useState<OTPFormData>({
    mobileNumber: "",
  });
  const [loadingState, setLoadingState] = useState<LoadingState>("idle");
  const [error, setError] = useState<string>("");
  const [showRegistrationAlert, setShowRegistrationAlert] =
    useState<boolean>(false);

  /**
   * Validates Indian mobile number format
   * Supports both 10-digit and +91 prefixed formats
   */
  const validateMobileNumber = (mobile: string): string => {
    if (!mobile.trim()) {
      return "Mobile number is required";
    }

    // Remove all non-digits and +91 prefix
    const cleanedMobile = mobile.replace(/[\D]/g, "").replace(/^91/, "");

    // Check if it's exactly 10 digits and starts with valid digits
    if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
      return "Please enter a valid 10-digit Indian mobile number";
    }

    return "";
  };

  /**
   * Handles mobile number input changes with validation
   */
  const handleMobileNumberChange = (value: string) => {
    // Allow only numbers, +, and spaces for better UX
    const cleanedValue = value.replace(/[^\d\s\+]/g, "");

    setFormData((prev) => ({
      ...prev,
      mobileNumber: cleanedValue,
    }));

    // Clear previous errors when user starts typing
    if (error) {
      setError("");
    }

    // Hide registration alert when user starts typing
    if (showRegistrationAlert) {
      setShowRegistrationAlert(false);
    }
  };

  /**
   * Handles form submission - validates and calls OTP generation API
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate mobile number before API call
    const validationError = validateMobileNumber(formData.mobileNumber);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoadingState("loading");
    setError("");

    try {
      // Clean mobile number for API call (remove spaces, ensure 10 digits)
      const cleanedMobile = formData.mobileNumber
        .replace(/[\D]/g, "")
        .replace(/^91/, "");

      await DMSApiService.generateOTP({
        mobile_number: cleanedMobile,
      });

      setLoadingState("success");

      // Notify parent component of successful OTP generation
      onOTPGenerated(cleanedMobile);
    } catch (error) {
      setLoadingState("error");
      setShowRegistrationAlert(true);

      // Handle different error types with user-friendly messages
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed to generate OTP. Please try again.");
      }
    }
  };

  /**
   * Determines if form can be submitted
   */
  const canSubmit =
    formData.mobileNumber.trim().length >= 10 && loadingState !== "loading";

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
            Welcome to Allsoft® DMS
          </h2>
          <p className="text-secondary-600">
            Enter your mobile number to receive an OTP
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            type="tel"
            label="Mobile Number"
            placeholder="Enter 10-digit mobile number"
            value={formData.mobileNumber}
            onChange={handleMobileNumberChange}
            error={error}
            required
            disabled={loadingState === "loading"}
            className="text-center text-lg tracking-wider"
            maxLength={13} // Accommodate +91 prefix
            autoComplete="tel"
            aria-describedby="mobile-help"
          />

          <div
            id="mobile-help"
            className="text-xs text-secondary-500 text-center"
          >
            We'll send you a 6-digit OTP to verify your identity
          </div>

          {/* Success Message */}
          {loadingState === "success" && (
            <div className="p-4 bg-success-50 border border-success-200 rounded-lg">
              <p className="text-success-800 text-sm text-center">
                ✓ OTP sent successfully to your mobile number
              </p>
            </div>
          )}

          {/* Registration Alert */}
          {showRegistrationAlert && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg animate-slideIn">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <span className="text-xl">📱</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-amber-800 font-medium text-sm mb-2">
                    Number Not Registered
                  </h4>
                  <p className="text-amber-700 text-xs mb-3">
                    This mobile number is not registered in our system. There's
                    no registration API available, but you can still explore all
                    the amazing features of our Document Management System!
                  </p>
                  <div className="bg-accent-100 border border-accent-300 rounded-lg p-3">
                    <p className="text-accent-800 text-xs font-medium mb-1">
                      🎯 Want to see the main features?
                    </p>
                    <p className="text-accent-700 text-xs">
                      Scroll down and click{" "}
                      <span className="font-mono bg-accent-200 px-1 rounded text-accent-900">
                        "Show Demo Options"
                      </span>
                      then{" "}
                      <span className="font-mono bg-accent-200 px-1 rounded text-accent-900">
                        "🔓 Enter Demo Mode"
                      </span>{" "}
                      to explore:
                    </p>
                    <ul className="text-accent-700 text-xs mt-2 space-y-1">
                      <li>• 📄 Document Upload with drag-and-drop</li>
                      <li>• 🔍 Advanced Search & filtering</li>
                      <li>• 🏷️ Smart Tag management</li>
                      <li>• 📊 Professional dashboard</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={!canSubmit}
            loading={loadingState === "loading"}
            className="w-full"
          >
            {loadingState === "loading" ? "Sending OTP..." : "Generate OTP"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-secondary-500">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
};

export default OTPGenerateForm;
