/**
 * Authentication Context for Document Management System
 * 
 * Provides global authentication state management across the application.
 * 
 * Key features:
 * - Centralized auth state management
 * - Persistent authentication via localStorage
 * - Type-safe context with TypeScript
 * - Automatic token cleanup on logout
 * - SSR-safe implementation
 * 
 * Architecture decisions:
 * - Uses React Context for global state (simple enough for auth)
 * - Persists auth token in localStorage for session management
 * - Provides both state and actions in a single context
 * - Implements proper error boundaries for auth failures
 * - Uses custom hook pattern for clean component consumption
 * 
 * Real-world usage:
 * Similar pattern used in many enterprise applications for auth management
 * Scales well for small to medium applications
 * For larger apps, consider moving to Redux Toolkit or Zustand
 */

import { createContext, useContext, useEffect, useState } from 'react';
import { AuthContextType, BaseComponentProps } from '@/types';
import useLocalStorage from '@/hooks/useLocalStorage';

/**
 * Authentication Context
 * Provides auth state and actions to child components
 */
const AuthContext = createContext<AuthContextType | null>(null);

/**
 * Auth Provider Props
 */
interface AuthProviderProps extends BaseComponentProps {}

/**
 * Authentication Provider Component
 * 
 * Wraps the application and provides authentication context to all children.
 * Manages authentication state and provides login/logout functionality.
 */
const AuthProvider = ({ children }: AuthProviderProps) => {
  // Persistent auth state using custom localStorage hook
  const [authToken, setAuthToken] = useLocalStorage<string | null>('dms_auth_token', null);
  const [mobileNumber, setMobileNumber] = useLocalStorage<string | null>('dms_mobile_number', null);
  
  // Local component state for auth status
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  /**
   * Initialize authentication state from localStorage
   * This runs once on component mount to restore session
   */
  useEffect(() => {
    const initializeAuth = () => {
      try {
        // Check if we have a valid token and mobile number
        if (authToken && mobileNumber) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Failed to initialize auth state:', error);
        // Clear potentially corrupted auth data
        handleLogout();
      }
    };

    initializeAuth();
  }, [authToken, mobileNumber]);

  /**
   * Login function - stores auth data and updates state
   * 
   * @param token - Authentication token from API
   * @param mobile - Mobile number used for authentication
   */
  const handleLogin = (token: string, mobile: string) => {
    try {
      setAuthToken(token);
      setMobileNumber(mobile);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Failed to store auth data:', error);
      throw new Error('Authentication storage failed');
    }
  };

  /**
   * Logout function - clears auth data and updates state
   * Ensures complete cleanup of authentication state
   */
  const handleLogout = () => {
    try {
      setAuthToken(null);
      setMobileNumber(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Failed to clear auth data:', error);
      // Force clear state even if localStorage fails
      setIsAuthenticated(false);
    }
  };

  /**
   * Context value object
   * Combines auth state with actions for child components
   */
  const contextValue: AuthContextType = {
    isAuthenticated,
    token: authToken,
    mobileNumber,
    login: handleLogin,
    logout: handleLogout,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Custom hook for using authentication context
 * 
 * Provides type-safe access to auth state and actions.
 * Throws error if used outside AuthProvider for better developer experience.
 * 
 * @returns AuthContextType with current auth state and actions
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error(
      'useAuth must be used within an AuthProvider. ' +
      'Make sure to wrap your app with <AuthProvider>.'
    );
  }
  
  return context;
};

export default AuthProvider;
