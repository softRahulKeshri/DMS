/**
 * DMS API Service Layer
 * 
 * Centralized service for all Document Management System API calls.
 * 
 * Key features:
 * - Consistent error handling across all endpoints
 * - Type-safe API calls with TypeScript interfaces
 * - Automatic token injection for authenticated requests
 * - Centralized base URL configuration
 * - Clean separation between API logic and component logic
 * 
 * Architecture decisions:
 * - Uses native fetch API for lightweight HTTP requests
 * - Implements proper error boundaries for network failures
 * - Returns typed responses for compile-time safety
 * - Handles both FormData and JSON request bodies appropriately
 */

import {
  OTPGenerateRequest,
  OTPValidateRequest,
  OTPValidateResponse,
  DocumentUploadRequest,
  DocumentSearchRequest,
  DocumentSearchResponse,
  DocumentTagsRequest,
  DocumentTagsResponse,
  ApiResponse
} from '@/types';

// Base API configuration
const API_BASE_URL = 'https://apis.allsoft.co/api/documentManagement';

/**
 * API Error class for better error handling
 */
class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public response?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Generic fetch wrapper with error handling
 */
const fetchWithErrorHandling = async <T>(
  url: string,
  options: RequestInit = {}
): Promise<T> => {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        errorData.message || `HTTP ${response.status}: ${response.statusText}`,
        response.status,
        errorData
      );
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    // Network or parsing errors
    throw new ApiError(
      error instanceof Error ? error.message : 'Network request failed',
      0
    );
  }
};

/**
 * Fetch wrapper for FormData requests (file uploads)
 */
const fetchFormDataWithErrorHandling = async <T>(
  url: string,
  formData: FormData,
  token?: string
): Promise<T> => {
  try {
    const headers: Record<string, string> = {};
    if (token) {
      headers['token'] = token;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        errorData.message || `HTTP ${response.status}: ${response.statusText}`,
        response.status,
        errorData
      );
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    throw new ApiError(
      error instanceof Error ? error.message : 'File upload failed',
      0
    );
  }
};

/**
 * DMS API Service Class
 */
export class DMSApiService {
  /**
   * Generate OTP for mobile number authentication
   * 
   * @param request - Mobile number to generate OTP for
   * @returns Promise with API response
   */
  static async generateOTP(request: OTPGenerateRequest): Promise<ApiResponse> {
    return fetchWithErrorHandling<ApiResponse>(
      `${API_BASE_URL}/generateOTP`,
      {
        method: 'POST',
        body: JSON.stringify(request),
      }
    );
  }

  /**
   * Validate OTP and get authentication token
   * 
   * @param request - Mobile number and OTP for validation
   * @returns Promise with token and user info
   */
  static async validateOTP(
    request: OTPValidateRequest
  ): Promise<OTPValidateResponse> {
    return fetchWithErrorHandling<OTPValidateResponse>(
      `${API_BASE_URL}/validateOTP`,
      {
        method: 'POST',
        body: JSON.stringify(request),
      }
    );
  }

  /**
   * Upload document with metadata
   * 
   * @param request - File and metadata for upload
   * @param token - Authentication token
   * @returns Promise with upload response
   */
  static async uploadDocument(
    request: DocumentUploadRequest,
    token: string
  ): Promise<ApiResponse> {
    const formData = new FormData();
    formData.append('file', request.file);
    formData.append('data', JSON.stringify(request.data));

    return fetchFormDataWithErrorHandling<ApiResponse>(
      `${API_BASE_URL}/saveDocumentEntry`,
      formData,
      token
    );
  }

  /**
   * Search documents with filters and pagination
   * 
   * @param request - Search criteria and pagination params
   * @param token - Authentication token
   * @returns Promise with search results
   */
  static async searchDocuments(
    request: DocumentSearchRequest,
    token: string
  ): Promise<DocumentSearchResponse> {
    return fetchWithErrorHandling<DocumentSearchResponse>(
      `${API_BASE_URL}/searchDocumentEntry`,
      {
        method: 'POST',
        headers: {
          token,
        },
        body: JSON.stringify(request),
      }
    );
  }

  /**
   * Get available document tags based on search term
   * 
   * @param request - Search term for tag filtering
   * @param token - Authentication token
   * @returns Promise with available tags
   */
  static async getDocumentTags(
    request: DocumentTagsRequest,
    token: string
  ): Promise<DocumentTagsResponse> {
    return fetchWithErrorHandling<DocumentTagsResponse>(
      `${API_BASE_URL}/documentTags`,
      {
        method: 'POST',
        headers: {
          token,
        },
        body: JSON.stringify(request),
      }
    );
  }
}

/**
 * Export individual API methods for convenience
 */
export const {
  generateOTP,
  validateOTP,
  uploadDocument,
  searchDocuments,
  getDocumentTags,
} = DMSApiService;

export default DMSApiService;
