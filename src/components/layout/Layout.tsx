/**
 * Main Layout Component for Document Management System
 *
 * Provides the primary layout structure for the application including:
 * - Header with navigation and user info
 * - Main content area with proper spacing
 * - Responsive design for mobile and desktop
 * - Authentication-aware navigation
 *
 * Architecture decisions:
 * - Uses compound component pattern for flexibility
 * - Implements responsive navigation with mobile-first approach
 * - Provides logout functionality in header
 * - Maintains consistent spacing and branding
 * - Uses semantic HTML for better accessibility
 */

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { BaseComponentProps } from "@/types";
import Button from "@/components/ui/Button";

interface LayoutProps extends BaseComponentProps {
  title?: string;
}

/**
 * Main Layout Component
 *
 * Renders the application shell with header, navigation, and content area.
 * Handles responsive design and authentication-aware features.
 */
const Layout = ({
  children,
  title = "Document Management System",
  className = "",
}: LayoutProps) => {
  const { logout, mobileNumber } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  /**
   * Handles user logout
   * Clears authentication state and redirects to login
   */
  const handleLogout = () => {
    try {
      logout();
      // Navigation will be handled by App.tsx based on auth state
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  /**
   * Toggles mobile navigation menu
   */
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100 ${className}`}
    >
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-secondary-200">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AS</span>
                </div>
                <h1 className="text-xl font-bold text-primary-600">DMS</h1>
              </div>
              <div className="hidden md:block">
                <h2 className="text-lg font-medium text-secondary-800">
                  {title}
                </h2>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              <span className="text-sm text-secondary-600">
                Welcome, {mobileNumber}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="text-secondary-700 border-secondary-300 hover:bg-secondary-50"
              >
                Logout
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMobileMenu}
                aria-label="Toggle mobile menu"
                className="text-secondary-600"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-secondary-200">
              <div className="flex flex-col space-y-3">
                <span className="text-sm text-secondary-600 px-2">
                  Welcome, {mobileNumber}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="self-start text-secondary-700 border-secondary-300 hover:bg-secondary-50"
                >
                  Logout
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="container mx-auto px-4 py-8">{children}</main>

      {/* Footer */}
      <footer className="bg-white border-t border-secondary-200 mt-auto">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-br from-primary-600 to-primary-800 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">AS</span>
              </div>
              <p className="text-sm text-secondary-600">
                © 2024 Document Management System
              </p>
            </div>
            <div className="text-center text-sm text-secondary-500">
              <p>
                Powered by{" "}
                <a
                  href="https://allsoft.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-800 font-medium"
                >
                  Allsoft® Consulting
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
