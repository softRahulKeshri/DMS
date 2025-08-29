/**
 * Document Upload Component
 * 
 * Handles document upload with metadata collection for the DMS.
 * 
 * Features:
 * - Drag-and-drop file upload interface
 * - Comprehensive metadata form (major_head, minor_head, date, remarks, tags)
 * - File type validation and size limits
 * - Real-time form validation
 * - Tag input with suggestions
 * - Progress tracking during upload
 * 
 * Architecture decisions:
 * - Uses controlled form pattern for all inputs
 * - Implements file validation before upload
 * - Separates file handling from metadata collection
 * - Provides clear visual feedback for upload progress
 * - Handles errors gracefully with recovery options
 * - Uses semantic HTML for accessibility
 */

import { useState, useRef } from 'react';
import { DocumentUploadFormData, LoadingState } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { DMSApiService } from '@/services/api';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

interface DocumentUploadProps {
  className?: string;
}

/**
 * Document Upload Component
 * 
 * Provides interface for uploading documents with required metadata.
 */
const DocumentUpload = ({ className = "" }: DocumentUploadProps) => {
  const { token } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<DocumentUploadFormData>({
    majorHead: '',
    minorHead: '',
    documentDate: '',
    documentRemarks: '',
    tags: [],
    file: null,
  });
  
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [error, setError] = useState<string>('');
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [currentTag, setCurrentTag] = useState<string>('');

  /**
   * Handles file selection from input or drag-and-drop
   */
  const handleFileSelect = (file: File) => {
    // Validate file type (common document formats)
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg',
      'image/png',
      'image/gif',
      'text/plain'
    ];

    if (!allowedTypes.includes(file.type)) {
      setError('Please select a valid document file (PDF, DOC, DOCX, JPG, PNG, GIF, TXT)');
      return;
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB in bytes
    if (file.size > maxSize) {
      setError('File size must be less than 10MB');
      return;
    }

    setFormData(prev => ({
      ...prev,
      file
    }));
    setError('');
  };

  /**
   * Handles file input change event
   */
  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  /**
   * Handles drag and drop events
   */
  const handleDragEvents = {
    onDragEnter: (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(true);
    },
    onDragLeave: (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
    },
    onDragOver: (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
    },
    onDrop: (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      
      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0) {
        handleFileSelect(files[0]);
      }
    }
  };

  /**
   * Handles form field changes
   */
  const handleFieldChange = (field: keyof Omit<DocumentUploadFormData, 'file' | 'tags'>) => {
    return (value: string) => {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
      
      if (error) {
        setError('');
      }
    };
  };

  /**
   * Handles tag input and addition
   */
  const handleTagKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    }
  };

  /**
   * Adds a new tag to the list
   */
  const addTag = () => {
    const tag = currentTag.trim();
    if (tag && !formData.tags.includes(tag)) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
      setCurrentTag('');
    }
  };

  /**
   * Removes a tag from the list
   */
  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  /**
   * Validates form data before submission
   */
  const validateForm = (): string => {
    if (!formData.file) {
      return 'Please select a file to upload';
    }
    if (!formData.majorHead.trim()) {
      return 'Major Head is required';
    }
    if (!formData.minorHead.trim()) {
      return 'Minor Head is required';
    }
    if (!formData.documentDate) {
      return 'Document Date is required';
    }
    if (!formData.documentRemarks.trim()) {
      return 'Document Remarks are required';
    }
    return '';
  };

  /**
   * Handles form submission and document upload
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    if (!token) {
      setError('Authentication token not found. Please log in again.');
      return;
    }

    setLoadingState('loading');
    setError('');

    try {
      // Convert form data to API format
      const uploadData = {
        file: formData.file!,
        data: {
          major_head: formData.majorHead,
          minor_head: formData.minorHead,
          document_date: formData.documentDate,
          document_remarks: formData.documentRemarks,
          tags: formData.tags.map(tag => ({ tag_name: tag })),
          user_id: 'current_user' // This should come from auth context if available
        }
      };

      await DMSApiService.uploadDocument(uploadData, token);
      
      setLoadingState('success');
      
      // Reset form after successful upload
      setFormData({
        majorHead: '',
        minorHead: '',
        documentDate: '',
        documentRemarks: '',
        tags: [],
        file: null,
      });
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      
      setTimeout(() => setLoadingState('idle'), 3000); // Clear success state after 3s
      
    } catch (error) {
      setLoadingState('error');
      
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Failed to upload document. Please try again.');
      }
    }
  };

  /**
   * Formats file size for display
   */
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  /**
   * Gets today's date in YYYY-MM-DD format for date input max value
   */
  const getTodayDate = (): string => {
    return new Date().toISOString().split('T')[0];
  };

  return (
    <div className={`space-y-8 ${className}`}>
      {/* Upload Form */}
      <div className="card">
        <h2 className="text-xl font-semibold text-secondary-800 mb-6">
          📄 Upload New Document
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* File Upload Area */}
          <div className="space-y-4">
            <label className="block text-sm font-medium text-secondary-700">
              Document File *
            </label>
            
            {/* Drag and Drop Zone */}
            <div 
              className={`
                relative border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200
                ${dragActive 
                  ? 'border-primary-500 bg-primary-50' 
                  : formData.file 
                    ? 'border-success-500 bg-success-50'
                    : 'border-secondary-300 hover:border-secondary-400'
                }
              `}
              {...handleDragEvents}
            >
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileInputChange}
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,.txt"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                aria-describedby="file-upload-help"
              />
              
              {formData.file ? (
                <div className="space-y-2">
                  <div className="text-success-600 text-4xl">✓</div>
                  <h3 className="text-lg font-medium text-success-800">
                    {formData.file.name}
                  </h3>
                  <p className="text-success-600">
                    {formatFileSize(formData.file.size)}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setFormData(prev => ({ ...prev, file: null }));
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    className="mt-2"
                  >
                    Change File
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-secondary-400 text-4xl">📁</div>
                  <div>
                    <h3 className="text-lg font-medium text-secondary-800">
                      Drop files here or click to browse
                    </h3>
                    <p className="text-secondary-500 mt-1">
                      Supports: PDF, DOC, DOCX, JPG, PNG, GIF, TXT (max 10MB)
                    </p>
                  </div>
                </div>
              )}
            </div>
            
            <div id="file-upload-help" className="text-xs text-secondary-500">
              Choose a document file to upload with metadata
            </div>
          </div>

          {/* Metadata Form */}
          <div className="grid md:grid-cols-2 gap-6">
            <Input
              type="text"
              label="Major Head"
              placeholder="e.g., Company, Legal, HR"
              value={formData.majorHead}
              onChange={handleFieldChange('majorHead')}
              required
              disabled={loadingState === 'loading'}
            />
            
            <Input
              type="text"
              label="Minor Head"
              placeholder="e.g., Work Order, Contract"
              value={formData.minorHead}
              onChange={handleFieldChange('minorHead')}
              required
              disabled={loadingState === 'loading'}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Input
              type="date"
              label="Document Date"
              value={formData.documentDate}
              onChange={handleFieldChange('documentDate')}
              max={getTodayDate()}
              required
              disabled={loadingState === 'loading'}
            />
          </div>

          {/* Document Remarks */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-secondary-700">
              Document Remarks *
            </label>
            <textarea
              placeholder="Enter document description and remarks..."
              value={formData.documentRemarks}
              onChange={(e) => handleFieldChange('documentRemarks')(e.target.value)}
              required
              disabled={loadingState === 'loading'}
              rows={4}
              className="input resize-none"
            />
          </div>

          {/* Tags Input */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-secondary-700">
              Tags
            </label>
            
            <div className="flex space-x-2">
              <Input
                type="text"
                placeholder="Enter tag and press Enter"
                value={currentTag}
                onChange={setCurrentTag}
                onKeyDown={handleTagKeyPress}
                disabled={loadingState === 'loading'}
                className="flex-1"
              />
              <Button
                type="button"
                variant="outline"
                onClick={addTag}
                disabled={!currentTag.trim() || loadingState === 'loading'}
              >
                Add
              </Button>
            </div>
            
            {/* Tag List */}
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {formData.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      disabled={loadingState === 'loading'}
                      className="ml-2 text-primary-600 hover:text-primary-800 focus:outline-none"
                      aria-label={`Remove ${tag} tag`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-error-50 border border-error-200 rounded-lg">
              <p className="text-error-800 text-sm">
                {error}
              </p>
            </div>
          )}

          {/* Success Message */}
          {loadingState === 'success' && (
            <div className="p-4 bg-success-50 border border-success-200 rounded-lg">
              <p className="text-success-800 text-sm">
                ✓ Document uploaded successfully!
              </p>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                // Reset form
                setFormData({
                  majorHead: '',
                  minorHead: '',
                  documentDate: '',
                  documentRemarks: '',
                  tags: [],
                  file: null,
                });
                setCurrentTag('');
                setError('');
                if (fileInputRef.current) fileInputRef.current.value = '';
              }}
              disabled={loadingState === 'loading'}
            >
              Clear Form
            </Button>
            
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loadingState === 'loading'}
              disabled={!formData.file || loadingState === 'loading'}
            >
              {loadingState === 'loading' ? 'Uploading...' : 'Upload Document'}
            </Button>
          </div>
        </form>
      </div>

      {/* Upload Guidelines */}
      <div className="card bg-secondary-50">
        <h3 className="font-semibold text-secondary-800 mb-4">
          📋 Upload Guidelines
        </h3>
        <ul className="space-y-2 text-sm text-secondary-600">
          <li>• Supported formats: PDF, DOC, DOCX, JPG, PNG, GIF, TXT</li>
          <li>• Maximum file size: 10MB</li>
          <li>• All metadata fields are required for proper categorization</li>
          <li>• Use relevant tags for better searchability</li>
          <li>• Document date should match the actual document creation date</li>
        </ul>
      </div>
    </div>
  );
};

export default DocumentUpload;
