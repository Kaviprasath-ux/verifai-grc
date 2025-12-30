// Risk Types
export type RiskType = "ASSET_RISK" | "PROCESS_RISK";
export type RiskStatus = "OPEN" | "IN_PROGRESS" | "COMPLETED" | "AWAITING_APPROVAL" | "ASSESSMENT_PENDING";
export type RiskRating = "LOW" | "MEDIUM" | "HIGH" | "VERY_HIGH" | "CATASTROPHIC";

// Assessment Types
export type AssessmentStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED" | "APPROVED" | "REJECTED";

// Response Types
export type ResponseStrategy = "ACCEPT" | "AVOID" | "MITIGATE" | "TRANSFER";
export type ResponseStatus = "PLANNED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

// Control Types
export type ControlStatus = "NOT_IMPLEMENTED" | "PARTIALLY_IMPLEMENTED" | "FULLY_IMPLEMENTED" | "NOT_APPLICABLE";

// Exception Types
export type ExceptionStatus = "PENDING" | "APPROVED" | "REJECTED" | "EXPIRED";

// Audit Types
export type AuditStatus = "PLANNED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
export type FindingSeverity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type FindingStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";

// User Types
export type Role = "ADMIN" | "USER" | "AUDITOR" | "COMPLIANCE_OFFICER" | "RISK_MANAGER";

// Navigation Types
export interface NavItem {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  disabled?: boolean;
  children?: NavItem[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

// Table Types
export interface DataTableColumn<T> {
  accessorKey: keyof T | string;
  header: string;
  cell?: (row: T) => React.ReactNode;
}

// Form Types
export interface SelectOption {
  label: string;
  value: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
