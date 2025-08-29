// Common types used across the application

export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T = unknown> {
  data: T;
  message: string;
  success: boolean;
  errors?: string[];
}

export interface PaginatedResponse<T = unknown> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface User extends BaseEntity {
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: UserRole;
  isActive: boolean;
}

export enum UserRole {
  ADMIN = "admin",
  USER = "user",
  MODERATOR = "moderator",
}

// Form types
export interface FormField {
  name: string;
  label: string;
  type:
    | "text"
    | "email"
    | "password"
    | "number"
    | "select"
    | "textarea"
    | "checkbox";
  required?: boolean;
  placeholder?: string;
  options?: SelectOption[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: RegExp;
    message?: string;
  };
}

// Component props types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ButtonProps extends BaseComponentProps {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export interface InputProps extends BaseComponentProps {
  type?: "text" | "email" | "password" | "number" | "tel" | "url" | "date";
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  onKeyDown?: (e: React.KeyboardEvent) => void;
  error?: string;
  label?: string;
  maxLength?: number;
  max?: string;
  inputMode?: "text" | "numeric" | "decimal" | "tel" | "search" | "email" | "url";
  pattern?: string;
  autoComplete?: string;
}

// API types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
  refreshToken: string;
}

// Theme types
export interface Theme {
  colors: {
    primary: Record<string, string>;
    secondary: Record<string, string>;
    success: Record<string, string>;
    warning: Record<string, string>;
    error: Record<string, string>;
  };
  spacing: Record<string, string>;
  typography: {
    fontSizes: Record<string, string>;
    fontWeights: Record<string, number>;
  };
}

// Navigation types
export interface NavItem {
  label: string;
  href: string;
  icon?: React.ComponentType;
  children?: NavItem[];
  badge?: string | number;
}

// Loading states
export type LoadingState = "idle" | "loading" | "success" | "error";

// Document Management System Types
export interface DMSTag {
  tag_name: string;
}

export interface DocumentMetadata {
  major_head: string;
  minor_head: string;
  document_date: string; // Format: DD-MM-YYYY
  document_remarks: string;
  tags: DMSTag[];
  user_id: string;
}

export interface OTPGenerateRequest {
  mobile_number: string;
}

export interface OTPValidateRequest {
  mobile_number: string;
  otp: string;
}

export interface OTPValidateResponse {
  token: string;
  message: string;
  success: boolean;
}

export interface DocumentUploadRequest {
  file: File;
  data: DocumentMetadata;
}

export interface DocumentSearchRequest {
  major_head?: string;
  minor_head?: string;
  from_date?: string; // Format: DD-MM-YYYY
  to_date?: string; // Format: DD-MM-YYYY
  tags?: DMSTag[];
  uploaded_by?: string;
  start: number; // Pagination start
  length: number; // Pagination length
  filterId: string;
  search: {
    value: string;
  };
}

export interface DocumentEntry {
  id: string;
  major_head: string;
  minor_head: string;
  document_date: string;
  document_remarks: string;
  tags: DMSTag[];
  uploaded_by: string;
  file_url: string;
  file_name: string;
  upload_date: string;
}

export interface DocumentSearchResponse extends ApiResponse<DocumentEntry[]> {
  recordsTotal: number;
  recordsFiltered: number;
}

export interface DocumentTagsRequest {
  term: string;
}

export interface DocumentTagsResponse extends ApiResponse<DMSTag[]> {}

// Authentication Context Types
export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  mobileNumber: string | null;
}

export interface AuthContextType extends AuthState {
  login: (token: string, mobileNumber: string) => void;
  logout: () => void;
}

// Form Types for DMS
export interface OTPFormData {
  mobileNumber: string;
}

export interface OTPValidationFormData {
  otp: string;
}

export interface DocumentUploadFormData {
  majorHead: string;
  minorHead: string;
  documentDate: string;
  documentRemarks: string;
  tags: string[];
  file: File | null;
}

export interface DocumentSearchFormData {
  majorHead: string;
  minorHead: string;
  fromDate: string;
  toDate: string;
  tags: string[];
  uploadedBy: string;
  searchTerm: string;
}

// Generic utility types
export type Nullable<T> = T | null;
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;
