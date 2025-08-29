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
        {/* Premium Page Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-600 to-indigo-600 rounded-3xl mb-6 shadow-lg animate-bounceIn">
            <DocumentTextIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold gradient-text mb-4">
            Document Management
          </h1>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            Upload, organize, and search your documents with enterprise-grade security and lightning-fast performance
          </p>
        </div>

        {/* Premium Tab Navigation */}
        <div className="mb-12">
          <div className="flex justify-center">
            <nav className="glass-effect rounded-2xl p-2" role="tablist">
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
                      flex items-center space-x-3 py-4 px-8 rounded-xl font-semibold text-base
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
        <div className="min-h-[600px]">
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

        {/* Premium Feature Cards */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="card group cursor-pointer">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <ChartBarIcon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-secondary-800 mb-3">Analytics Dashboard</h3>
            <p className="text-secondary-600 leading-relaxed">
              Comprehensive insights and analytics to track your document management performance and usage patterns.
            </p>
          </div>

          <div className="card group cursor-pointer">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <ShieldCheckIcon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-secondary-800 mb-3">Enterprise Security</h3>
            <p className="text-secondary-600 leading-relaxed">
              Military-grade encryption, compliance certifications, and advanced access controls keep your documents secure.
            </p>
          </div>

          <div className="card group cursor-pointer">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <BoltIcon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-secondary-800 mb-3">Lightning Search</h3>
            <p className="text-secondary-600 leading-relaxed">
              AI-powered search with instant results, smart filters, and intelligent document categorization.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
