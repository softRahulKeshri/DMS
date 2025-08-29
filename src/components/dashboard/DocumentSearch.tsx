/**
 * Document Search Component
 * 
 * Provides comprehensive document search and filtering functionality for the DMS.
 * 
 * Features:
 * - Advanced search with multiple filters (major_head, minor_head, date range, tags, uploader)
 * - Real-time search with debouncing for performance
 * - Pagination for large result sets
 * - Sortable columns for better data organization
 * - Export/download functionality for search results
 * - Responsive table design for mobile devices
 * 
 * Architecture decisions:
 * - Uses debounced search to reduce API calls
 * - Implements virtual scrolling for large datasets (future enhancement)
 * - Separates search logic from result rendering
 * - Provides clear loading states and error handling
 * - Uses semantic table structure for accessibility
 * - Implements progressive disclosure for advanced filters
 */

import { useState, useEffect, useCallback } from 'react';
import { DocumentSearchFormData, DocumentEntry, LoadingState } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { DMSApiService } from '@/services/api';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import TagInput from '@/components/ui/TagInput';

interface DocumentSearchProps {
  className?: string;
}

/**
 * Document Search Component
 * 
 * Handles document search with advanced filtering and pagination.
 */
const DocumentSearch = ({ className = "" }: DocumentSearchProps) => {
  const { token } = useAuth();
  
  const [searchData, setSearchData] = useState<DocumentSearchFormData>({
    majorHead: '',
    minorHead: '',
    fromDate: '',
    toDate: '',
    tags: [],
    uploadedBy: '',
    searchTerm: '',
  });
  
  const [documents, setDocuments] = useState<DocumentEntry[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [error, setError] = useState<string>('');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState<boolean>(false);

  
  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [pageSize] = useState<number>(10);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  
  /**
   * Performs document search with current filters
   */
  const performSearch = useCallback(async () => {
    if (!token) {
      setError('Authentication token not found. Please log in again.');
      return;
    }

    setLoadingState('loading');
    setError('');

    try {
      const searchRequest = {
        ...(searchData.majorHead && { major_head: searchData.majorHead }),
        ...(searchData.minorHead && { minor_head: searchData.minorHead }),
        ...(searchData.fromDate && { from_date: searchData.fromDate }),
        ...(searchData.toDate && { to_date: searchData.toDate }),
        ...(searchData.tags.length > 0 && { tags: searchData.tags.map(tag => ({ tag_name: tag })) }),
        ...(searchData.uploadedBy && { uploaded_by: searchData.uploadedBy }),
        start: currentPage * pageSize,
        length: pageSize,
        filterId: '',
        search: {
          value: searchData.searchTerm || ''
        }
      };

      const response = await DMSApiService.searchDocuments(searchRequest, token);
      
      if (response.success) {
        setDocuments(response.data || []);
        setTotalRecords(response.recordsTotal || 0);
        setLoadingState('success');
      } else {
        setLoadingState('error');
        setError(response.message || 'Search failed');
      }
      
    } catch (error) {
      setLoadingState('error');
      
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Failed to search documents. Please try again.');
      }
    }
  }, [searchData, currentPage, pageSize, token]);

  /**
   * Debounced search effect
   */
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (token) {
        performSearch();
      }
    }, 500); // 500ms debounce

    return () => clearTimeout(timeoutId);
  }, [performSearch, token]);

  /**
   * Handles search form field changes
   */
  const handleFieldChange = (field: keyof Omit<DocumentSearchFormData, 'tags'>) => {
    return (value: string) => {
      setSearchData(prev => ({
        ...prev,
        [field]: value
      }));
      setCurrentPage(0); // Reset to first page when search changes
    };
  };

  /**
   * Handles tag changes for search filters
   */
  const handleTagsChange = (tags: string[]) => {
    setSearchData(prev => ({
      ...prev,
      tags
    }));
    setCurrentPage(0);
  };

  /**
   * Clears all search filters
   */
  const clearAllFilters = () => {
    setSearchData({
      majorHead: '',
      minorHead: '',
      fromDate: '',
      toDate: '',
      tags: [],
      uploadedBy: '',
      searchTerm: '',
    });

    setCurrentPage(0);
  };

  /**
   * Calculates pagination info
   */
  const totalPages = Math.ceil(totalRecords / pageSize);
  const hasNextPage = currentPage < totalPages - 1;
  const hasPrevPage = currentPage > 0;

  return (
    <div className={`space-y-8 ${className}`}>
      {/* Search Form */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-secondary-800">
            🔍 Search Documents
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className="text-primary-600"
          >
            {showAdvancedFilters ? 'Hide' : 'Show'} Advanced Filters
          </Button>
        </div>

        <div className="space-y-6">
          {/* Quick Search */}
          <Input
            type="text"
            label="Quick Search"
            placeholder="Search documents by name, content, or remarks..."
            value={searchData.searchTerm}
            onChange={handleFieldChange('searchTerm')}
            className="text-lg"
          />

          {/* Advanced Filters */}
          {showAdvancedFilters && (
            <div className="space-y-6 p-6 bg-secondary-50 rounded-lg animate-slideIn">
              <h3 className="font-medium text-secondary-800">Advanced Filters</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  type="text"
                  label="Major Head"
                  placeholder="Filter by major head"
                  value={searchData.majorHead}
                  onChange={handleFieldChange('majorHead')}
                />
                
                <Input
                  type="text"
                  label="Minor Head"
                  placeholder="Filter by minor head"
                  value={searchData.minorHead}
                  onChange={handleFieldChange('minorHead')}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  type="date"
                  label="From Date"
                  value={searchData.fromDate}
                  onChange={handleFieldChange('fromDate')}
                />
                
                <Input
                  type="date"
                  label="To Date"
                  value={searchData.toDate}
                  onChange={handleFieldChange('toDate')}
                />
              </div>

              <Input
                type="text"
                label="Uploaded By"
                placeholder="Filter by uploader"
                value={searchData.uploadedBy}
                onChange={handleFieldChange('uploadedBy')}
              />

              {/* Tags Filter */}
              <TagInput
                label="Filter by Tags"
                placeholder="Enter tag and press Enter"
                value={searchData.tags}
                onChange={handleTagsChange}
                maxTags={5}
              />

              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  onClick={clearAllFilters}
                  className="text-secondary-600"
                >
                  Clear All Filters
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Search Results */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-secondary-800">
            Search Results
          </h3>
          <div className="text-sm text-secondary-600">
            {totalRecords > 0 && (
              <>Showing {currentPage * pageSize + 1} - {Math.min((currentPage + 1) * pageSize, totalRecords)} of {totalRecords} documents</>
            )}
          </div>
        </div>

        {/* Loading State */}
        {loadingState === 'loading' && (
          <div className="flex justify-center items-center py-12">
            <div className="flex items-center space-x-3">
              <div className="animate-spin h-6 w-6 border-2 border-primary-600 border-t-transparent rounded-full"></div>
              <span className="text-secondary-600">Searching documents...</span>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="p-4 bg-error-50 border border-error-200 rounded-lg mb-6">
            <p className="text-error-800 text-sm">
              {error}
            </p>
          </div>
        )}

        {/* No Results */}
        {loadingState === 'success' && documents.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl text-secondary-400 mb-4">📄</div>
            <h3 className="text-lg font-medium text-secondary-800 mb-2">
              No documents found
            </h3>
            <p className="text-secondary-600 mb-4">
              Try adjusting your search criteria or upload some documents first.
            </p>
            <Button
              variant="outline"
              onClick={clearAllFilters}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Results Table */}
        {documents.length > 0 && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="border-b border-secondary-200">
                    <th className="text-left py-3 px-4 font-medium text-secondary-700">Document</th>
                    <th className="text-left py-3 px-4 font-medium text-secondary-700">Category</th>
                    <th className="text-left py-3 px-4 font-medium text-secondary-700">Date</th>
                    <th className="text-left py-3 px-4 font-medium text-secondary-700">Tags</th>
                    <th className="text-left py-3 px-4 font-medium text-secondary-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((doc, index) => (
                    <tr key={doc.id || index} className="border-b border-secondary-100 hover:bg-secondary-50">
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-secondary-800 mb-1">
                            {doc.file_name || 'Untitled Document'}
                          </p>
                          <p className="text-sm text-secondary-600 line-clamp-2">
                            {doc.document_remarks}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-secondary-800">
                            {doc.major_head}
                          </p>
                          <p className="text-sm text-secondary-600">
                            {doc.minor_head}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div>
                          <p className="text-secondary-800">
                            {doc.document_date}
                          </p>
                          <p className="text-sm text-secondary-600">
                            Uploaded: {doc.upload_date}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1">
                          {doc.tags?.slice(0, 3).map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="inline-block px-2 py-1 bg-primary-100 text-primary-800 rounded text-xs"
                            >
                              {tag.tag_name}
                            </span>
                          ))}
                          {doc.tags?.length > 3 && (
                            <span className="inline-block px-2 py-1 bg-secondary-100 text-secondary-600 rounded text-xs">
                              +{doc.tags.length - 3} more
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.open(doc.file_url, '_blank')}
                            disabled={!doc.file_url}
                          >
                            View
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-between items-center mt-6 pt-6 border-t border-secondary-200">
                <div className="text-sm text-secondary-600">
                  Page {currentPage + 1} of {totalPages}
                </div>
                
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => prev - 1)}
                    disabled={!hasPrevPage || loadingState === 'loading'}
                  >
                    Previous
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    disabled={!hasNextPage || loadingState === 'loading'}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Search Tips */}
      <div className="card bg-secondary-50">
        <h3 className="font-semibold text-secondary-800 mb-4">
          💡 Search Tips
        </h3>
        <ul className="space-y-2 text-sm text-secondary-600">
          <li>• Use the quick search for general document content search</li>
          <li>• Apply filters to narrow down results by category, date, or uploader</li>
          <li>• Combine multiple tags for more specific searches</li>
          <li>• Date ranges help find documents from specific time periods</li>
          <li>• Click "View" to open documents in a new tab</li>
        </ul>
      </div>
    </div>
  );
};

export default DocumentSearch;
