import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/globals.css";

/**
 * Main entry point for the React application
 *
 * This file initializes the React app with:
 * - StrictMode for development warnings and checks
 * - Global CSS imports including Tailwind styles
 * - Root component mounting
 *
 * The StrictMode wrapper helps identify potential problems in the application
 * by activating additional checks and warnings for its descendants.
 */

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error(
    'Root element not found. Make sure you have a div with id="root" in your HTML.'
  );
}

const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
