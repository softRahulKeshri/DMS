/**
 * Main Dashboard Component for Document Management System
 *
 * Central hub for all document management operations including:
 * - Document upload with metadata
 * - Document search and filtering
 * - Tag management and suggestions
 * - Document listing with pagination
 *
 * Features:
 * - Tab-based navigation between upload and search
 * - Real-time search with debouncing
 * - Drag-and-drop file upload
 * - Advanced filtering options
 * - Responsive design for mobile and desktop
 *
 * Architecture decisions:
 * - Uses compound component pattern for modularity
 * - Implements state management for active tab
 * - Separates upload and search concerns into distinct sections
 * - Provides consistent loading states across all operations
 * - Uses progressive disclosure for advanced features
 */

import { useState } from "react";
import { BaseComponentProps } from "@/types";
import Layout from "@/components/layout/Layout";
import DocumentUpload from "./DocumentUpload";
import DocumentSearch from "./DocumentSearch";

type DashboardTab = "upload" | "search";

interface DashboardProps extends BaseComponentProps {}

/**
 * Dashboard Component
 *
 * Main interface for document management operations.
 * Provides tabbed navigation between upload and search functionality.
 */
const Dashboard = ({ className = "" }: DashboardProps) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>("upload");

  /**
   * Tab configuration for navigation
   */
  const tabs = [
    {
      id: "upload" as const,
      label: "Upload Document",
      icon: "📄",
      description: "Upload new documents with metadata",
    },
    {
      id: "search" as const,
      label: "Search Documents",
      icon: "🔍",
      description: "Search and filter existing documents",
    },
  ];

  /**
   * Handles tab switching with accessibility support
   */
  const handleTabChange = (tabId: DashboardTab) => {
    setActiveTab(tabId);
  };

  return (
    <Layout title="Document Management System" className={className}>
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-800 mb-2">
            Document Management
          </h1>
          <p className="text-secondary-600">
            Upload, organize, and search your documents efficiently
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-secondary-200">
            <nav className="flex space-x-8" role="tablist">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls={`${tab.id}-panel`}
                  onClick={() => handleTabChange(tab.id)}
                  className={`
                    flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm
                    transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                    ${
                      activeTab === tab.id
                        ? "border-primary-600 text-primary-600"
                        : "border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300"
                    }
                  `}
                >
                  <span className="text-lg" aria-hidden="true">
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[500px]">
          {/* Upload Tab */}
          <div
            role="tabpanel"
            id="upload-panel"
            aria-labelledby="upload-tab"
            className={activeTab === "upload" ? "block" : "hidden"}
          >
            {activeTab === "upload" && (
              <div className="animate-slideIn">
                <DocumentUpload />
              </div>
            )}
          </div>

          {/* Search Tab */}
          <div
            role="tabpanel"
            id="search-panel"
            aria-labelledby="search-tab"
            className={activeTab === "search" ? "block" : "hidden"}
          >
            {activeTab === "search" && (
              <div className="animate-slideIn">
                <DocumentSearch />
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats Card */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="card text-center border-l-4 border-primary-600">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="font-semibold text-secondary-800 mb-2">Analytics</h3>
            <p className="text-sm text-secondary-600">
              View document statistics and insights
            </p>
          </div>

          <div className="card text-center border-l-4 border-success-600">
            <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🔒</span>
            </div>
            <h3 className="font-semibold text-secondary-800 mb-2">
              Secure Storage
            </h3>
            <p className="text-sm text-secondary-600">
              Enterprise-grade security and compliance
            </p>
          </div>

          <div className="card text-center border-l-4 border-accent-600">
            <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="font-semibold text-secondary-800 mb-2">
              Fast Search
            </h3>
            <p className="text-sm text-secondary-600">
              Lightning-fast document retrieval
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
