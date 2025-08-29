/**
 * Error Boundary Component
 * 
 * Catches JavaScript errors anywhere in the child component tree and displays
 * a fallback UI instead of crashing the entire application.
 * 
 * Features:
 * - Graceful error handling for production applications
 * - User-friendly error messages with recovery options
 * - Error reporting to console for debugging
 * - Responsive design for error states
 * - Recovery actions to help users continue
 * 
 * Architecture decisions:
 * - Implements React Error Boundary pattern
 * - Provides different error UIs based on error type
 * - Includes retry functionality for transient errors
 * - Maintains application stability during failures
 * - Logs errors for monitoring and debugging
 */

import { Component, ErrorInfo, ReactNode } from 'react';
import Button from '@/components/ui/Button';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

/**
 * Error Boundary Class Component
 * 
 * Catches errors in child components and provides fallback UI.
 * Uses class component as React Error Boundaries require getDerivedStateFromError.
 */
class ErrorBoundary extends Component<Props, State> {
  public override state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  /**
   * Static method to update state when an error occurs
   * This method is called during the render phase
   */
  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  /**
   * Component lifecycle method called when an error occurs
   * Used for error reporting and side effects
   */
  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    this.setState({
      error,
      errorInfo,
    });

    // In production, you might want to log this to an error reporting service
    // Example: Sentry, LogRocket, or custom error tracking
    if (process.env['NODE_ENV'] === 'production') {
      // reportError(error, errorInfo);
    }
  }

  /**
   * Handles error recovery - resets error state
   */
  private handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  /**
   * Handles page refresh for more severe errors
   */
  private handleRefresh = () => {
    window.location.reload();
  };

  public override render() {
    if (this.state.hasError) {
      // Render custom fallback UI if provided
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default error UI
      return (
        <div className="min-h-screen bg-gradient-to-br from-error-50 to-error-100 flex items-center justify-center p-4">
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              {/* Error Icon */}
              <div className="text-6xl text-error-500 mb-4">
                ⚠️
              </div>
              
              {/* Error Title */}
              <h2 className="text-2xl font-bold text-error-800 mb-4">
                Something went wrong
              </h2>
              
              {/* Error Description */}
              <p className="text-error-600 mb-6 leading-relaxed">
                We encountered an unexpected error. This might be a temporary issue
                that can be resolved by trying again.
              </p>

              {/* Error Actions */}
              <div className="space-y-3">
                <Button
                  onClick={this.handleRetry}
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  Try Again
                </Button>
                
                <Button
                  onClick={this.handleRefresh}
                  variant="outline"
                  size="md"
                  className="w-full"
                >
                  Refresh Page
                </Button>
              </div>

              {/* Error Details (Development only) */}
              {process.env['NODE_ENV'] === 'development' && this.state.error && (
                <details className="mt-6 text-left">
                  <summary className="text-sm font-medium text-error-800 cursor-pointer">
                    Error Details (Development)
                  </summary>
                  <div className="mt-2 p-3 bg-error-50 border border-error-200 rounded text-xs">
                    <strong>Error:</strong> {this.state.error.message}
                    {this.state.errorInfo && (
                      <>
                        <br />
                        <strong>Stack:</strong>
                        <pre className="mt-1 whitespace-pre-wrap text-xs">
                          {this.state.errorInfo.componentStack}
                        </pre>
                      </>
                    )}
                  </div>
                </details>
              )}

              {/* Contact Support */}
              <div className="mt-6 pt-6 border-t border-error-200">
                <p className="text-xs text-error-600">
                  If this problem persists, please contact our support team.
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
