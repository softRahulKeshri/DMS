import { useState } from "react";
import { BaseComponentProps } from "@/types";
import Layout from "@/components/layout/Layout";
import DocumentUpload from "./DocumentUpload";
import DocumentSearch from "./DocumentSearch";
import {
  CloudArrowUpIcon,
  MagnifyingGlassIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  BoltIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";

type DashboardTab = "upload" | "search";

interface DashboardProps extends BaseComponentProps {}

const Dashboard = ({ className = "" }: DashboardProps) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>("upload");

  const tabs = [
    {
      id: "upload" as const,
      label: "Upload Document",
      icon: CloudArrowUpIcon,
      description: "Upload new documents with metadata",
    },
    {
      id: "search" as const,
      label: "Search Documents",
      icon: MagnifyingGlassIcon,
      description: "Search and filter existing documents",
    },
  ];

  const handleTabChange = (tabId: DashboardTab) => {
    setActiveTab(tabId);
  };

  return (
    <Layout title="Document Management System" className={className}>
      <div className="max-w-7xl mx-auto">
        {/* Compact Page Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-600 to-indigo-600 rounded-2xl mb-4 shadow-lg animate-bounceIn">
            <DocumentTextIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Document Management
          </h1>
          <p className="text-base text-secondary-600 max-w-xl mx-auto">
            Upload, organize, and search your documents with enterprise-grade
            security
          </p>
        </div>

        {/* Compact Tab Navigation */}
        <div className="mb-8">
          <div className="flex justify-center">
            <nav className="glass-effect rounded-xl p-2" role="tablist">
              {tabs.map((tab, index) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    aria-controls={`${tab.id}-panel`}
                    onClick={() => handleTabChange(tab.id)}
                    className={`
                      flex items-center space-x-2 py-3 px-6 rounded-xl font-semibold text-sm
                      transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                      transform hover:scale-105 active:scale-95
                      ${
                        activeTab === tab.id
                          ? "bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg"
                          : "text-secondary-600 hover:text-secondary-800 hover:bg-white/50"
                      }
                    `}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <IconComponent className="w-6 h-6" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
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

        {/* Compact Feature Cards */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="card group cursor-pointer">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
              <ChartBarIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-secondary-800 mb-2">
              Analytics Dashboard
            </h3>
            <p className="text-sm text-secondary-600 leading-relaxed">
              Comprehensive insights and analytics to track your document
              management performance.
            </p>
          </div>

          <div className="card group cursor-pointer">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
              <ShieldCheckIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-secondary-800 mb-2">
              Enterprise Security
            </h3>
            <p className="text-sm text-secondary-600 leading-relaxed">
              Military-grade encryption, compliance certifications, and advanced
              access controls.
            </p>
          </div>

          <div className="card group cursor-pointer">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
              <BoltIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-secondary-800 mb-2">
              Lightning Search
            </h3>
            <p className="text-sm text-secondary-600 leading-relaxed">
              Advanced search with instant results, smart filters, and
              enhanced categorization.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
