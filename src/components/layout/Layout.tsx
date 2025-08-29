import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { BaseComponentProps } from "@/types";
import Button from "@/components/ui/Button";
import {
  Bars3Icon,
  XMarkIcon,
  DocumentTextIcon,
  SparklesIcon,
  HeartIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";

interface LayoutProps extends BaseComponentProps {
  title?: string;
}

const Layout = ({
  children,
  title = "Document Management System",
  className = "",
}: LayoutProps) => {
  const { logout, mobileNumber } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    try {
      logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <div
      className={`min-h-screen flex flex-col relative overflow-hidden ${className}`}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary-400/20 to-indigo-400/20 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <header className="glass-effect border-b border-white/20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            {/* Premium Logo and Title */}
            <div className="flex items-center space-x-6">
              <div className="flex-shrink-0 flex items-center space-x-3 animate-scaleIn">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-600 via-primary-700 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <DocumentTextIcon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold gradient-text">DMS</h1>
                  <p className="text-xs text-secondary-500 font-medium">
                    Premium Suite
                  </p>
                </div>
              </div>
              <div className="hidden md:block">
                <h2 className="text-xl font-semibold text-secondary-800 flex items-center">
                  <SparklesIcon className="w-5 h-5 text-primary-600 mr-2" />
                  {title}
                </h2>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <div className="flex items-center space-x-3 px-4 py-2 glass-effect rounded-xl">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {mobileNumber?.[0]}
                  </span>
                </div>
                <span className="text-sm font-medium text-secondary-700">
                  {mobileNumber}
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="group"
              >
                <ArrowRightOnRectangleIcon className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                Logout
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="p-3 rounded-xl glass-effect hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {isMobileMenuOpen ? (
                  <XMarkIcon className="h-6 w-6 text-secondary-700" />
                ) : (
                  <Bars3Icon className="h-6 w-6 text-secondary-700" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-6 border-t border-white/20 animate-slideIn">
              <div className="flex flex-col space-y-4">
                <div className="flex items-center space-x-3 px-4 py-3 glass-effect rounded-xl">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {mobileNumber?.[0]}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-secondary-700">
                    {mobileNumber}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="self-start group"
                >
                  <ArrowRightOnRectangleIcon className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                  Logout
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-6 flex-1 relative z-10">
        <div className="animate-fadeIn">{children}</div>
      </main>

      {/* Premium Footer */}
      <footer className="glass-effect border-t border-white/20 mt-auto relative z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <DocumentTextIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-base font-semibold text-secondary-800">
                  Document Management System
                </p>
                <p className="text-xs text-secondary-500">
                  Premium Enterprise Solution
                </p>
              </div>
            </div>
            <div className="text-center text-sm text-secondary-600">
              <p className="flex items-center justify-center space-x-2">
                <span>© 2025 Document Management System.</span>
                <span className="flex items-center">
                  Made with <HeartIcon className="w-4 h-4 text-red-500 mx-1" />{" "}
                  in India.
                </span>
              </p>
              <p className="mt-2">
                <span className="text-primary-600 font-semibold">
                  Professional Document Management
                </span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
