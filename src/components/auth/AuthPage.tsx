import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import OTPGenerateForm from "./OTPGenerateForm";
import OTPValidateForm from "./OTPValidateForm";
import Button from "@/components/ui/Button";
import {
  DevicePhoneMobileIcon,
  ShieldCheckIcon,
  CheckBadgeIcon,
  SparklesIcon,
  PlayIcon,
} from "@heroicons/react/24/outline";

type AuthStep = "generate" | "validate";

interface AuthPageProps {
  className?: string;
}

const AuthPage = ({ className = "" }: AuthPageProps) => {
  const { login } = useAuth();
  const [currentStep, setCurrentStep] = useState<AuthStep>("generate");
  const [mobileNumber, setMobileNumber] = useState<string>("");
  const [showDemoMode, setShowDemoMode] = useState<boolean>(false);

  const handleOTPGenerated = (mobile: string) => {
    setMobileNumber(mobile);
    setCurrentStep("validate");
  };

  const handleBackToMobileInput = () => {
    setMobileNumber("");
    setCurrentStep("generate");
  };

  const handleDemoLogin = () => {
    try {
      const demoToken = `demo_token_${Date.now()}`;
      const demoMobile = "9876543210";
      login(demoToken, demoMobile);
    } catch (error) {
      console.error("Demo login failed:", error);
    }
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-6 relative overflow-hidden ${className}`}
    >
      {/* Premium animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-primary-400/30 to-indigo-400/30 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-tr from-blue-400/30 to-purple-400/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary-300/20 to-indigo-300/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="w-full max-w-lg relative z-10">
        {/* Compact Premium Brand Header */}
        <div className="text-center mb-6 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary-600 to-indigo-600 rounded-2xl mb-4 shadow-xl animate-scaleIn">
            <ShieldCheckIcon className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Welcome to DMS
          </h1>
          <p className="text-base text-secondary-600">
            Premium Document Management Suite
          </p>
        </div>

        {/* Compact Progress Indicator */}
        <div className="mb-6">
          <div className="flex justify-center items-center space-x-4 mb-4">
            <div className="flex items-center space-x-2">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-semibold transition-all duration-500 ${
                  currentStep === "generate"
                    ? "bg-gradient-to-br from-primary-600 to-primary-700 text-white shadow-lg scale-110"
                    : "bg-white/80 backdrop-blur-sm text-primary-600 shadow-md"
                }`}
              >
                <DevicePhoneMobileIcon className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-sm font-medium text-secondary-700 block">
                  Mobile
                </span>
                <span className="text-xs text-secondary-500">Enter Number</span>
              </div>
            </div>

            <div className="flex items-center">
              <div
                className={`w-16 h-1 rounded-full transition-all duration-500 ${
                  currentStep === "validate"
                    ? "bg-gradient-to-r from-primary-600 to-primary-700"
                    : "bg-secondary-200"
                }`}
              />
            </div>

            <div className="flex items-center space-x-2">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-semibold transition-all duration-500 ${
                  currentStep === "validate"
                    ? "bg-gradient-to-br from-primary-600 to-primary-700 text-white shadow-lg scale-110"
                    : "bg-white/80 backdrop-blur-sm text-secondary-400 shadow-md"
                }`}
              >
                <CheckBadgeIcon className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-sm font-medium text-secondary-700 block">
                  Verify
                </span>
                <span className="text-xs text-secondary-500">OTP Code</span>
              </div>
            </div>
          </div>
        </div>

        {/* Authentication Forms */}
        <div className="transition-all duration-500 ease-out">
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

        {/* Compact Demo Mode */}
        <div className="mt-6 text-center">
          <div className="glass-effect rounded-xl p-4 mb-3">
            <div className="flex items-center justify-center mb-2">
              <SparklesIcon className="w-4 h-4 text-primary-600 mr-2" />
              <h3 className="text-sm font-semibold text-secondary-800">
                New here? Try Demo Mode
              </h3>
            </div>
            <p className="text-xs text-secondary-600 mb-3">
              Experience the full DMS interface without registration.
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDemoMode(!showDemoMode)}
              className="group"
            >
              <PlayIcon className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              {showDemoMode ? "Hide" : "Show"} Demo Options
            </Button>
          </div>

          {/* Demo Mode Panel */}
          {showDemoMode && (
            <div className="glass-effect rounded-xl p-4 animate-slideIn">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl mb-3">
                  <PlayIcon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-bold text-secondary-800 mb-2">
                  Demo Mode
                </h3>
                <p className="text-xs text-secondary-600 mb-4">
                  Skip authentication for instant access to explore DMS
                  features.
                  <br />
                  <span className="font-semibold text-accent-600">
                    For demonstration only
                  </span>
                </p>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleDemoLogin}
                  className="group shadow-lg"
                >
                  <PlayIcon className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                  Launch Demo Experience
                </Button>
                <p className="text-xs text-secondary-500 mt-3">
                  Demo User: +91 9876543210
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Compact Footer */}
        <div className="mt-6 text-center">
          <div className="glass-effect rounded-lg p-3 mb-3">
            <div className="flex items-center justify-center space-x-2 mb-1">
              <ShieldCheckIcon className="w-4 h-4 text-primary-600" />
              <p className="text-xs font-medium text-secondary-700">
                Bank-grade Security
              </p>
            </div>
            <p className="text-xs text-secondary-500">
              End-to-end encryption • OTP verification
            </p>
          </div>
          <p className="text-xs text-secondary-400">
            © 2025 Document Management System
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
