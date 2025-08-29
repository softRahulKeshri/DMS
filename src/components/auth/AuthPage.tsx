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
    <div className={`min-h-screen flex items-center justify-center p-6 relative overflow-hidden ${className}`}>
      {/* Premium animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-primary-400/30 to-indigo-400/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-tr from-blue-400/30 to-purple-400/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary-300/20 to-indigo-300/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="w-full max-w-lg relative z-10">
        {/* Premium Brand Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-600 to-indigo-600 rounded-3xl mb-6 shadow-xl animate-scaleIn">
            <ShieldCheckIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-3">
            Welcome to DMS
          </h1>
          <p className="text-lg text-secondary-600">
            Premium Document Management Suite
          </p>
        </div>

        {/* Enhanced Progress Indicator */}
        <div className="mb-10">
          <div className="flex justify-center items-center space-x-6 mb-6">
            <div className="flex items-center space-x-3">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-semibold transition-all duration-500 ${
                  currentStep === "generate"
                    ? "bg-gradient-to-br from-primary-600 to-primary-700 text-white shadow-lg scale-110"
                    : "bg-white/80 backdrop-blur-sm text-primary-600 shadow-md"
                }`}
              >
                <DevicePhoneMobileIcon className="w-6 h-6" />
              </div>
              <div className="text-center">
                <span className="text-sm font-medium text-secondary-700 block">Mobile</span>
                <span className="text-xs text-secondary-500">Enter Number</span>
              </div>
            </div>

            <div className="flex items-center">
              <div
                className={`w-20 h-1 rounded-full transition-all duration-500 ${
                  currentStep === "validate"
                    ? "bg-gradient-to-r from-primary-600 to-primary-700"
                    : "bg-secondary-200"
                }`}
              />
            </div>

            <div className="flex items-center space-x-3">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-semibold transition-all duration-500 ${
                  currentStep === "validate"
                    ? "bg-gradient-to-br from-primary-600 to-primary-700 text-white shadow-lg scale-110"
                    : "bg-white/80 backdrop-blur-sm text-secondary-400 shadow-md"
                }`}
              >
                <CheckBadgeIcon className="w-6 h-6" />
              </div>
              <div className="text-center">
                <span className="text-sm font-medium text-secondary-700 block">Verify</span>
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

        {/* Premium Demo Mode */}
        <div className="mt-10 text-center">
          <div className="glass-effect rounded-2xl p-6 mb-4">
            <div className="flex items-center justify-center mb-3">
              <SparklesIcon className="w-5 h-5 text-primary-600 mr-2" />
              <h3 className="text-sm font-semibold text-secondary-800">
                New here? Try Demo Mode
              </h3>
            </div>
            <p className="text-sm text-secondary-600 mb-4">
              Experience the full DMS interface without registration. Perfect for exploring features instantly!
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
            <div className="glass-effect rounded-2xl p-6 animate-slideIn">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl mb-4">
                  <PlayIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-secondary-800 mb-2">
                  Demo Mode
                </h3>
                <p className="text-sm text-secondary-600 mb-6">
                  Skip authentication for instant access to explore all DMS features.
                  <br />
                  <span className="font-semibold text-accent-600">
                    For demonstration purposes only
                  </span>
                </p>
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleDemoLogin}
                  className="group shadow-lg"
                >
                  <PlayIcon className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                  Launch Demo Experience
                </Button>
                <p className="text-xs text-secondary-500 mt-4">
                  Demo User: +91 9876543210
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Premium Footer */}
        <div className="mt-12 text-center">
          <div className="glass-effect rounded-xl p-4 mb-4">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <ShieldCheckIcon className="w-4 h-4 text-primary-600" />
              <p className="text-sm font-medium text-secondary-700">
                Bank-grade Security
              </p>
            </div>
            <p className="text-xs text-secondary-500">
              End-to-end encryption • OTP verification • SOC2 compliant
            </p>
          </div>
          <p className="text-xs text-secondary-400">
            © 2025 AllSoft Solutions • Premium Enterprise Suite
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
