import { createContext, useContext, useEffect, useState } from "react";
import { AuthContextType, BaseComponentProps } from "@/types";
import useLocalStorage from "@/hooks/useLocalStorage";

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps extends BaseComponentProps {}

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [authToken, setAuthToken] = useLocalStorage<string | null>(
    "dms_auth_token",
    null
  );
  const [mobileNumber, setMobileNumber] = useLocalStorage<string | null>(
    "dms_mobile_number",
    null
  );
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    const initializeAuth = () => {
      try {
        if (authToken && mobileNumber) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error("Failed to initialize auth state:", error);
        handleLogout();
      }
    };

    initializeAuth();
  }, [authToken, mobileNumber]);

  const handleLogin = (token: string, mobile: string) => {
    try {
      setAuthToken(token);
      setMobileNumber(mobile);
      setIsAuthenticated(true);
    } catch (error) {
      console.error("Failed to store auth data:", error);
      throw new Error("Authentication storage failed");
    }
  };

  const handleLogout = () => {
    try {
      setAuthToken(null);
      setMobileNumber(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error("Failed to clear auth data:", error);
      setIsAuthenticated(false);
    }
  };

  const contextValue: AuthContextType = {
    isAuthenticated,
    token: authToken,
    mobileNumber,
    login: handleLogin,
    logout: handleLogout,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within an AuthProvider. Make sure to wrap your app with <AuthProvider>."
    );
  }

  return context;
};

export default AuthProvider;
