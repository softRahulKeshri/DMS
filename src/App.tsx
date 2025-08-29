/**
 * Main App Component for Document Management System
 *
 * Root component that orchestrates the entire application flow.
 * 
 * Key responsibilities:
 * - Authentication state management
 * - Route protection and navigation logic
 * - Global error boundary (future enhancement)
 * - Theme and context provider setup
 * 
 * Architecture decisions:
 * - Uses composition pattern with context providers
 * - Implements conditional rendering based on auth state
 * - Separates authenticated and unauthenticated experiences
 * - Provides clean separation between auth flow and main app
 * - Uses React Router for future navigation enhancements
 * 
 * The component follows enterprise patterns:
 * - Clean component hierarchy
 * - Type-safe props and state management
 * - Error boundaries and fallback handling
 * - Accessibility and performance optimizations
 */

import AuthProvider, { useAuth } from '@/contexts/AuthContext';
import AuthPage from '@/components/auth/AuthPage';
import Dashboard from '@/components/dashboard/Dashboard';
import ErrorBoundary from '@/components/common/ErrorBoundary';

/**
 * App Router Component
 * 
 * Handles routing logic based on authentication state.
 * This component is wrapped by AuthProvider to access auth context.
 */
const AppRouter = () => {
  const { isAuthenticated } = useAuth();

  /**
   * Conditional rendering based on authentication status
   * - If not authenticated: show auth flow (mobile → OTP)
   * - If authenticated: show main dashboard
   */
  return (
    <div className="min-h-screen">
      {isAuthenticated ? (
        <Dashboard />
      ) : (
        <AuthPage />
      )}
    </div>
  );
};

/**
 * Main App Component
 * 
 * Root component that provides global context and renders the application.
 * Wraps the entire app with necessary providers for state management.
 */
const App = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </ErrorBoundary>
  );
};

export default App;
