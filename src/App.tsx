import { useState } from "react";
import { BaseComponentProps } from "@/types";

/**
 * Main App Component
 *
 * This is the root component of our React application. It demonstrates:
 * - Arrow function component syntax (following CTO-level standards)
 * - TypeScript integration with proper typing
 * - Tailwind CSS for styling with custom theme colors
 * - State management with useState hook
 * - Modern React patterns and best practices
 *
 * The component showcases a clean, modern UI with:
 * - Responsive design principles
 * - Accessible button interactions
 * - Smooth animations and transitions
 * - Professional color scheme and typography
 */

interface AppProps extends BaseComponentProps {}

const App = ({ className = "" }: AppProps) => {
  const [count, setCount] = useState(0);

  /**
   * Handles increment action with validation
   * Prevents excessive increments for demonstration purposes
   */
  const handleIncrement = () => {
    if (count < 100) {
      setCount((prev) => prev + 1);
    }
  };

  /**
   * Handles decrement action with validation
   * Prevents negative values
   */
  const handleDecrement = () => {
    if (count > 0) {
      setCount((prev) => prev - 1);
    }
  };

  /**
   * Resets counter to initial state
   */
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100 ${className}`}
    >
      <div className="container mx-auto px-4 py-16">
        {/* Header Section */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gradient mb-4 animate-fadeIn">
            Document Management System
          </h1>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto animate-slideIn">
            A modern, scalable React application built with TypeScript, Tailwind
            CSS, and industry best practices.
          </p>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Counter Demo Card */}
            <div className="card card-hover animate-slideIn">
              <h2 className="text-2xl font-semibold text-secondary-800 mb-6">
                Interactive Counter Demo
              </h2>

              <div className="text-center mb-8">
                <div className="text-6xl font-bold text-primary-600 mb-4 animate-bounceSubtle">
                  {count}
                </div>
                <p className="text-secondary-500">Current count value</p>
              </div>

              <div className="flex gap-3 justify-center flex-wrap">
                <button
                  onClick={handleDecrement}
                  disabled={count <= 0}
                  className="btn btn-outline btn-md"
                  aria-label="Decrease counter"
                >
                  Decrease
                </button>

                <button
                  onClick={handleReset}
                  className="btn btn-ghost btn-md"
                  aria-label="Reset counter"
                >
                  Reset
                </button>

                <button
                  onClick={handleIncrement}
                  disabled={count >= 100}
                  className="btn btn-primary btn-md"
                  aria-label="Increase counter"
                >
                  Increase
                </button>
              </div>

              {count >= 100 && (
                <div className="mt-4 p-3 bg-warning-50 border border-warning-200 rounded-lg">
                  <p className="text-warning-800 text-sm text-center">
                    Maximum count reached!
                  </p>
                </div>
              )}
            </div>

            {/* Features Card */}
            <div className="card card-hover animate-slideIn">
              <h2 className="text-2xl font-semibold text-secondary-800 mb-6">
                Tech Stack Features
              </h2>

              <ul className="space-y-4">
                {[
                  {
                    title: "React 18",
                    description: "Latest React with concurrent features",
                    icon: "⚛️",
                  },
                  {
                    title: "TypeScript",
                    description: "Type-safe development with strict settings",
                    icon: "🔷",
                  },
                  {
                    title: "Tailwind CSS",
                    description: "Utility-first CSS with custom theme",
                    icon: "🎨",
                  },
                  {
                    title: "Vite",
                    description: "Fast build tool with HMR",
                    icon: "⚡",
                  },
                  {
                    title: "ESLint",
                    description: "Code quality and consistency",
                    icon: "🔍",
                  },
                ].map((feature) => (
                  <li key={feature.title} className="flex items-start gap-3">
                    <span className="text-2xl flex-shrink-0 mt-1">
                      {feature.icon}
                    </span>
                    <div>
                      <h3 className="font-semibold text-secondary-800">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-secondary-600">
                        {feature.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer */}
          <footer className="text-center mt-16 py-8 border-t border-secondary-200">
            <p className="text-secondary-500">
              Built with modern React patterns and CTO-level best practices
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;
