// Dummy data for the GRC application

export interface Framework {
  id: string;
  name: string;
  version: string;
  description: string;
  status: "Active" | "Draft" | "Archived";
  controlCount: number;
  completionRate: number;
  lastUpdated: string;
  createdAt: string;
}

export interface Control {
  id: string;
  controlId: string;
  name: string;
  description: string;
  frameworkId: string;
  frameworkName: string;
  status: "NOT_IMPLEMENTED" | "PARTIALLY_IMPLEMENTED" | "FULLY_IMPLEMENTED" | "NOT_APPLICABLE";
  owner: string;
  dueDate: string | null;
  evidenceCount: number;
  priority: "Low" | "Medium" | "High" | "Critical";
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface Evidence {
  id: string;
  controlId: string;
  name: string;
  description: string;
  fileUrl: string;
  fileType: string;
  uploadedBy: string;
  uploadedAt: string;
}

// Dummy Frameworks
export const frameworks: Framework[] = [
  {
    id: "fw-1",
    name: "ISO 27001",
    version: "2022",
    description: "Information Security Management System (ISMS) - International standard for managing information security",
    status: "Active",
    controlCount: 93,
    completionRate: 78,
    lastUpdated: "2024-12-20",
    createdAt: "2024-01-15",
  },
  {
    id: "fw-2",
    name: "SOC 2 Type II",
    version: "2017",
    description: "Service Organization Control 2 - Trust Services Criteria for Security, Availability, Processing Integrity, Confidentiality, and Privacy",
    status: "Active",
    controlCount: 64,
    completionRate: 85,
    lastUpdated: "2024-12-18",
    createdAt: "2024-02-01",
  },
  {
    id: "fw-3",
    name: "GDPR",
    version: "2016/679",
    description: "General Data Protection Regulation - EU regulation on data protection and privacy",
    status: "Active",
    controlCount: 45,
    completionRate: 92,
    lastUpdated: "2024-12-15",
    createdAt: "2024-01-20",
  },
  {
    id: "fw-4",
    name: "NIST CSF",
    version: "2.0",
    description: "Cybersecurity Framework - Framework for improving critical infrastructure cybersecurity",
    status: "Active",
    controlCount: 108,
    completionRate: 65,
    lastUpdated: "2024-12-19",
    createdAt: "2024-03-10",
  },
  {
    id: "fw-5",
    name: "PCI DSS",
    version: "4.0",
    description: "Payment Card Industry Data Security Standard - Security standard for card payment processing",
    status: "Active",
    controlCount: 78,
    completionRate: 71,
    lastUpdated: "2024-12-17",
    createdAt: "2024-04-05",
  },
  {
    id: "fw-6",
    name: "HIPAA",
    version: "2013",
    description: "Health Insurance Portability and Accountability Act - US healthcare data protection standard",
    status: "Draft",
    controlCount: 54,
    completionRate: 45,
    lastUpdated: "2024-12-10",
    createdAt: "2024-06-15",
  },
  {
    id: "fw-7",
    name: "CIS Controls",
    version: "8.0",
    description: "Center for Internet Security Controls - Prioritized set of cybersecurity best practices",
    status: "Active",
    controlCount: 153,
    completionRate: 58,
    lastUpdated: "2024-12-14",
    createdAt: "2024-05-20",
  },
  {
    id: "fw-8",
    name: "COBIT",
    version: "2019",
    description: "Control Objectives for Information Technologies - IT governance and management framework",
    status: "Archived",
    controlCount: 40,
    completionRate: 100,
    lastUpdated: "2024-09-01",
    createdAt: "2023-08-10",
  },
];

// Dummy Controls for ISO 27001
export const controls: Control[] = [
  // ISO 27001 Controls
  {
    id: "ctrl-1",
    controlId: "A.5.1.1",
    name: "Policies for information security",
    description: "A set of policies for information security shall be defined, approved by management, published and communicated to employees and relevant external parties.",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    status: "FULLY_IMPLEMENTED",
    owner: "John Smith",
    dueDate: null,
    evidenceCount: 5,
    priority: "High",
    category: "Information Security Policies",
    createdAt: "2024-01-15",
    updatedAt: "2024-12-10",
  },
  {
    id: "ctrl-2",
    controlId: "A.5.1.2",
    name: "Review of policies for information security",
    description: "The policies for information security shall be reviewed at planned intervals or if significant changes occur to ensure their continuing suitability, adequacy and effectiveness.",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    status: "PARTIALLY_IMPLEMENTED",
    owner: "Jane Doe",
    dueDate: "2025-01-15",
    evidenceCount: 2,
    priority: "Medium",
    category: "Information Security Policies",
    createdAt: "2024-01-15",
    updatedAt: "2024-12-05",
  },
  {
    id: "ctrl-3",
    controlId: "A.6.1.1",
    name: "Information security roles and responsibilities",
    description: "All information security responsibilities shall be defined and allocated.",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    status: "FULLY_IMPLEMENTED",
    owner: "Mike Johnson",
    dueDate: null,
    evidenceCount: 8,
    priority: "High",
    category: "Organization of Information Security",
    createdAt: "2024-01-16",
    updatedAt: "2024-11-28",
  },
  {
    id: "ctrl-4",
    controlId: "A.6.1.2",
    name: "Segregation of duties",
    description: "Conflicting duties and areas of responsibility shall be segregated to reduce opportunities for unauthorized or unintentional modification or misuse of the organization's assets.",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    status: "NOT_IMPLEMENTED",
    owner: "Sarah Wilson",
    dueDate: "2025-02-28",
    evidenceCount: 0,
    priority: "Critical",
    category: "Organization of Information Security",
    createdAt: "2024-01-16",
    updatedAt: "2024-12-01",
  },
  {
    id: "ctrl-5",
    controlId: "A.6.1.3",
    name: "Contact with authorities",
    description: "Appropriate contacts with relevant authorities shall be maintained.",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    status: "FULLY_IMPLEMENTED",
    owner: "John Smith",
    dueDate: null,
    evidenceCount: 3,
    priority: "Medium",
    category: "Organization of Information Security",
    createdAt: "2024-01-17",
    updatedAt: "2024-10-15",
  },
  {
    id: "ctrl-6",
    controlId: "A.7.1.1",
    name: "Screening",
    description: "Background verification checks on all candidates for employment shall be carried out in accordance with relevant laws, regulations and ethics.",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    status: "FULLY_IMPLEMENTED",
    owner: "HR Manager",
    dueDate: null,
    evidenceCount: 6,
    priority: "High",
    category: "Human Resource Security",
    createdAt: "2024-01-18",
    updatedAt: "2024-12-12",
  },
  {
    id: "ctrl-7",
    controlId: "A.7.2.1",
    name: "Management responsibilities",
    description: "Management shall require all employees and contractors to apply information security in accordance with the established policies and procedures of the organization.",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    status: "PARTIALLY_IMPLEMENTED",
    owner: "Department Heads",
    dueDate: "2025-01-31",
    evidenceCount: 4,
    priority: "High",
    category: "Human Resource Security",
    createdAt: "2024-01-18",
    updatedAt: "2024-12-08",
  },
  {
    id: "ctrl-8",
    controlId: "A.7.2.2",
    name: "Information security awareness, education and training",
    description: "All employees of the organization and, where relevant, contractors shall receive appropriate awareness education and training and regular updates in organizational policies and procedures.",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    status: "PARTIALLY_IMPLEMENTED",
    owner: "Training Manager",
    dueDate: "2025-03-15",
    evidenceCount: 7,
    priority: "Critical",
    category: "Human Resource Security",
    createdAt: "2024-01-19",
    updatedAt: "2024-12-18",
  },
  {
    id: "ctrl-9",
    controlId: "A.8.1.1",
    name: "Inventory of assets",
    description: "Assets associated with information and information processing facilities shall be identified and an inventory of these assets shall be drawn up and maintained.",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    status: "FULLY_IMPLEMENTED",
    owner: "IT Asset Manager",
    dueDate: null,
    evidenceCount: 12,
    priority: "High",
    category: "Asset Management",
    createdAt: "2024-01-20",
    updatedAt: "2024-12-15",
  },
  {
    id: "ctrl-10",
    controlId: "A.8.1.2",
    name: "Ownership of assets",
    description: "Assets maintained in the inventory shall be owned.",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    status: "FULLY_IMPLEMENTED",
    owner: "IT Asset Manager",
    dueDate: null,
    evidenceCount: 8,
    priority: "Medium",
    category: "Asset Management",
    createdAt: "2024-01-20",
    updatedAt: "2024-12-10",
  },
  // SOC 2 Controls
  {
    id: "ctrl-11",
    controlId: "CC1.1",
    name: "COSO Principle 1",
    description: "The entity demonstrates a commitment to integrity and ethical values.",
    frameworkId: "fw-2",
    frameworkName: "SOC 2 Type II",
    status: "FULLY_IMPLEMENTED",
    owner: "Compliance Officer",
    dueDate: null,
    evidenceCount: 9,
    priority: "Critical",
    category: "Control Environment",
    createdAt: "2024-02-01",
    updatedAt: "2024-12-12",
  },
  {
    id: "ctrl-12",
    controlId: "CC1.2",
    name: "COSO Principle 2",
    description: "The board of directors demonstrates independence from management and exercises oversight of the development and performance of internal control.",
    frameworkId: "fw-2",
    frameworkName: "SOC 2 Type II",
    status: "FULLY_IMPLEMENTED",
    owner: "Board Secretary",
    dueDate: null,
    evidenceCount: 6,
    priority: "High",
    category: "Control Environment",
    createdAt: "2024-02-01",
    updatedAt: "2024-11-30",
  },
  {
    id: "ctrl-13",
    controlId: "CC2.1",
    name: "Information and Communication",
    description: "The entity obtains or generates and uses relevant, quality information to support the functioning of internal control.",
    frameworkId: "fw-2",
    frameworkName: "SOC 2 Type II",
    status: "PARTIALLY_IMPLEMENTED",
    owner: "IT Director",
    dueDate: "2025-02-15",
    evidenceCount: 4,
    priority: "High",
    category: "Information and Communication",
    createdAt: "2024-02-02",
    updatedAt: "2024-12-05",
  },
  // GDPR Controls
  {
    id: "ctrl-14",
    controlId: "GDPR-5.1",
    name: "Lawfulness of Processing",
    description: "Personal data shall be processed lawfully, fairly and in a transparent manner in relation to the data subject.",
    frameworkId: "fw-3",
    frameworkName: "GDPR",
    status: "FULLY_IMPLEMENTED",
    owner: "DPO",
    dueDate: null,
    evidenceCount: 11,
    priority: "Critical",
    category: "Principles",
    createdAt: "2024-01-20",
    updatedAt: "2024-12-18",
  },
  {
    id: "ctrl-15",
    controlId: "GDPR-5.2",
    name: "Purpose Limitation",
    description: "Personal data shall be collected for specified, explicit and legitimate purposes and not further processed in a manner that is incompatible with those purposes.",
    frameworkId: "fw-3",
    frameworkName: "GDPR",
    status: "FULLY_IMPLEMENTED",
    owner: "DPO",
    dueDate: null,
    evidenceCount: 8,
    priority: "Critical",
    category: "Principles",
    createdAt: "2024-01-20",
    updatedAt: "2024-12-15",
  },
];

// Dummy Evidence
export const evidence: Evidence[] = [
  {
    id: "ev-1",
    controlId: "ctrl-1",
    name: "Information Security Policy v3.2",
    description: "Current version of the information security policy document",
    fileUrl: "/documents/security-policy-v3.2.pdf",
    fileType: "application/pdf",
    uploadedBy: "John Smith",
    uploadedAt: "2024-12-10",
  },
  {
    id: "ev-2",
    controlId: "ctrl-1",
    name: "Policy Approval Minutes",
    description: "Board meeting minutes approving the security policy",
    fileUrl: "/documents/board-minutes-2024-11.pdf",
    fileType: "application/pdf",
    uploadedBy: "Board Secretary",
    uploadedAt: "2024-11-15",
  },
  {
    id: "ev-3",
    controlId: "ctrl-1",
    name: "Employee Acknowledgment Report",
    description: "Report showing all employees have acknowledged the policy",
    fileUrl: "/documents/acknowledgment-report.xlsx",
    fileType: "application/vnd.ms-excel",
    uploadedBy: "HR Manager",
    uploadedAt: "2024-12-01",
  },
  {
    id: "ev-4",
    controlId: "ctrl-3",
    name: "RACI Matrix",
    description: "Responsibility assignment matrix for information security",
    fileUrl: "/documents/raci-matrix.xlsx",
    fileType: "application/vnd.ms-excel",
    uploadedBy: "Mike Johnson",
    uploadedAt: "2024-11-28",
  },
  {
    id: "ev-5",
    controlId: "ctrl-9",
    name: "Asset Inventory Export",
    description: "Complete export of the asset inventory system",
    fileUrl: "/documents/asset-inventory-2024-12.csv",
    fileType: "text/csv",
    uploadedBy: "IT Asset Manager",
    uploadedAt: "2024-12-15",
  },
];

// Helper functions
export function getFrameworkById(id: string): Framework | undefined {
  return frameworks.find((f) => f.id === id);
}

export function getControlsByFrameworkId(frameworkId: string): Control[] {
  return controls.filter((c) => c.frameworkId === frameworkId);
}

export function getControlById(id: string): Control | undefined {
  return controls.find((c) => c.id === id);
}

export function getEvidenceByControlId(controlId: string): Evidence[] {
  return evidence.filter((e) => e.controlId === controlId);
}

// Statistics helpers
export function getFrameworkStats() {
  return {
    total: frameworks.length,
    active: frameworks.filter((f) => f.status === "Active").length,
    draft: frameworks.filter((f) => f.status === "Draft").length,
    archived: frameworks.filter((f) => f.status === "Archived").length,
    totalControls: frameworks.reduce((acc, f) => acc + f.controlCount, 0),
    avgCompletion: Math.round(
      frameworks.reduce((acc, f) => acc + f.completionRate, 0) / frameworks.length
    ),
  };
}

export function getControlStats(frameworkId?: string) {
  const filteredControls = frameworkId
    ? controls.filter((c) => c.frameworkId === frameworkId)
    : controls;

  return {
    total: filteredControls.length,
    fullyImplemented: filteredControls.filter((c) => c.status === "FULLY_IMPLEMENTED").length,
    partiallyImplemented: filteredControls.filter((c) => c.status === "PARTIALLY_IMPLEMENTED").length,
    notImplemented: filteredControls.filter((c) => c.status === "NOT_IMPLEMENTED").length,
    notApplicable: filteredControls.filter((c) => c.status === "NOT_APPLICABLE").length,
  };
}

// Control categories for ISO 27001
export const iso27001Categories = [
  "Information Security Policies",
  "Organization of Information Security",
  "Human Resource Security",
  "Asset Management",
  "Access Control",
  "Cryptography",
  "Physical and Environmental Security",
  "Operations Security",
  "Communications Security",
  "System Acquisition, Development and Maintenance",
  "Supplier Relationships",
  "Information Security Incident Management",
  "Information Security Aspects of Business Continuity Management",
  "Compliance",
];

// Control owners
export const controlOwners = [
  "John Smith",
  "Jane Doe",
  "Mike Johnson",
  "Sarah Wilson",
  "HR Manager",
  "IT Director",
  "Compliance Officer",
  "DPO",
  "IT Asset Manager",
  "Training Manager",
  "Board Secretary",
  "Department Heads",
];

// ==========================================
// GOVERNANCE DATA
// ==========================================

export interface Policy {
  id: string;
  policyId: string;
  name: string;
  description: string;
  category: PolicyCategory;
  status: "Draft" | "Under Review" | "Approved" | "Published" | "Retired";
  version: string;
  owner: string;
  approver: string;
  effectiveDate: string;
  reviewDate: string;
  lastReviewedDate: string | null;
  documentUrl: string;
  relatedFrameworks: string[];
  acknowledgmentRequired: boolean;
  acknowledgmentRate: number;
  createdAt: string;
  updatedAt: string;
}

export type PolicyCategory =
  | "Information Security"
  | "Data Protection"
  | "Acceptable Use"
  | "Access Control"
  | "Business Continuity"
  | "Incident Response"
  | "Risk Management"
  | "Compliance"
  | "HR & Employment"
  | "Third Party";

export interface Committee {
  id: string;
  name: string;
  description: string;
  purpose: string;
  chairperson: string;
  secretary: string;
  members: CommitteeMember[];
  meetingFrequency: "Weekly" | "Bi-weekly" | "Monthly" | "Quarterly" | "Annual";
  nextMeeting: string | null;
  status: "Active" | "Inactive";
  createdAt: string;
}

export interface CommitteeMember {
  name: string;
  role: string;
  department: string;
}

export interface Meeting {
  id: string;
  committeeId: string;
  committeeName: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  location: string;
  status: "Scheduled" | "In Progress" | "Completed" | "Cancelled";
  agenda: string[];
  attendees: string[];
  minutesUrl: string | null;
  decisions: string[];
  actionItems: ActionItem[];
}

export interface ActionItem {
  id: string;
  description: string;
  assignee: string;
  dueDate: string;
  status: "Open" | "In Progress" | "Completed" | "Overdue";
}

export interface GovernanceRole {
  id: string;
  title: string;
  holder: string;
  department: string;
  responsibilities: string[];
  reportingTo: string;
  appointedDate: string;
  status: "Active" | "Vacant";
}

// Dummy Policies
export const policies: Policy[] = [
  {
    id: "pol-1",
    policyId: "POL-ISP-001",
    name: "Information Security Policy",
    description: "Establishes the framework for managing information security across the organization, defining roles, responsibilities, and security principles.",
    category: "Information Security",
    status: "Published",
    version: "3.2",
    owner: "John Smith",
    approver: "CEO",
    effectiveDate: "2024-01-01",
    reviewDate: "2025-01-01",
    lastReviewedDate: "2024-11-15",
    documentUrl: "/policies/information-security-policy-v3.2.pdf",
    relatedFrameworks: ["ISO 27001", "SOC 2 Type II", "NIST CSF"],
    acknowledgmentRequired: true,
    acknowledgmentRate: 94,
    createdAt: "2023-01-15",
    updatedAt: "2024-11-15",
  },
  {
    id: "pol-2",
    policyId: "POL-DPP-001",
    name: "Data Protection Policy",
    description: "Defines how personal and sensitive data must be handled, stored, processed, and protected in compliance with GDPR and other regulations.",
    category: "Data Protection",
    status: "Published",
    version: "2.1",
    owner: "DPO",
    approver: "Board of Directors",
    effectiveDate: "2024-03-01",
    reviewDate: "2025-03-01",
    lastReviewedDate: "2024-10-20",
    documentUrl: "/policies/data-protection-policy-v2.1.pdf",
    relatedFrameworks: ["GDPR", "ISO 27001"],
    acknowledgmentRequired: true,
    acknowledgmentRate: 98,
    createdAt: "2023-03-01",
    updatedAt: "2024-10-20",
  },
  {
    id: "pol-3",
    policyId: "POL-AUP-001",
    name: "Acceptable Use Policy",
    description: "Outlines the acceptable use of company IT resources, including computers, networks, email, and internet access.",
    category: "Acceptable Use",
    status: "Published",
    version: "4.0",
    owner: "IT Director",
    approver: "CISO",
    effectiveDate: "2024-06-01",
    reviewDate: "2025-06-01",
    lastReviewedDate: "2024-05-15",
    documentUrl: "/policies/acceptable-use-policy-v4.0.pdf",
    relatedFrameworks: ["ISO 27001", "SOC 2 Type II"],
    acknowledgmentRequired: true,
    acknowledgmentRate: 91,
    createdAt: "2022-06-01",
    updatedAt: "2024-05-15",
  },
  {
    id: "pol-4",
    policyId: "POL-ACL-001",
    name: "Access Control Policy",
    description: "Defines requirements for granting, reviewing, and revoking access to information systems and data based on the principle of least privilege.",
    category: "Access Control",
    status: "Published",
    version: "2.3",
    owner: "IT Director",
    approver: "CISO",
    effectiveDate: "2024-02-01",
    reviewDate: "2025-02-01",
    lastReviewedDate: "2024-08-10",
    documentUrl: "/policies/access-control-policy-v2.3.pdf",
    relatedFrameworks: ["ISO 27001", "SOC 2 Type II", "PCI DSS"],
    acknowledgmentRequired: false,
    acknowledgmentRate: 0,
    createdAt: "2023-02-01",
    updatedAt: "2024-08-10",
  },
  {
    id: "pol-5",
    policyId: "POL-BCP-001",
    name: "Business Continuity Policy",
    description: "Establishes the framework for maintaining business operations during and after a disaster or disruptive event.",
    category: "Business Continuity",
    status: "Published",
    version: "1.5",
    owner: "Business Continuity Manager",
    approver: "COO",
    effectiveDate: "2024-04-01",
    reviewDate: "2025-04-01",
    lastReviewedDate: "2024-09-05",
    documentUrl: "/policies/business-continuity-policy-v1.5.pdf",
    relatedFrameworks: ["ISO 27001", "ISO 22301"],
    acknowledgmentRequired: false,
    acknowledgmentRate: 0,
    createdAt: "2023-04-01",
    updatedAt: "2024-09-05",
  },
  {
    id: "pol-6",
    policyId: "POL-IRP-001",
    name: "Incident Response Policy",
    description: "Defines the procedures for detecting, responding to, and recovering from security incidents.",
    category: "Incident Response",
    status: "Published",
    version: "2.0",
    owner: "Security Operations Manager",
    approver: "CISO",
    effectiveDate: "2024-01-15",
    reviewDate: "2025-01-15",
    lastReviewedDate: "2024-12-01",
    documentUrl: "/policies/incident-response-policy-v2.0.pdf",
    relatedFrameworks: ["ISO 27001", "NIST CSF", "SOC 2 Type II"],
    acknowledgmentRequired: true,
    acknowledgmentRate: 87,
    createdAt: "2023-01-15",
    updatedAt: "2024-12-01",
  },
  {
    id: "pol-7",
    policyId: "POL-RMP-001",
    name: "Risk Management Policy",
    description: "Establishes the approach for identifying, assessing, treating, and monitoring risks across the organization.",
    category: "Risk Management",
    status: "Under Review",
    version: "3.0",
    owner: "Chief Risk Officer",
    approver: "Board of Directors",
    effectiveDate: "2024-07-01",
    reviewDate: "2025-07-01",
    lastReviewedDate: null,
    documentUrl: "/policies/risk-management-policy-v3.0-draft.pdf",
    relatedFrameworks: ["ISO 27001", "ISO 31000", "NIST CSF"],
    acknowledgmentRequired: false,
    acknowledgmentRate: 0,
    createdAt: "2023-07-01",
    updatedAt: "2024-12-15",
  },
  {
    id: "pol-8",
    policyId: "POL-TPM-001",
    name: "Third Party Management Policy",
    description: "Defines requirements for assessing, onboarding, monitoring, and offboarding third-party vendors and service providers.",
    category: "Third Party",
    status: "Draft",
    version: "1.0",
    owner: "Vendor Management Lead",
    approver: "CPO",
    effectiveDate: "",
    reviewDate: "",
    lastReviewedDate: null,
    documentUrl: "/policies/third-party-management-policy-v1.0-draft.pdf",
    relatedFrameworks: ["ISO 27001", "SOC 2 Type II"],
    acknowledgmentRequired: false,
    acknowledgmentRate: 0,
    createdAt: "2024-10-01",
    updatedAt: "2024-12-10",
  },
  {
    id: "pol-9",
    policyId: "POL-PWD-001",
    name: "Password Policy",
    description: "Defines requirements for creating, managing, and protecting passwords and authentication credentials.",
    category: "Access Control",
    status: "Published",
    version: "2.5",
    owner: "IT Director",
    approver: "CISO",
    effectiveDate: "2024-05-01",
    reviewDate: "2025-05-01",
    lastReviewedDate: "2024-04-20",
    documentUrl: "/policies/password-policy-v2.5.pdf",
    relatedFrameworks: ["ISO 27001", "PCI DSS", "NIST CSF"],
    acknowledgmentRequired: true,
    acknowledgmentRate: 96,
    createdAt: "2022-05-01",
    updatedAt: "2024-04-20",
  },
  {
    id: "pol-10",
    policyId: "POL-RET-001",
    name: "Data Retention Policy",
    description: "Defines retention periods and disposal requirements for various types of data and records.",
    category: "Data Protection",
    status: "Published",
    version: "1.8",
    owner: "DPO",
    approver: "Legal Counsel",
    effectiveDate: "2024-02-15",
    reviewDate: "2025-02-15",
    lastReviewedDate: "2024-07-30",
    documentUrl: "/policies/data-retention-policy-v1.8.pdf",
    relatedFrameworks: ["GDPR", "ISO 27001"],
    acknowledgmentRequired: false,
    acknowledgmentRate: 0,
    createdAt: "2023-02-15",
    updatedAt: "2024-07-30",
  },
];

// Dummy Committees
export const committees: Committee[] = [
  {
    id: "com-1",
    name: "Information Security Steering Committee",
    description: "Oversees the organization's information security program and ensures alignment with business objectives.",
    purpose: "Provide strategic direction for information security initiatives, approve security policies, and allocate resources for security projects.",
    chairperson: "CISO - John Smith",
    secretary: "Security Analyst - Emily Brown",
    members: [
      { name: "John Smith", role: "Chairperson", department: "Information Security" },
      { name: "Sarah Johnson", role: "Member", department: "IT Operations" },
      { name: "Michael Chen", role: "Member", department: "Legal" },
      { name: "Lisa Williams", role: "Member", department: "HR" },
      { name: "David Miller", role: "Member", department: "Finance" },
      { name: "Jennifer Davis", role: "Member", department: "Business Operations" },
    ],
    meetingFrequency: "Monthly",
    nextMeeting: "2025-01-15",
    status: "Active",
    createdAt: "2022-01-01",
  },
  {
    id: "com-2",
    name: "Risk Management Committee",
    description: "Responsible for overseeing enterprise risk management activities and ensuring risks are properly identified and mitigated.",
    purpose: "Review and approve risk assessments, monitor risk treatment progress, and report risk status to the board.",
    chairperson: "CRO - Patricia Moore",
    secretary: "Risk Analyst - James Wilson",
    members: [
      { name: "Patricia Moore", role: "Chairperson", department: "Risk Management" },
      { name: "John Smith", role: "Member", department: "Information Security" },
      { name: "Robert Taylor", role: "Member", department: "Internal Audit" },
      { name: "Amanda White", role: "Member", department: "Compliance" },
      { name: "Thomas Brown", role: "Member", department: "Operations" },
    ],
    meetingFrequency: "Quarterly",
    nextMeeting: "2025-01-20",
    status: "Active",
    createdAt: "2022-03-01",
  },
  {
    id: "com-3",
    name: "Data Governance Council",
    description: "Oversees data management practices and ensures data quality, privacy, and compliance across the organization.",
    purpose: "Establish data governance policies, resolve data ownership issues, and ensure compliance with data protection regulations.",
    chairperson: "DPO - Maria Garcia",
    secretary: "Data Governance Analyst - Kevin Lee",
    members: [
      { name: "Maria Garcia", role: "Chairperson", department: "Data Protection" },
      { name: "Sarah Johnson", role: "Member", department: "IT" },
      { name: "Michael Chen", role: "Member", department: "Legal" },
      { name: "Rachel Green", role: "Member", department: "Marketing" },
      { name: "Daniel Kim", role: "Member", department: "Analytics" },
    ],
    meetingFrequency: "Monthly",
    nextMeeting: "2025-01-10",
    status: "Active",
    createdAt: "2023-01-15",
  },
  {
    id: "com-4",
    name: "Audit Committee",
    description: "Independent committee that oversees internal and external audit activities and financial reporting.",
    purpose: "Review audit findings, ensure adequate internal controls, and oversee the relationship with external auditors.",
    chairperson: "Board Member - Richard Anderson",
    secretary: "Internal Audit Manager - Sandra Martinez",
    members: [
      { name: "Richard Anderson", role: "Chairperson", department: "Board of Directors" },
      { name: "Elizabeth Clark", role: "Member", department: "Board of Directors" },
      { name: "George Thompson", role: "Member", department: "Board of Directors" },
      { name: "Sandra Martinez", role: "Secretary", department: "Internal Audit" },
    ],
    meetingFrequency: "Quarterly",
    nextMeeting: "2025-02-05",
    status: "Active",
    createdAt: "2021-06-01",
  },
  {
    id: "com-5",
    name: "Change Advisory Board",
    description: "Reviews and approves changes to IT systems and infrastructure to minimize risk and service disruption.",
    purpose: "Assess proposed changes, approve implementation plans, and coordinate change schedules.",
    chairperson: "IT Director - Sarah Johnson",
    secretary: "Change Manager - Alex Turner",
    members: [
      { name: "Sarah Johnson", role: "Chairperson", department: "IT Operations" },
      { name: "John Smith", role: "Member", department: "Information Security" },
      { name: "Chris Martinez", role: "Member", department: "Development" },
      { name: "Amy Wilson", role: "Member", department: "QA" },
      { name: "Mark Stevens", role: "Member", department: "Infrastructure" },
    ],
    meetingFrequency: "Weekly",
    nextMeeting: "2024-12-27",
    status: "Active",
    createdAt: "2022-02-01",
  },
];

// Dummy Meetings
export const meetings: Meeting[] = [
  {
    id: "mtg-1",
    committeeId: "com-1",
    committeeName: "Information Security Steering Committee",
    title: "Monthly Security Review - December 2024",
    date: "2024-12-15",
    time: "14:00",
    duration: "2 hours",
    location: "Board Room A / Microsoft Teams",
    status: "Completed",
    agenda: [
      "Review of security incidents from November",
      "Q4 security metrics review",
      "2025 security budget discussion",
      "Policy update approvals",
      "New project proposals",
    ],
    attendees: ["John Smith", "Sarah Johnson", "Michael Chen", "Lisa Williams", "David Miller"],
    minutesUrl: "/meetings/issc-december-2024-minutes.pdf",
    decisions: [
      "Approved Information Security Policy v3.2",
      "Allocated budget for new SIEM solution",
      "Approved security awareness training program for Q1 2025",
    ],
    actionItems: [
      { id: "ai-1", description: "Finalize SIEM vendor selection", assignee: "John Smith", dueDate: "2025-01-15", status: "In Progress" },
      { id: "ai-2", description: "Update incident response procedures", assignee: "Emily Brown", dueDate: "2025-01-10", status: "Open" },
      { id: "ai-3", description: "Schedule security training sessions", assignee: "Lisa Williams", dueDate: "2025-01-05", status: "Completed" },
    ],
  },
  {
    id: "mtg-2",
    committeeId: "com-1",
    committeeName: "Information Security Steering Committee",
    title: "Monthly Security Review - January 2025",
    date: "2025-01-15",
    time: "14:00",
    duration: "2 hours",
    location: "Board Room A / Microsoft Teams",
    status: "Scheduled",
    agenda: [
      "Review of security incidents from December",
      "2024 annual security report",
      "2025 security roadmap review",
      "Vendor security assessment updates",
    ],
    attendees: ["John Smith", "Sarah Johnson", "Michael Chen", "Lisa Williams", "David Miller", "Jennifer Davis"],
    minutesUrl: null,
    decisions: [],
    actionItems: [],
  },
  {
    id: "mtg-3",
    committeeId: "com-2",
    committeeName: "Risk Management Committee",
    title: "Q4 2024 Risk Review",
    date: "2024-12-10",
    time: "10:00",
    duration: "3 hours",
    location: "Executive Conference Room",
    status: "Completed",
    agenda: [
      "Q4 risk register review",
      "Risk treatment progress update",
      "Emerging risks discussion",
      "Risk appetite review",
      "2025 risk assessment planning",
    ],
    attendees: ["Patricia Moore", "John Smith", "Robert Taylor", "Amanda White", "Thomas Brown"],
    minutesUrl: "/meetings/rmc-q4-2024-minutes.pdf",
    decisions: [
      "Updated risk appetite statement",
      "Approved new risk treatment plans for 3 high-priority risks",
      "Scheduled comprehensive risk assessment for Q1 2025",
    ],
    actionItems: [
      { id: "ai-4", description: "Complete risk treatment for R-2024-015", assignee: "John Smith", dueDate: "2025-01-31", status: "In Progress" },
      { id: "ai-5", description: "Develop emerging risk monitoring process", assignee: "Patricia Moore", dueDate: "2025-02-15", status: "Open" },
    ],
  },
  {
    id: "mtg-4",
    committeeId: "com-3",
    committeeName: "Data Governance Council",
    title: "Monthly Data Governance Review - January 2025",
    date: "2025-01-10",
    time: "11:00",
    duration: "1.5 hours",
    location: "Virtual - Zoom",
    status: "Scheduled",
    agenda: [
      "Data quality metrics review",
      "GDPR compliance update",
      "Data classification project status",
      "New data processing activities review",
    ],
    attendees: ["Maria Garcia", "Sarah Johnson", "Michael Chen", "Rachel Green", "Daniel Kim", "Kevin Lee"],
    minutesUrl: null,
    decisions: [],
    actionItems: [],
  },
  {
    id: "mtg-5",
    committeeId: "com-5",
    committeeName: "Change Advisory Board",
    title: "Weekly CAB Meeting",
    date: "2024-12-27",
    time: "09:00",
    duration: "1 hour",
    location: "IT Conference Room",
    status: "Scheduled",
    agenda: [
      "Review pending change requests",
      "Post-implementation review of last week's changes",
      "Emergency change approvals",
      "Holiday freeze period planning",
    ],
    attendees: ["Sarah Johnson", "John Smith", "Chris Martinez", "Amy Wilson", "Mark Stevens", "Alex Turner"],
    minutesUrl: null,
    decisions: [],
    actionItems: [],
  },
];

// Dummy Governance Roles
export const governanceRoles: GovernanceRole[] = [
  {
    id: "role-1",
    title: "Chief Information Security Officer (CISO)",
    holder: "John Smith",
    department: "Information Security",
    responsibilities: [
      "Develop and implement information security strategy",
      "Oversee security operations and incident response",
      "Report security status to executive leadership and board",
      "Manage security budget and resources",
      "Chair the Information Security Steering Committee",
    ],
    reportingTo: "Chief Technology Officer",
    appointedDate: "2022-03-15",
    status: "Active",
  },
  {
    id: "role-2",
    title: "Data Protection Officer (DPO)",
    holder: "Maria Garcia",
    department: "Legal & Compliance",
    responsibilities: [
      "Ensure GDPR and data protection compliance",
      "Handle data subject requests and complaints",
      "Conduct data protection impact assessments",
      "Advise on data processing activities",
      "Liaise with supervisory authorities",
    ],
    reportingTo: "General Counsel",
    appointedDate: "2023-01-10",
    status: "Active",
  },
  {
    id: "role-3",
    title: "Chief Risk Officer (CRO)",
    holder: "Patricia Moore",
    department: "Risk Management",
    responsibilities: [
      "Develop enterprise risk management framework",
      "Oversee risk identification and assessment activities",
      "Report risk status to board and executives",
      "Chair the Risk Management Committee",
      "Ensure risk appetite alignment with strategy",
    ],
    reportingTo: "Chief Executive Officer",
    appointedDate: "2021-08-01",
    status: "Active",
  },
  {
    id: "role-4",
    title: "Compliance Officer",
    holder: "Amanda White",
    department: "Compliance",
    responsibilities: [
      "Monitor regulatory compliance requirements",
      "Conduct compliance assessments and audits",
      "Develop compliance training programs",
      "Report compliance status to management",
      "Manage relationships with regulators",
    ],
    reportingTo: "General Counsel",
    appointedDate: "2022-06-20",
    status: "Active",
  },
  {
    id: "role-5",
    title: "IT Director",
    holder: "Sarah Johnson",
    department: "IT Operations",
    responsibilities: [
      "Manage IT infrastructure and operations",
      "Oversee IT service delivery",
      "Chair the Change Advisory Board",
      "Manage IT budget and vendor relationships",
      "Ensure IT alignment with business needs",
    ],
    reportingTo: "Chief Technology Officer",
    appointedDate: "2020-11-01",
    status: "Active",
  },
  {
    id: "role-6",
    title: "Internal Audit Manager",
    holder: "Sandra Martinez",
    department: "Internal Audit",
    responsibilities: [
      "Plan and execute internal audits",
      "Report audit findings to management and audit committee",
      "Follow up on audit recommendations",
      "Coordinate with external auditors",
      "Assess internal control effectiveness",
    ],
    reportingTo: "Audit Committee",
    appointedDate: "2021-04-15",
    status: "Active",
  },
  {
    id: "role-7",
    title: "Business Continuity Manager",
    holder: "Vacant",
    department: "Operations",
    responsibilities: [
      "Develop and maintain business continuity plans",
      "Conduct BCP testing and exercises",
      "Coordinate disaster recovery activities",
      "Ensure alignment with ISO 22301",
      "Report BCP status to management",
    ],
    reportingTo: "Chief Operating Officer",
    appointedDate: "",
    status: "Vacant",
  },
];

// Policy categories
export const policyCategories: PolicyCategory[] = [
  "Information Security",
  "Data Protection",
  "Acceptable Use",
  "Access Control",
  "Business Continuity",
  "Incident Response",
  "Risk Management",
  "Compliance",
  "HR & Employment",
  "Third Party",
];

// Helper functions for governance
export function getPolicyById(id: string): Policy | undefined {
  return policies.find((p) => p.id === id);
}

export function getCommitteeById(id: string): Committee | undefined {
  return committees.find((c) => c.id === id);
}

export function getMeetingsByCommitteeId(committeeId: string): Meeting[] {
  return meetings.filter((m) => m.committeeId === committeeId);
}

export function getPolicyStats() {
  return {
    total: policies.length,
    published: policies.filter((p) => p.status === "Published").length,
    draft: policies.filter((p) => p.status === "Draft").length,
    underReview: policies.filter((p) => p.status === "Under Review").length,
    retired: policies.filter((p) => p.status === "Retired").length,
    avgAcknowledgmentRate: Math.round(
      policies.filter((p) => p.acknowledgmentRequired).reduce((acc, p) => acc + p.acknowledgmentRate, 0) /
        policies.filter((p) => p.acknowledgmentRequired).length
    ),
    requiresReview: policies.filter((p) => {
      const reviewDate = new Date(p.reviewDate);
      const now = new Date();
      const thirtyDaysFromNow = new Date();
      thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
      return reviewDate <= thirtyDaysFromNow && p.status === "Published";
    }).length,
  };
}

export function getCommitteeStats() {
  return {
    total: committees.length,
    active: committees.filter((c) => c.status === "Active").length,
    totalMembers: committees.reduce((acc, c) => acc + c.members.length, 0),
    upcomingMeetings: meetings.filter((m) => m.status === "Scheduled").length,
  };
}

export function getGovernanceRoleStats() {
  return {
    total: governanceRoles.length,
    active: governanceRoles.filter((r) => r.status === "Active").length,
    vacant: governanceRoles.filter((r) => r.status === "Vacant").length,
  };
}

// ==========================================
// EXCEPTIONS DATA
// ==========================================

export interface Exception {
  id: string;
  exceptionId: string;
  title: string;
  description: string;
  type: ExceptionType;
  status: ExceptionStatus;
  riskLevel: "Low" | "Medium" | "High" | "Critical";
  controlId: string | null;
  controlName: string | null;
  policyId: string | null;
  policyName: string | null;
  frameworkId: string | null;
  frameworkName: string | null;
  requestedBy: string;
  requestedDate: string;
  approver: string;
  approvalDate: string | null;
  startDate: string;
  endDate: string;
  justification: string;
  compensatingControls: string[];
  conditions: string[];
  reviewFrequency: "Monthly" | "Quarterly" | "Semi-Annual" | "Annual";
  lastReviewDate: string | null;
  nextReviewDate: string | null;
  attachments: number;
  comments: ExceptionComment[];
  history: ExceptionHistory[];
  createdAt: string;
  updatedAt: string;
}

export type ExceptionType = "Policy" | "Control" | "Compliance" | "Technical" | "Regulatory";

export type ExceptionStatus =
  | "Draft"
  | "Pending Approval"
  | "Approved"
  | "Rejected"
  | "Expired"
  | "Revoked"
  | "Under Review";

export interface ExceptionComment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

export interface ExceptionHistory {
  id: string;
  action: string;
  performedBy: string;
  date: string;
  details: string;
}

// Dummy Exceptions
export const exceptions: Exception[] = [
  {
    id: "exc-1",
    exceptionId: "EXC-2024-001",
    title: "Legacy System Password Policy Exception",
    description: "Request to exempt the legacy ERP system from the 90-day password rotation requirement due to technical limitations.",
    type: "Policy",
    status: "Approved",
    riskLevel: "Medium",
    controlId: "ctrl-9",
    controlName: "Password Policy",
    policyId: "pol-9",
    policyName: "Password Policy",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    requestedBy: "IT Director - Sarah Johnson",
    requestedDate: "2024-10-15",
    approver: "CISO - John Smith",
    approvalDate: "2024-10-20",
    startDate: "2024-10-20",
    endDate: "2025-04-20",
    justification: "The legacy ERP system does not support automated password rotation. A system upgrade is planned for Q2 2025 which will resolve this limitation.",
    compensatingControls: [
      "Enhanced monitoring of failed login attempts",
      "Quarterly manual password reviews",
      "Additional MFA layer for system access",
      "Restricted access to critical functions",
    ],
    conditions: [
      "Exception must be reviewed monthly",
      "Any security incidents must be reported immediately",
      "System upgrade must be completed by end of Q2 2025",
    ],
    reviewFrequency: "Monthly",
    lastReviewDate: "2024-12-01",
    nextReviewDate: "2025-01-01",
    attachments: 3,
    comments: [
      { id: "c1", author: "John Smith", content: "Approved with compensating controls. Please ensure monthly reviews are conducted.", createdAt: "2024-10-20" },
      { id: "c2", author: "Sarah Johnson", content: "December review completed. No security incidents reported.", createdAt: "2024-12-01" },
    ],
    history: [
      { id: "h1", action: "Created", performedBy: "Sarah Johnson", date: "2024-10-15", details: "Exception request submitted" },
      { id: "h2", action: "Approved", performedBy: "John Smith", date: "2024-10-20", details: "Exception approved with conditions" },
      { id: "h3", action: "Reviewed", performedBy: "Sarah Johnson", date: "2024-11-01", details: "Monthly review completed" },
      { id: "h4", action: "Reviewed", performedBy: "Sarah Johnson", date: "2024-12-01", details: "Monthly review completed" },
    ],
    createdAt: "2024-10-15",
    updatedAt: "2024-12-01",
  },
  {
    id: "exc-2",
    exceptionId: "EXC-2024-002",
    title: "Third-Party Vendor Data Retention Exception",
    description: "Exception request for extended data retention period for marketing analytics vendor beyond the standard 12-month policy.",
    type: "Compliance",
    status: "Pending Approval",
    riskLevel: "High",
    controlId: null,
    controlName: null,
    policyId: "pol-10",
    policyName: "Data Retention Policy",
    frameworkId: "fw-3",
    frameworkName: "GDPR",
    requestedBy: "Marketing Director - Rachel Green",
    requestedDate: "2024-12-10",
    approver: "DPO - Maria Garcia",
    approvalDate: null,
    startDate: "2025-01-01",
    endDate: "2025-12-31",
    justification: "Marketing analytics require 24-month data retention for year-over-year comparison and trend analysis. This is critical for business planning and campaign optimization.",
    compensatingControls: [
      "Data anonymization after 12 months",
      "Enhanced access controls for aged data",
      "Quarterly data minimization reviews",
    ],
    conditions: [
      "Only aggregated and anonymized data after 12 months",
      "No personal identifiers retained beyond 12 months",
      "Legal review required before implementation",
    ],
    reviewFrequency: "Quarterly",
    lastReviewDate: null,
    nextReviewDate: null,
    attachments: 2,
    comments: [
      { id: "c3", author: "Maria Garcia", content: "Need additional information on anonymization process. Please provide technical details.", createdAt: "2024-12-12" },
      { id: "c4", author: "Rachel Green", content: "Technical documentation attached. Our vendor confirms full anonymization capability.", createdAt: "2024-12-15" },
    ],
    history: [
      { id: "h5", action: "Created", performedBy: "Rachel Green", date: "2024-12-10", details: "Exception request submitted" },
      { id: "h6", action: "Information Requested", performedBy: "Maria Garcia", date: "2024-12-12", details: "Additional documentation required" },
      { id: "h7", action: "Updated", performedBy: "Rachel Green", date: "2024-12-15", details: "Technical documentation provided" },
    ],
    createdAt: "2024-12-10",
    updatedAt: "2024-12-15",
  },
  {
    id: "exc-3",
    exceptionId: "EXC-2024-003",
    title: "SOC 2 Control Gap - Vulnerability Scanning Frequency",
    description: "Temporary exception from weekly vulnerability scanning requirement for non-production environments.",
    type: "Control",
    status: "Approved",
    riskLevel: "Low",
    controlId: "ctrl-11",
    controlName: "Vulnerability Management",
    policyId: null,
    policyName: null,
    frameworkId: "fw-2",
    frameworkName: "SOC 2 Type II",
    requestedBy: "Security Operations Manager - Emily Brown",
    requestedDate: "2024-11-01",
    approver: "CISO - John Smith",
    approvalDate: "2024-11-05",
    startDate: "2024-11-05",
    endDate: "2025-02-05",
    justification: "New vulnerability scanning tool deployment in progress. Monthly scanning will be maintained for non-production during transition period.",
    compensatingControls: [
      "Monthly vulnerability scans for non-production",
      "Weekly scans maintained for production",
      "Manual security review for any non-production to production promotions",
    ],
    conditions: [
      "New scanning tool must be operational by February 2025",
      "Any critical vulnerabilities must be addressed within 48 hours regardless of environment",
    ],
    reviewFrequency: "Monthly",
    lastReviewDate: "2024-12-05",
    nextReviewDate: "2025-01-05",
    attachments: 1,
    comments: [
      { id: "c5", author: "John Smith", content: "Approved. Low risk given non-production scope.", createdAt: "2024-11-05" },
    ],
    history: [
      { id: "h8", action: "Created", performedBy: "Emily Brown", date: "2024-11-01", details: "Exception request submitted" },
      { id: "h9", action: "Approved", performedBy: "John Smith", date: "2024-11-05", details: "Exception approved" },
      { id: "h10", action: "Reviewed", performedBy: "Emily Brown", date: "2024-12-05", details: "Monthly review - tool deployment on track" },
    ],
    createdAt: "2024-11-01",
    updatedAt: "2024-12-05",
  },
  {
    id: "exc-4",
    exceptionId: "EXC-2024-004",
    title: "Encryption at Rest Exception - Archive Storage",
    description: "Exception from encryption at rest requirement for cold archive storage containing legacy historical records.",
    type: "Technical",
    status: "Rejected",
    riskLevel: "Critical",
    controlId: "ctrl-4",
    controlName: "Data Encryption",
    policyId: "pol-1",
    policyName: "Information Security Policy",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    requestedBy: "Infrastructure Manager - Mark Stevens",
    requestedDate: "2024-09-20",
    approver: "CISO - John Smith",
    approvalDate: "2024-09-25",
    startDate: "",
    endDate: "",
    justification: "Cold archive storage system does not support native encryption. Data is 10+ years old and rarely accessed.",
    compensatingControls: [
      "Physical access controls to archive room",
      "Network isolation of archive systems",
    ],
    conditions: [],
    reviewFrequency: "Quarterly",
    lastReviewDate: null,
    nextReviewDate: null,
    attachments: 1,
    comments: [
      { id: "c6", author: "John Smith", content: "Rejected. Encryption is a mandatory requirement. Please implement software-based encryption or migrate to compliant storage.", createdAt: "2024-09-25" },
      { id: "c7", author: "Mark Stevens", content: "Understood. Will initiate migration project to encrypted storage.", createdAt: "2024-09-26" },
    ],
    history: [
      { id: "h11", action: "Created", performedBy: "Mark Stevens", date: "2024-09-20", details: "Exception request submitted" },
      { id: "h12", action: "Rejected", performedBy: "John Smith", date: "2024-09-25", details: "Exception rejected - encryption is mandatory" },
    ],
    createdAt: "2024-09-20",
    updatedAt: "2024-09-26",
  },
  {
    id: "exc-5",
    exceptionId: "EXC-2024-005",
    title: "PCI DSS Scope Exception - Development Environment",
    description: "Request to exclude development environment from full PCI DSS scope requirements.",
    type: "Regulatory",
    status: "Approved",
    riskLevel: "Medium",
    controlId: null,
    controlName: null,
    policyId: null,
    policyName: null,
    frameworkId: "fw-5",
    frameworkName: "PCI DSS",
    requestedBy: "Compliance Officer - Amanda White",
    requestedDate: "2024-08-01",
    approver: "QSA - External Auditor",
    approvalDate: "2024-08-15",
    startDate: "2024-08-15",
    endDate: "2025-08-15",
    justification: "Development environment uses only synthetic/test data with no real cardholder data. Environment is network-segmented from production.",
    compensatingControls: [
      "Complete network segmentation from production",
      "No real cardholder data permitted in development",
      "Data masking policies enforced",
      "Annual penetration testing includes segmentation validation",
    ],
    conditions: [
      "Annual validation of network segmentation",
      "Quarterly review of data handling practices",
      "Immediate re-scoping if real data is introduced",
    ],
    reviewFrequency: "Quarterly",
    lastReviewDate: "2024-11-15",
    nextReviewDate: "2025-02-15",
    attachments: 4,
    comments: [
      { id: "c8", author: "External Auditor", content: "Scope exclusion approved based on network segmentation evidence and data handling controls.", createdAt: "2024-08-15" },
    ],
    history: [
      { id: "h13", action: "Created", performedBy: "Amanda White", date: "2024-08-01", details: "Exception request submitted" },
      { id: "h14", action: "Approved", performedBy: "External Auditor", date: "2024-08-15", details: "Exception approved by QSA" },
      { id: "h15", action: "Reviewed", performedBy: "Amanda White", date: "2024-11-15", details: "Quarterly review completed" },
    ],
    createdAt: "2024-08-01",
    updatedAt: "2024-11-15",
  },
  {
    id: "exc-6",
    exceptionId: "EXC-2024-006",
    title: "Access Review Frequency Exception - Contractor Accounts",
    description: "Exception to perform quarterly instead of monthly access reviews for long-term contractor accounts.",
    type: "Control",
    status: "Under Review",
    riskLevel: "Medium",
    controlId: "ctrl-4",
    controlName: "Access Control",
    policyId: "pol-4",
    policyName: "Access Control Policy",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    requestedBy: "IT Director - Sarah Johnson",
    requestedDate: "2024-12-18",
    approver: "CISO - John Smith",
    approvalDate: null,
    startDate: "2025-01-01",
    endDate: "2025-06-30",
    justification: "Long-term contractors (12+ month contracts) have stable access requirements. Monthly reviews are resource-intensive without proportional risk reduction.",
    compensatingControls: [
      "Automated alerts for any access changes",
      "Immediate review triggered by role changes",
      "Manager attestation for contractor status monthly",
    ],
    conditions: [
      "Only applicable to contractors with 12+ month contracts",
      "New access requests still require immediate review",
      "Any security concerns trigger immediate full review",
    ],
    reviewFrequency: "Quarterly",
    lastReviewDate: null,
    nextReviewDate: null,
    attachments: 2,
    comments: [
      { id: "c9", author: "John Smith", content: "Under review. Please provide data on contractor access patterns and historical review findings.", createdAt: "2024-12-19" },
    ],
    history: [
      { id: "h16", action: "Created", performedBy: "Sarah Johnson", date: "2024-12-18", details: "Exception request submitted" },
      { id: "h17", action: "Under Review", performedBy: "John Smith", date: "2024-12-19", details: "Additional information requested" },
    ],
    createdAt: "2024-12-18",
    updatedAt: "2024-12-19",
  },
  {
    id: "exc-7",
    exceptionId: "EXC-2024-007",
    title: "Security Awareness Training Deferral",
    description: "Request to defer annual security awareness training completion deadline for field operations team.",
    type: "Policy",
    status: "Expired",
    riskLevel: "Low",
    controlId: "ctrl-8",
    controlName: "Security Awareness Training",
    policyId: "pol-1",
    policyName: "Information Security Policy",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    requestedBy: "Operations Manager - Thomas Brown",
    requestedDate: "2024-06-01",
    approver: "CISO - John Smith",
    approvalDate: "2024-06-05",
    startDate: "2024-06-05",
    endDate: "2024-09-30",
    justification: "Field operations team is deployed during peak season and cannot complete training during standard window. Request 90-day extension.",
    compensatingControls: [
      "Quick reference security guides distributed to field team",
      "Manager-led security briefings conducted weekly",
      "Enhanced phishing simulation awareness",
    ],
    conditions: [
      "Training must be completed by September 30, 2024",
      "Team managers responsible for tracking completion",
    ],
    reviewFrequency: "Monthly",
    lastReviewDate: "2024-09-15",
    nextReviewDate: null,
    attachments: 1,
    comments: [
      { id: "c10", author: "John Smith", content: "Approved with 90-day extension. Training completion mandatory by September 30.", createdAt: "2024-06-05" },
      { id: "c11", author: "Thomas Brown", content: "All team members completed training by September 28. Exception can be closed.", createdAt: "2024-09-28" },
    ],
    history: [
      { id: "h18", action: "Created", performedBy: "Thomas Brown", date: "2024-06-01", details: "Exception request submitted" },
      { id: "h19", action: "Approved", performedBy: "John Smith", date: "2024-06-05", details: "90-day extension approved" },
      { id: "h20", action: "Expired", performedBy: "System", date: "2024-09-30", details: "Exception expired - training completed" },
    ],
    createdAt: "2024-06-01",
    updatedAt: "2024-09-30",
  },
  {
    id: "exc-8",
    exceptionId: "EXC-2024-008",
    title: "Mobile Device Management Exception - Executive Devices",
    description: "Exception from full MDM enrollment for executive personal devices used for email access.",
    type: "Technical",
    status: "Draft",
    riskLevel: "High",
    controlId: null,
    controlName: null,
    policyId: "pol-3",
    policyName: "Acceptable Use Policy",
    frameworkId: "fw-2",
    frameworkName: "SOC 2 Type II",
    requestedBy: "Executive Assistant - Jennifer Davis",
    requestedDate: "2024-12-20",
    approver: "CISO - John Smith",
    approvalDate: null,
    startDate: "",
    endDate: "",
    justification: "Executive team members prefer personal devices for email access. Full MDM enrollment raises privacy concerns for personal devices.",
    compensatingControls: [
      "Email-only containerization solution",
      "Remote wipe capability for corporate data only",
      "Strong authentication requirements",
    ],
    conditions: [],
    reviewFrequency: "Quarterly",
    lastReviewDate: null,
    nextReviewDate: null,
    attachments: 0,
    comments: [],
    history: [
      { id: "h21", action: "Created", performedBy: "Jennifer Davis", date: "2024-12-20", details: "Exception request drafted" },
    ],
    createdAt: "2024-12-20",
    updatedAt: "2024-12-20",
  },
];

// Exception types list
export const exceptionTypes: ExceptionType[] = [
  "Policy",
  "Control",
  "Compliance",
  "Technical",
  "Regulatory",
];

// Exception statuses list
export const exceptionStatuses: ExceptionStatus[] = [
  "Draft",
  "Pending Approval",
  "Approved",
  "Rejected",
  "Expired",
  "Revoked",
  "Under Review",
];

// Helper functions for exceptions
export function getExceptionById(id: string): Exception | undefined {
  return exceptions.find((e) => e.id === id);
}

export function getExceptionStats() {
  const now = new Date();
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);

  return {
    total: exceptions.length,
    draft: exceptions.filter((e) => e.status === "Draft").length,
    pending: exceptions.filter((e) => e.status === "Pending Approval").length,
    approved: exceptions.filter((e) => e.status === "Approved").length,
    rejected: exceptions.filter((e) => e.status === "Rejected").length,
    expired: exceptions.filter((e) => e.status === "Expired").length,
    underReview: exceptions.filter((e) => e.status === "Under Review").length,
    expiringsSoon: exceptions.filter((e) => {
      if (e.status !== "Approved" || !e.endDate) return false;
      const endDate = new Date(e.endDate);
      return endDate >= now && endDate <= thirtyDaysFromNow;
    }).length,
    highRisk: exceptions.filter((e) =>
      (e.riskLevel === "High" || e.riskLevel === "Critical") &&
      e.status === "Approved"
    ).length,
  };
}

// ==========================================
// KPI DATA
// ==========================================

export interface KPI {
  id: string;
  kpiId: string;
  name: string;
  description: string;
  category: KPICategory;
  type: "Percentage" | "Count" | "Score" | "Ratio" | "Currency" | "Days";
  currentValue: number;
  targetValue: number;
  previousValue: number;
  unit: string;
  trend: "up" | "down" | "stable";
  trendIsPositive: boolean;
  status: "On Track" | "At Risk" | "Off Track" | "Not Measured";
  owner: string;
  frequency: "Daily" | "Weekly" | "Monthly" | "Quarterly" | "Annual";
  lastUpdated: string;
  nextUpdate: string;
  frameworkId: string | null;
  frameworkName: string | null;
  dataSource: string;
  formula: string | null;
  history: KPIDataPoint[];
  thresholds: KPIThreshold;
  createdAt: string;
}

export type KPICategory =
  | "Compliance"
  | "Risk"
  | "Security"
  | "Audit"
  | "Policy"
  | "Incident"
  | "Training"
  | "Vendor";

export interface KPIDataPoint {
  date: string;
  value: number;
}

export interface KPIThreshold {
  critical: number;
  warning: number;
  target: number;
}

// Dummy KPIs
export const kpis: KPI[] = [
  {
    id: "kpi-1",
    kpiId: "KPI-COMP-001",
    name: "Overall Compliance Rate",
    description: "Percentage of controls fully implemented across all active frameworks",
    category: "Compliance",
    type: "Percentage",
    currentValue: 78,
    targetValue: 90,
    previousValue: 72,
    unit: "%",
    trend: "up",
    trendIsPositive: true,
    status: "At Risk",
    owner: "Compliance Officer - Amanda White",
    frequency: "Monthly",
    lastUpdated: "2024-12-15",
    nextUpdate: "2025-01-15",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Control Assessment System",
    formula: "(Fully Implemented Controls / Total Controls) × 100",
    history: [
      { date: "2024-07-01", value: 65 },
      { date: "2024-08-01", value: 68 },
      { date: "2024-09-01", value: 70 },
      { date: "2024-10-01", value: 72 },
      { date: "2024-11-01", value: 75 },
      { date: "2024-12-01", value: 78 },
    ],
    thresholds: { critical: 60, warning: 75, target: 90 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-2",
    kpiId: "KPI-COMP-002",
    name: "ISO 27001 Compliance",
    description: "Compliance rate specific to ISO 27001 framework controls",
    category: "Compliance",
    type: "Percentage",
    currentValue: 82,
    targetValue: 95,
    previousValue: 78,
    unit: "%",
    trend: "up",
    trendIsPositive: true,
    status: "At Risk",
    owner: "CISO - John Smith",
    frequency: "Monthly",
    lastUpdated: "2024-12-15",
    nextUpdate: "2025-01-15",
    frameworkId: "fw-1",
    frameworkName: "ISO 27001",
    dataSource: "ISO 27001 Control Assessment",
    formula: "(Implemented ISO Controls / Total ISO Controls) × 100",
    history: [
      { date: "2024-07-01", value: 70 },
      { date: "2024-08-01", value: 73 },
      { date: "2024-09-01", value: 75 },
      { date: "2024-10-01", value: 78 },
      { date: "2024-11-01", value: 80 },
      { date: "2024-12-01", value: 82 },
    ],
    thresholds: { critical: 70, warning: 80, target: 95 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-3",
    kpiId: "KPI-RISK-001",
    name: "Open High-Risk Items",
    description: "Number of open risks rated as High or Critical",
    category: "Risk",
    type: "Count",
    currentValue: 12,
    targetValue: 5,
    previousValue: 15,
    unit: "risks",
    trend: "down",
    trendIsPositive: true,
    status: "Off Track",
    owner: "CRO - Patricia Moore",
    frequency: "Weekly",
    lastUpdated: "2024-12-20",
    nextUpdate: "2024-12-27",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Risk Register",
    formula: null,
    history: [
      { date: "2024-07-01", value: 22 },
      { date: "2024-08-01", value: 20 },
      { date: "2024-09-01", value: 18 },
      { date: "2024-10-01", value: 16 },
      { date: "2024-11-01", value: 15 },
      { date: "2024-12-01", value: 12 },
    ],
    thresholds: { critical: 20, warning: 10, target: 5 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-4",
    kpiId: "KPI-RISK-002",
    name: "Risk Treatment Completion Rate",
    description: "Percentage of risk treatments completed on schedule",
    category: "Risk",
    type: "Percentage",
    currentValue: 85,
    targetValue: 95,
    previousValue: 82,
    unit: "%",
    trend: "up",
    trendIsPositive: true,
    status: "At Risk",
    owner: "CRO - Patricia Moore",
    frequency: "Monthly",
    lastUpdated: "2024-12-15",
    nextUpdate: "2025-01-15",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Risk Treatment Tracker",
    formula: "(Completed Treatments / Planned Treatments) × 100",
    history: [
      { date: "2024-07-01", value: 75 },
      { date: "2024-08-01", value: 78 },
      { date: "2024-09-01", value: 80 },
      { date: "2024-10-01", value: 82 },
      { date: "2024-11-01", value: 82 },
      { date: "2024-12-01", value: 85 },
    ],
    thresholds: { critical: 70, warning: 85, target: 95 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-5",
    kpiId: "KPI-SEC-001",
    name: "Mean Time to Detect (MTTD)",
    description: "Average time to detect security incidents",
    category: "Security",
    type: "Days",
    currentValue: 2.5,
    targetValue: 1,
    previousValue: 3.2,
    unit: "days",
    trend: "down",
    trendIsPositive: true,
    status: "Off Track",
    owner: "Security Operations Manager - Emily Brown",
    frequency: "Monthly",
    lastUpdated: "2024-12-15",
    nextUpdate: "2025-01-15",
    frameworkId: null,
    frameworkName: null,
    dataSource: "SIEM / Incident Management",
    formula: "Sum of Detection Times / Number of Incidents",
    history: [
      { date: "2024-07-01", value: 5.0 },
      { date: "2024-08-01", value: 4.5 },
      { date: "2024-09-01", value: 4.0 },
      { date: "2024-10-01", value: 3.5 },
      { date: "2024-11-01", value: 3.2 },
      { date: "2024-12-01", value: 2.5 },
    ],
    thresholds: { critical: 7, warning: 3, target: 1 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-6",
    kpiId: "KPI-SEC-002",
    name: "Mean Time to Respond (MTTR)",
    description: "Average time to respond to and contain security incidents",
    category: "Security",
    type: "Days",
    currentValue: 1.2,
    targetValue: 0.5,
    previousValue: 1.5,
    unit: "days",
    trend: "down",
    trendIsPositive: true,
    status: "At Risk",
    owner: "Security Operations Manager - Emily Brown",
    frequency: "Monthly",
    lastUpdated: "2024-12-15",
    nextUpdate: "2025-01-15",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Incident Management System",
    formula: "Sum of Response Times / Number of Incidents",
    history: [
      { date: "2024-07-01", value: 2.5 },
      { date: "2024-08-01", value: 2.2 },
      { date: "2024-09-01", value: 2.0 },
      { date: "2024-10-01", value: 1.8 },
      { date: "2024-11-01", value: 1.5 },
      { date: "2024-12-01", value: 1.2 },
    ],
    thresholds: { critical: 3, warning: 1, target: 0.5 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-7",
    kpiId: "KPI-SEC-003",
    name: "Vulnerability Remediation Rate",
    description: "Percentage of critical/high vulnerabilities remediated within SLA",
    category: "Security",
    type: "Percentage",
    currentValue: 92,
    targetValue: 98,
    previousValue: 88,
    unit: "%",
    trend: "up",
    trendIsPositive: true,
    status: "On Track",
    owner: "IT Director - Sarah Johnson",
    frequency: "Weekly",
    lastUpdated: "2024-12-20",
    nextUpdate: "2024-12-27",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Vulnerability Scanner",
    formula: "(Remediated within SLA / Total Critical+High Vulns) × 100",
    history: [
      { date: "2024-07-01", value: 78 },
      { date: "2024-08-01", value: 82 },
      { date: "2024-09-01", value: 85 },
      { date: "2024-10-01", value: 87 },
      { date: "2024-11-01", value: 88 },
      { date: "2024-12-01", value: 92 },
    ],
    thresholds: { critical: 70, warning: 85, target: 98 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-8",
    kpiId: "KPI-AUD-001",
    name: "Audit Finding Closure Rate",
    description: "Percentage of audit findings closed within agreed timelines",
    category: "Audit",
    type: "Percentage",
    currentValue: 88,
    targetValue: 95,
    previousValue: 85,
    unit: "%",
    trend: "up",
    trendIsPositive: true,
    status: "At Risk",
    owner: "Internal Audit Manager - Sandra Martinez",
    frequency: "Monthly",
    lastUpdated: "2024-12-15",
    nextUpdate: "2025-01-15",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Audit Management System",
    formula: "(Closed Findings / Total Due Findings) × 100",
    history: [
      { date: "2024-07-01", value: 75 },
      { date: "2024-08-01", value: 78 },
      { date: "2024-09-01", value: 80 },
      { date: "2024-10-01", value: 82 },
      { date: "2024-11-01", value: 85 },
      { date: "2024-12-01", value: 88 },
    ],
    thresholds: { critical: 70, warning: 85, target: 95 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-9",
    kpiId: "KPI-AUD-002",
    name: "Overdue Audit Findings",
    description: "Number of audit findings past their due date",
    category: "Audit",
    type: "Count",
    currentValue: 8,
    targetValue: 0,
    previousValue: 12,
    unit: "findings",
    trend: "down",
    trendIsPositive: true,
    status: "Off Track",
    owner: "Internal Audit Manager - Sandra Martinez",
    frequency: "Weekly",
    lastUpdated: "2024-12-20",
    nextUpdate: "2024-12-27",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Audit Management System",
    formula: null,
    history: [
      { date: "2024-07-01", value: 25 },
      { date: "2024-08-01", value: 22 },
      { date: "2024-09-01", value: 18 },
      { date: "2024-10-01", value: 15 },
      { date: "2024-11-01", value: 12 },
      { date: "2024-12-01", value: 8 },
    ],
    thresholds: { critical: 20, warning: 5, target: 0 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-10",
    kpiId: "KPI-POL-001",
    name: "Policy Acknowledgment Rate",
    description: "Percentage of employees who have acknowledged required policies",
    category: "Policy",
    type: "Percentage",
    currentValue: 94,
    targetValue: 100,
    previousValue: 91,
    unit: "%",
    trend: "up",
    trendIsPositive: true,
    status: "On Track",
    owner: "HR Manager - Lisa Williams",
    frequency: "Monthly",
    lastUpdated: "2024-12-15",
    nextUpdate: "2025-01-15",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Policy Management System",
    formula: "(Acknowledged Employees / Total Required) × 100",
    history: [
      { date: "2024-07-01", value: 82 },
      { date: "2024-08-01", value: 85 },
      { date: "2024-09-01", value: 87 },
      { date: "2024-10-01", value: 89 },
      { date: "2024-11-01", value: 91 },
      { date: "2024-12-01", value: 94 },
    ],
    thresholds: { critical: 80, warning: 90, target: 100 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-11",
    kpiId: "KPI-POL-002",
    name: "Policies Due for Review",
    description: "Number of policies due for review in the next 30 days",
    category: "Policy",
    type: "Count",
    currentValue: 3,
    targetValue: 0,
    previousValue: 5,
    unit: "policies",
    trend: "down",
    trendIsPositive: true,
    status: "At Risk",
    owner: "Compliance Officer - Amanda White",
    frequency: "Weekly",
    lastUpdated: "2024-12-20",
    nextUpdate: "2024-12-27",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Policy Management System",
    formula: null,
    history: [
      { date: "2024-07-01", value: 8 },
      { date: "2024-08-01", value: 7 },
      { date: "2024-09-01", value: 6 },
      { date: "2024-10-01", value: 5 },
      { date: "2024-11-01", value: 5 },
      { date: "2024-12-01", value: 3 },
    ],
    thresholds: { critical: 10, warning: 3, target: 0 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-12",
    kpiId: "KPI-INC-001",
    name: "Security Incidents This Month",
    description: "Total number of security incidents reported this month",
    category: "Incident",
    type: "Count",
    currentValue: 15,
    targetValue: 10,
    previousValue: 18,
    unit: "incidents",
    trend: "down",
    trendIsPositive: true,
    status: "Off Track",
    owner: "Security Operations Manager - Emily Brown",
    frequency: "Monthly",
    lastUpdated: "2024-12-20",
    nextUpdate: "2025-01-20",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Incident Management System",
    formula: null,
    history: [
      { date: "2024-07-01", value: 28 },
      { date: "2024-08-01", value: 25 },
      { date: "2024-09-01", value: 22 },
      { date: "2024-10-01", value: 20 },
      { date: "2024-11-01", value: 18 },
      { date: "2024-12-01", value: 15 },
    ],
    thresholds: { critical: 30, warning: 15, target: 10 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-13",
    kpiId: "KPI-TRN-001",
    name: "Security Training Completion",
    description: "Percentage of employees who completed annual security awareness training",
    category: "Training",
    type: "Percentage",
    currentValue: 96,
    targetValue: 100,
    previousValue: 92,
    unit: "%",
    trend: "up",
    trendIsPositive: true,
    status: "On Track",
    owner: "Training Manager - Lisa Williams",
    frequency: "Monthly",
    lastUpdated: "2024-12-15",
    nextUpdate: "2025-01-15",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Learning Management System",
    formula: "(Completed Training / Total Employees) × 100",
    history: [
      { date: "2024-07-01", value: 75 },
      { date: "2024-08-01", value: 80 },
      { date: "2024-09-01", value: 85 },
      { date: "2024-10-01", value: 88 },
      { date: "2024-11-01", value: 92 },
      { date: "2024-12-01", value: 96 },
    ],
    thresholds: { critical: 70, warning: 90, target: 100 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-14",
    kpiId: "KPI-TRN-002",
    name: "Phishing Simulation Click Rate",
    description: "Percentage of employees who clicked on simulated phishing emails",
    category: "Training",
    type: "Percentage",
    currentValue: 8,
    targetValue: 5,
    previousValue: 12,
    unit: "%",
    trend: "down",
    trendIsPositive: true,
    status: "At Risk",
    owner: "Security Operations Manager - Emily Brown",
    frequency: "Monthly",
    lastUpdated: "2024-12-15",
    nextUpdate: "2025-01-15",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Phishing Simulation Platform",
    formula: "(Clicked / Total Sent) × 100",
    history: [
      { date: "2024-07-01", value: 22 },
      { date: "2024-08-01", value: 18 },
      { date: "2024-09-01", value: 15 },
      { date: "2024-10-01", value: 14 },
      { date: "2024-11-01", value: 12 },
      { date: "2024-12-01", value: 8 },
    ],
    thresholds: { critical: 25, warning: 10, target: 5 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-15",
    kpiId: "KPI-VND-001",
    name: "Third-Party Risk Assessments Completed",
    description: "Percentage of critical vendors with completed risk assessments",
    category: "Vendor",
    type: "Percentage",
    currentValue: 85,
    targetValue: 100,
    previousValue: 80,
    unit: "%",
    trend: "up",
    trendIsPositive: true,
    status: "At Risk",
    owner: "Vendor Management Lead",
    frequency: "Monthly",
    lastUpdated: "2024-12-15",
    nextUpdate: "2025-01-15",
    frameworkId: null,
    frameworkName: null,
    dataSource: "Vendor Management System",
    formula: "(Assessed Vendors / Total Critical Vendors) × 100",
    history: [
      { date: "2024-07-01", value: 60 },
      { date: "2024-08-01", value: 65 },
      { date: "2024-09-01", value: 70 },
      { date: "2024-10-01", value: 75 },
      { date: "2024-11-01", value: 80 },
      { date: "2024-12-01", value: 85 },
    ],
    thresholds: { critical: 50, warning: 80, target: 100 },
    createdAt: "2024-01-01",
  },
  {
    id: "kpi-16",
    kpiId: "KPI-COMP-003",
    name: "SOC 2 Compliance Rate",
    description: "Compliance rate specific to SOC 2 Type II controls",
    category: "Compliance",
    type: "Percentage",
    currentValue: 88,
    targetValue: 95,
    previousValue: 85,
    unit: "%",
    trend: "up",
    trendIsPositive: true,
    status: "On Track",
    owner: "Compliance Officer - Amanda White",
    frequency: "Monthly",
    lastUpdated: "2024-12-15",
    nextUpdate: "2025-01-15",
    frameworkId: "fw-2",
    frameworkName: "SOC 2 Type II",
    dataSource: "SOC 2 Control Assessment",
    formula: "(Implemented SOC2 Controls / Total SOC2 Controls) × 100",
    history: [
      { date: "2024-07-01", value: 75 },
      { date: "2024-08-01", value: 78 },
      { date: "2024-09-01", value: 80 },
      { date: "2024-10-01", value: 83 },
      { date: "2024-11-01", value: 85 },
      { date: "2024-12-01", value: 88 },
    ],
    thresholds: { critical: 70, warning: 85, target: 95 },
    createdAt: "2024-01-01",
  },
];

// KPI Categories list
export const kpiCategories: KPICategory[] = [
  "Compliance",
  "Risk",
  "Security",
  "Audit",
  "Policy",
  "Incident",
  "Training",
  "Vendor",
];

// Helper functions for KPIs
export function getKPIById(id: string): KPI | undefined {
  return kpis.find((k) => k.id === id);
}

export function getKPIsByCategory(category: KPICategory): KPI[] {
  return kpis.filter((k) => k.category === category);
}

export function getKPIStats() {
  return {
    total: kpis.length,
    onTrack: kpis.filter((k) => k.status === "On Track").length,
    atRisk: kpis.filter((k) => k.status === "At Risk").length,
    offTrack: kpis.filter((k) => k.status === "Off Track").length,
    notMeasured: kpis.filter((k) => k.status === "Not Measured").length,
    improving: kpis.filter((k) => k.trendIsPositive).length,
    declining: kpis.filter((k) => !k.trendIsPositive).length,
  };
}

// ==========================================
// MASTER DATA
// ==========================================

// Risk Categories
export interface RiskCategory {
  id: string;
  code: string;
  name: string;
  description: string;
  parentId: string | null;
  level: number;
  status: "Active" | "Inactive";
  riskCount: number;
  createdAt: string;
  updatedAt: string;
}

export const riskCategories: RiskCategory[] = [
  { id: "rc-1", code: "STR", name: "Strategic Risk", description: "Risks affecting long-term strategic goals and objectives", parentId: null, level: 1, status: "Active", riskCount: 12, createdAt: "2024-01-01", updatedAt: "2024-12-15" },
  { id: "rc-2", code: "OPR", name: "Operational Risk", description: "Risks arising from inadequate or failed processes, people, and systems", parentId: null, level: 1, status: "Active", riskCount: 28, createdAt: "2024-01-01", updatedAt: "2024-12-15" },
  { id: "rc-3", code: "FIN", name: "Financial Risk", description: "Risks related to financial loss, market fluctuations, and liquidity", parentId: null, level: 1, status: "Active", riskCount: 15, createdAt: "2024-01-01", updatedAt: "2024-12-10" },
  { id: "rc-4", code: "COM", name: "Compliance Risk", description: "Risks of legal or regulatory sanctions and material financial loss", parentId: null, level: 1, status: "Active", riskCount: 22, createdAt: "2024-01-01", updatedAt: "2024-12-18" },
  { id: "rc-5", code: "REP", name: "Reputational Risk", description: "Risks to the organization's reputation and brand value", parentId: null, level: 1, status: "Active", riskCount: 8, createdAt: "2024-01-01", updatedAt: "2024-11-20" },
  { id: "rc-6", code: "CYB", name: "Cyber Risk", description: "Risks related to information security and cyber threats", parentId: "rc-2", level: 2, status: "Active", riskCount: 35, createdAt: "2024-01-01", updatedAt: "2024-12-20" },
  { id: "rc-7", code: "TEC", name: "Technology Risk", description: "Risks associated with IT systems and infrastructure", parentId: "rc-2", level: 2, status: "Active", riskCount: 18, createdAt: "2024-01-01", updatedAt: "2024-12-12" },
  { id: "rc-8", code: "HRM", name: "Human Resources Risk", description: "Risks related to workforce, talent, and employee conduct", parentId: "rc-2", level: 2, status: "Active", riskCount: 14, createdAt: "2024-01-01", updatedAt: "2024-12-05" },
  { id: "rc-9", code: "VEN", name: "Vendor/Third Party Risk", description: "Risks arising from third-party relationships and dependencies", parentId: "rc-2", level: 2, status: "Active", riskCount: 20, createdAt: "2024-01-01", updatedAt: "2024-12-15" },
  { id: "rc-10", code: "PHY", name: "Physical Security Risk", description: "Risks to physical assets and premises", parentId: "rc-2", level: 2, status: "Active", riskCount: 10, createdAt: "2024-01-01", updatedAt: "2024-11-30" },
  { id: "rc-11", code: "LEG", name: "Legal Risk", description: "Risks of litigation and legal liability", parentId: "rc-4", level: 2, status: "Active", riskCount: 9, createdAt: "2024-01-01", updatedAt: "2024-12-08" },
  { id: "rc-12", code: "REG", name: "Regulatory Risk", description: "Risks from regulatory changes and enforcement actions", parentId: "rc-4", level: 2, status: "Active", riskCount: 16, createdAt: "2024-01-01", updatedAt: "2024-12-18" },
  { id: "rc-13", code: "PRI", name: "Privacy Risk", description: "Risks related to personal data protection and privacy regulations", parentId: "rc-4", level: 2, status: "Active", riskCount: 11, createdAt: "2024-01-01", updatedAt: "2024-12-15" },
  { id: "rc-14", code: "ENV", name: "Environmental Risk", description: "Risks related to environmental impact and sustainability", parentId: null, level: 1, status: "Active", riskCount: 6, createdAt: "2024-03-01", updatedAt: "2024-10-20" },
  { id: "rc-15", code: "BCP", name: "Business Continuity Risk", description: "Risks to business operations continuity", parentId: "rc-2", level: 2, status: "Active", riskCount: 12, createdAt: "2024-01-01", updatedAt: "2024-12-10" },
];

// Control Categories
export interface ControlCategory {
  id: string;
  code: string;
  name: string;
  description: string;
  type: "Preventive" | "Detective" | "Corrective";
  status: "Active" | "Inactive";
  controlCount: number;
  createdAt: string;
}

export const controlCategories: ControlCategory[] = [
  { id: "cc-1", code: "ACC", name: "Access Control", description: "Controls governing system and data access", type: "Preventive", status: "Active", controlCount: 45, createdAt: "2024-01-01" },
  { id: "cc-2", code: "CHG", name: "Change Management", description: "Controls for managing changes to systems and processes", type: "Preventive", status: "Active", controlCount: 28, createdAt: "2024-01-01" },
  { id: "cc-3", code: "MON", name: "Monitoring & Logging", description: "Controls for monitoring activities and maintaining logs", type: "Detective", status: "Active", controlCount: 32, createdAt: "2024-01-01" },
  { id: "cc-4", code: "INC", name: "Incident Management", description: "Controls for detecting and responding to incidents", type: "Corrective", status: "Active", controlCount: 24, createdAt: "2024-01-01" },
  { id: "cc-5", code: "BCK", name: "Backup & Recovery", description: "Controls for data backup and disaster recovery", type: "Corrective", status: "Active", controlCount: 18, createdAt: "2024-01-01" },
  { id: "cc-6", code: "ENC", name: "Encryption & Key Management", description: "Controls for data encryption and cryptographic key management", type: "Preventive", status: "Active", controlCount: 22, createdAt: "2024-01-01" },
  { id: "cc-7", code: "NET", name: "Network Security", description: "Controls for network protection and segmentation", type: "Preventive", status: "Active", controlCount: 35, createdAt: "2024-01-01" },
  { id: "cc-8", code: "PHY", name: "Physical Security", description: "Controls for physical access and environmental protection", type: "Preventive", status: "Active", controlCount: 20, createdAt: "2024-01-01" },
  { id: "cc-9", code: "AWR", name: "Security Awareness", description: "Controls for security training and awareness programs", type: "Preventive", status: "Active", controlCount: 15, createdAt: "2024-01-01" },
  { id: "cc-10", code: "VUL", name: "Vulnerability Management", description: "Controls for identifying and remediating vulnerabilities", type: "Detective", status: "Active", controlCount: 26, createdAt: "2024-01-01" },
  { id: "cc-11", code: "AST", name: "Asset Management", description: "Controls for IT asset inventory and lifecycle management", type: "Preventive", status: "Active", controlCount: 18, createdAt: "2024-01-01" },
  { id: "cc-12", code: "GOV", name: "Governance", description: "Controls for policies, procedures, and governance structures", type: "Preventive", status: "Active", controlCount: 30, createdAt: "2024-01-01" },
];

// Asset Types
export interface AssetType {
  id: string;
  code: string;
  name: string;
  description: string;
  category: "Hardware" | "Software" | "Data" | "People" | "Services" | "Facilities";
  status: "Active" | "Inactive";
  assetCount: number;
  createdAt: string;
}

export const assetTypes: AssetType[] = [
  { id: "at-1", code: "SRV", name: "Server", description: "Physical and virtual servers", category: "Hardware", status: "Active", assetCount: 125, createdAt: "2024-01-01" },
  { id: "at-2", code: "WKS", name: "Workstation", description: "Desktop computers and workstations", category: "Hardware", status: "Active", assetCount: 450, createdAt: "2024-01-01" },
  { id: "at-3", code: "LAP", name: "Laptop", description: "Portable laptop computers", category: "Hardware", status: "Active", assetCount: 320, createdAt: "2024-01-01" },
  { id: "at-4", code: "MOB", name: "Mobile Device", description: "Smartphones and tablets", category: "Hardware", status: "Active", assetCount: 280, createdAt: "2024-01-01" },
  { id: "at-5", code: "NET", name: "Network Equipment", description: "Routers, switches, and firewalls", category: "Hardware", status: "Active", assetCount: 85, createdAt: "2024-01-01" },
  { id: "at-6", code: "STG", name: "Storage", description: "Storage arrays and NAS devices", category: "Hardware", status: "Active", assetCount: 42, createdAt: "2024-01-01" },
  { id: "at-7", code: "APP", name: "Application", description: "Business applications and software", category: "Software", status: "Active", assetCount: 156, createdAt: "2024-01-01" },
  { id: "at-8", code: "DBS", name: "Database", description: "Database management systems", category: "Software", status: "Active", assetCount: 48, createdAt: "2024-01-01" },
  { id: "at-9", code: "OSY", name: "Operating System", description: "Operating system licenses", category: "Software", status: "Active", assetCount: 895, createdAt: "2024-01-01" },
  { id: "at-10", code: "CLD", name: "Cloud Service", description: "Cloud-based services and subscriptions", category: "Services", status: "Active", assetCount: 72, createdAt: "2024-01-01" },
  { id: "at-11", code: "PII", name: "Personal Data", description: "Personally identifiable information", category: "Data", status: "Active", assetCount: 35, createdAt: "2024-01-01" },
  { id: "at-12", code: "FIN", name: "Financial Data", description: "Financial records and transactions", category: "Data", status: "Active", assetCount: 28, createdAt: "2024-01-01" },
  { id: "at-13", code: "INT", name: "Intellectual Property", description: "Trade secrets, patents, and proprietary information", category: "Data", status: "Active", assetCount: 18, createdAt: "2024-01-01" },
  { id: "at-14", code: "FAC", name: "Facility", description: "Office buildings and data centers", category: "Facilities", status: "Active", assetCount: 8, createdAt: "2024-01-01" },
  { id: "at-15", code: "EMP", name: "Employee", description: "Full-time and part-time employees", category: "People", status: "Active", assetCount: 850, createdAt: "2024-01-01" },
  { id: "at-16", code: "CON", name: "Contractor", description: "External contractors and consultants", category: "People", status: "Active", assetCount: 125, createdAt: "2024-01-01" },
];

// Threat Library
export interface Threat {
  id: string;
  threatId: string;
  name: string;
  description: string;
  category: ThreatCategory;
  source: "External" | "Internal" | "Environmental";
  likelihood: "Rare" | "Unlikely" | "Possible" | "Likely" | "Almost Certain";
  status: "Active" | "Inactive";
  mitigatingControls: number;
  createdAt: string;
  updatedAt: string;
}

export type ThreatCategory =
  | "Cyber Attack"
  | "Malware"
  | "Social Engineering"
  | "Insider Threat"
  | "Physical"
  | "Natural Disaster"
  | "Technical Failure"
  | "Human Error";

export const threats: Threat[] = [
  { id: "th-1", threatId: "THR-001", name: "Ransomware Attack", description: "Malicious software that encrypts data and demands payment for decryption", category: "Malware", source: "External", likelihood: "Likely", status: "Active", mitigatingControls: 12, createdAt: "2024-01-01", updatedAt: "2024-12-15" },
  { id: "th-2", threatId: "THR-002", name: "Phishing Attack", description: "Fraudulent emails designed to steal credentials or deliver malware", category: "Social Engineering", source: "External", likelihood: "Almost Certain", status: "Active", mitigatingControls: 8, createdAt: "2024-01-01", updatedAt: "2024-12-18" },
  { id: "th-3", threatId: "THR-003", name: "DDoS Attack", description: "Distributed denial of service attack disrupting system availability", category: "Cyber Attack", source: "External", likelihood: "Possible", status: "Active", mitigatingControls: 6, createdAt: "2024-01-01", updatedAt: "2024-12-10" },
  { id: "th-4", threatId: "THR-004", name: "SQL Injection", description: "Code injection technique exploiting database vulnerabilities", category: "Cyber Attack", source: "External", likelihood: "Possible", status: "Active", mitigatingControls: 9, createdAt: "2024-01-01", updatedAt: "2024-11-28" },
  { id: "th-5", threatId: "THR-005", name: "Data Exfiltration by Insider", description: "Unauthorized transfer of sensitive data by employees", category: "Insider Threat", source: "Internal", likelihood: "Unlikely", status: "Active", mitigatingControls: 10, createdAt: "2024-01-01", updatedAt: "2024-12-12" },
  { id: "th-6", threatId: "THR-006", name: "Credential Theft", description: "Theft of user credentials through various attack methods", category: "Cyber Attack", source: "External", likelihood: "Likely", status: "Active", mitigatingControls: 11, createdAt: "2024-01-01", updatedAt: "2024-12-15" },
  { id: "th-7", threatId: "THR-007", name: "Supply Chain Attack", description: "Compromise through third-party vendors or software supply chain", category: "Cyber Attack", source: "External", likelihood: "Possible", status: "Active", mitigatingControls: 7, createdAt: "2024-01-01", updatedAt: "2024-12-08" },
  { id: "th-8", threatId: "THR-008", name: "Business Email Compromise", description: "Email fraud targeting executives for financial transfers", category: "Social Engineering", source: "External", likelihood: "Likely", status: "Active", mitigatingControls: 6, createdAt: "2024-01-01", updatedAt: "2024-12-18" },
  { id: "th-9", threatId: "THR-009", name: "Physical Intrusion", description: "Unauthorized physical access to facilities", category: "Physical", source: "External", likelihood: "Unlikely", status: "Active", mitigatingControls: 8, createdAt: "2024-01-01", updatedAt: "2024-11-20" },
  { id: "th-10", threatId: "THR-010", name: "Power Outage", description: "Loss of electrical power affecting operations", category: "Technical Failure", source: "Environmental", likelihood: "Possible", status: "Active", mitigatingControls: 5, createdAt: "2024-01-01", updatedAt: "2024-10-15" },
  { id: "th-11", threatId: "THR-011", name: "Natural Disaster - Flood", description: "Flooding affecting facilities and operations", category: "Natural Disaster", source: "Environmental", likelihood: "Rare", status: "Active", mitigatingControls: 4, createdAt: "2024-01-01", updatedAt: "2024-09-30" },
  { id: "th-12", threatId: "THR-012", name: "Accidental Data Deletion", description: "Unintentional deletion of critical data by users", category: "Human Error", source: "Internal", likelihood: "Possible", status: "Active", mitigatingControls: 6, createdAt: "2024-01-01", updatedAt: "2024-12-05" },
  { id: "th-13", threatId: "THR-013", name: "Zero-Day Exploit", description: "Attack exploiting previously unknown vulnerabilities", category: "Cyber Attack", source: "External", likelihood: "Unlikely", status: "Active", mitigatingControls: 5, createdAt: "2024-01-01", updatedAt: "2024-12-15" },
  { id: "th-14", threatId: "THR-014", name: "API Abuse", description: "Exploitation of API vulnerabilities or misconfigurations", category: "Cyber Attack", source: "External", likelihood: "Possible", status: "Active", mitigatingControls: 7, createdAt: "2024-01-01", updatedAt: "2024-12-10" },
  { id: "th-15", threatId: "THR-015", name: "Misconfiguration", description: "Security incidents due to system misconfigurations", category: "Human Error", source: "Internal", likelihood: "Likely", status: "Active", mitigatingControls: 8, createdAt: "2024-01-01", updatedAt: "2024-12-18" },
];

// Vulnerability Library
export interface Vulnerability {
  id: string;
  vulnId: string;
  name: string;
  description: string;
  category: VulnerabilityCategory;
  severity: "Critical" | "High" | "Medium" | "Low" | "Informational";
  cvssScore: number | null;
  status: "Active" | "Inactive";
  affectedAssets: number;
  createdAt: string;
  updatedAt: string;
}

export type VulnerabilityCategory =
  | "Authentication"
  | "Authorization"
  | "Configuration"
  | "Cryptography"
  | "Input Validation"
  | "Network"
  | "Application"
  | "Operating System";

export const vulnerabilities: Vulnerability[] = [
  { id: "vl-1", vulnId: "VUL-001", name: "Weak Password Policy", description: "Inadequate password complexity and rotation requirements", category: "Authentication", severity: "High", cvssScore: 7.5, status: "Active", affectedAssets: 45, createdAt: "2024-01-01", updatedAt: "2024-12-15" },
  { id: "vl-2", vulnId: "VUL-002", name: "Missing MFA", description: "Lack of multi-factor authentication for sensitive systems", category: "Authentication", severity: "High", cvssScore: 8.0, status: "Active", affectedAssets: 32, createdAt: "2024-01-01", updatedAt: "2024-12-18" },
  { id: "vl-3", vulnId: "VUL-003", name: "Excessive Privileges", description: "Users with more access rights than required for their role", category: "Authorization", severity: "Medium", cvssScore: 6.5, status: "Active", affectedAssets: 28, createdAt: "2024-01-01", updatedAt: "2024-12-10" },
  { id: "vl-4", vulnId: "VUL-004", name: "Unpatched Software", description: "Systems running outdated software with known vulnerabilities", category: "Operating System", severity: "Critical", cvssScore: 9.0, status: "Active", affectedAssets: 65, createdAt: "2024-01-01", updatedAt: "2024-12-20" },
  { id: "vl-5", vulnId: "VUL-005", name: "SQL Injection Vulnerability", description: "Application vulnerable to SQL injection attacks", category: "Input Validation", severity: "Critical", cvssScore: 9.5, status: "Active", affectedAssets: 8, createdAt: "2024-01-01", updatedAt: "2024-12-12" },
  { id: "vl-6", vulnId: "VUL-006", name: "Cross-Site Scripting (XSS)", description: "Application vulnerable to XSS attacks", category: "Input Validation", severity: "Medium", cvssScore: 6.0, status: "Active", affectedAssets: 12, createdAt: "2024-01-01", updatedAt: "2024-12-08" },
  { id: "vl-7", vulnId: "VUL-007", name: "Weak Encryption", description: "Use of deprecated or weak cryptographic algorithms", category: "Cryptography", severity: "High", cvssScore: 7.8, status: "Active", affectedAssets: 18, createdAt: "2024-01-01", updatedAt: "2024-12-15" },
  { id: "vl-8", vulnId: "VUL-008", name: "Default Credentials", description: "Systems using default or unchanged credentials", category: "Configuration", severity: "Critical", cvssScore: 9.8, status: "Active", affectedAssets: 5, createdAt: "2024-01-01", updatedAt: "2024-11-28" },
  { id: "vl-9", vulnId: "VUL-009", name: "Open Ports", description: "Unnecessary network ports exposed to external networks", category: "Network", severity: "Medium", cvssScore: 5.5, status: "Active", affectedAssets: 22, createdAt: "2024-01-01", updatedAt: "2024-12-10" },
  { id: "vl-10", vulnId: "VUL-010", name: "Missing Security Headers", description: "Web applications lacking security headers", category: "Application", severity: "Low", cvssScore: 4.0, status: "Active", affectedAssets: 35, createdAt: "2024-01-01", updatedAt: "2024-12-05" },
  { id: "vl-11", vulnId: "VUL-011", name: "Insecure API", description: "APIs lacking proper authentication and rate limiting", category: "Application", severity: "High", cvssScore: 7.2, status: "Active", affectedAssets: 15, createdAt: "2024-01-01", updatedAt: "2024-12-18" },
  { id: "vl-12", vulnId: "VUL-012", name: "Certificate Issues", description: "Expired or improperly configured SSL/TLS certificates", category: "Cryptography", severity: "Medium", cvssScore: 5.8, status: "Active", affectedAssets: 10, createdAt: "2024-01-01", updatedAt: "2024-12-12" },
];

// Departments
export interface Department {
  id: string;
  code: string;
  name: string;
  description: string;
  headName: string;
  headEmail: string;
  employeeCount: number;
  location: string;
  status: "Active" | "Inactive";
  createdAt: string;
}

export const departments: Department[] = [
  { id: "dept-1", code: "IT", name: "Information Technology", description: "IT operations, development, and support", headName: "Sarah Johnson", headEmail: "sarah.johnson@company.com", employeeCount: 85, location: "Headquarters", status: "Active", createdAt: "2024-01-01" },
  { id: "dept-2", code: "SEC", name: "Information Security", description: "Cybersecurity and risk management", headName: "John Smith", headEmail: "john.smith@company.com", employeeCount: 25, location: "Headquarters", status: "Active", createdAt: "2024-01-01" },
  { id: "dept-3", code: "FIN", name: "Finance", description: "Financial planning, accounting, and treasury", headName: "David Miller", headEmail: "david.miller@company.com", employeeCount: 45, location: "Headquarters", status: "Active", createdAt: "2024-01-01" },
  { id: "dept-4", code: "HR", name: "Human Resources", description: "HR operations, recruitment, and employee relations", headName: "Lisa Williams", headEmail: "lisa.williams@company.com", employeeCount: 30, location: "Headquarters", status: "Active", createdAt: "2024-01-01" },
  { id: "dept-5", code: "LEG", name: "Legal", description: "Legal counsel and compliance", headName: "Michael Chen", headEmail: "michael.chen@company.com", employeeCount: 18, location: "Headquarters", status: "Active", createdAt: "2024-01-01" },
  { id: "dept-6", code: "OPS", name: "Operations", description: "Business operations and process management", headName: "Thomas Brown", headEmail: "thomas.brown@company.com", employeeCount: 120, location: "Multiple", status: "Active", createdAt: "2024-01-01" },
  { id: "dept-7", code: "MKT", name: "Marketing", description: "Marketing and brand management", headName: "Rachel Green", headEmail: "rachel.green@company.com", employeeCount: 35, location: "Headquarters", status: "Active", createdAt: "2024-01-01" },
  { id: "dept-8", code: "SAL", name: "Sales", description: "Sales and business development", headName: "James Wilson", headEmail: "james.wilson@company.com", employeeCount: 95, location: "Multiple", status: "Active", createdAt: "2024-01-01" },
  { id: "dept-9", code: "R&D", name: "Research & Development", description: "Product development and innovation", headName: "Emily Brown", headEmail: "emily.brown@company.com", employeeCount: 65, location: "Innovation Center", status: "Active", createdAt: "2024-01-01" },
  { id: "dept-10", code: "CUS", name: "Customer Service", description: "Customer support and success", headName: "Amy Wilson", headEmail: "amy.wilson@company.com", employeeCount: 80, location: "Support Center", status: "Active", createdAt: "2024-01-01" },
  { id: "dept-11", code: "AUD", name: "Internal Audit", description: "Internal audit and assurance", headName: "Sandra Martinez", headEmail: "sandra.martinez@company.com", employeeCount: 12, location: "Headquarters", status: "Active", createdAt: "2024-01-01" },
  { id: "dept-12", code: "COM", name: "Compliance", description: "Regulatory compliance and risk", headName: "Amanda White", headEmail: "amanda.white@company.com", employeeCount: 15, location: "Headquarters", status: "Active", createdAt: "2024-01-01" },
];

// Locations
export interface Location {
  id: string;
  code: string;
  name: string;
  type: "Headquarters" | "Office" | "Data Center" | "Warehouse" | "Remote";
  address: string;
  city: string;
  country: string;
  timezone: string;
  employeeCount: number;
  status: "Active" | "Inactive";
  createdAt: string;
}

export const locations: Location[] = [
  { id: "loc-1", code: "HQ", name: "Headquarters", type: "Headquarters", address: "100 Main Street", city: "San Francisco", country: "United States", timezone: "America/Los_Angeles", employeeCount: 350, status: "Active", createdAt: "2024-01-01" },
  { id: "loc-2", code: "NYC", name: "New York Office", type: "Office", address: "200 Park Avenue", city: "New York", country: "United States", timezone: "America/New_York", employeeCount: 150, status: "Active", createdAt: "2024-01-01" },
  { id: "loc-3", code: "LON", name: "London Office", type: "Office", address: "50 Canary Wharf", city: "London", country: "United Kingdom", timezone: "Europe/London", employeeCount: 85, status: "Active", createdAt: "2024-01-01" },
  { id: "loc-4", code: "SIN", name: "Singapore Office", type: "Office", address: "1 Raffles Place", city: "Singapore", country: "Singapore", timezone: "Asia/Singapore", employeeCount: 45, status: "Active", createdAt: "2024-01-01" },
  { id: "loc-5", code: "DC1", name: "Primary Data Center", type: "Data Center", address: "500 Technology Drive", city: "Phoenix", country: "United States", timezone: "America/Phoenix", employeeCount: 25, status: "Active", createdAt: "2024-01-01" },
  { id: "loc-6", code: "DC2", name: "Secondary Data Center", type: "Data Center", address: "600 Cloud Way", city: "Ashburn", country: "United States", timezone: "America/New_York", employeeCount: 20, status: "Active", createdAt: "2024-01-01" },
  { id: "loc-7", code: "INN", name: "Innovation Center", type: "Office", address: "300 Innovation Blvd", city: "Austin", country: "United States", timezone: "America/Chicago", employeeCount: 75, status: "Active", createdAt: "2024-01-01" },
  { id: "loc-8", code: "SUP", name: "Support Center", type: "Office", address: "400 Service Road", city: "Denver", country: "United States", timezone: "America/Denver", employeeCount: 90, status: "Active", createdAt: "2024-01-01" },
];

// Impact Levels
export interface ImpactLevel {
  id: string;
  level: number;
  name: string;
  description: string;
  financialImpact: string;
  operationalImpact: string;
  reputationalImpact: string;
  color: string;
}

export const impactLevels: ImpactLevel[] = [
  { id: "imp-1", level: 1, name: "Negligible", description: "Minimal impact on operations or objectives", financialImpact: "< $10,000", operationalImpact: "No service disruption", reputationalImpact: "No external awareness", color: "green" },
  { id: "imp-2", level: 2, name: "Minor", description: "Limited impact with minimal effort to recover", financialImpact: "$10,000 - $50,000", operationalImpact: "Brief service disruption (< 4 hours)", reputationalImpact: "Limited local media coverage", color: "yellow" },
  { id: "imp-3", level: 3, name: "Moderate", description: "Noticeable impact requiring significant effort to address", financialImpact: "$50,000 - $250,000", operationalImpact: "Service disruption (4-24 hours)", reputationalImpact: "Regional media coverage", color: "orange" },
  { id: "imp-4", level: 4, name: "Significant", description: "Serious impact on operations or strategic objectives", financialImpact: "$250,000 - $1,000,000", operationalImpact: "Extended disruption (1-7 days)", reputationalImpact: "National media coverage", color: "red" },
  { id: "imp-5", level: 5, name: "Catastrophic", description: "Severe impact threatening organizational viability", financialImpact: "> $1,000,000", operationalImpact: "Prolonged disruption (> 7 days)", reputationalImpact: "International media coverage, regulatory action", color: "darkred" },
];

// Likelihood Levels
export interface LikelihoodLevel {
  id: string;
  level: number;
  name: string;
  description: string;
  probability: string;
  frequency: string;
  color: string;
}

export const likelihoodLevels: LikelihoodLevel[] = [
  { id: "lik-1", level: 1, name: "Rare", description: "Event may only occur in exceptional circumstances", probability: "< 5%", frequency: "Less than once per 10 years", color: "green" },
  { id: "lik-2", level: 2, name: "Unlikely", description: "Event could occur but is not expected", probability: "5% - 25%", frequency: "Once per 5-10 years", color: "yellow" },
  { id: "lik-3", level: 3, name: "Possible", description: "Event might occur at some point", probability: "25% - 50%", frequency: "Once per 1-5 years", color: "orange" },
  { id: "lik-4", level: 4, name: "Likely", description: "Event will probably occur in most circumstances", probability: "50% - 75%", frequency: "Once per year", color: "red" },
  { id: "lik-5", level: 5, name: "Almost Certain", description: "Event is expected to occur in most circumstances", probability: "> 75%", frequency: "Multiple times per year", color: "darkred" },
];

// Data Classifications
export interface DataClassification {
  id: string;
  level: number;
  name: string;
  description: string;
  handlingRequirements: string[];
  examples: string[];
  color: string;
  status: "Active" | "Inactive";
}

export const dataClassifications: DataClassification[] = [
  {
    id: "dc-1",
    level: 1,
    name: "Public",
    description: "Information that can be freely shared with the public",
    handlingRequirements: ["No special handling required", "Can be published externally"],
    examples: ["Marketing materials", "Public website content", "Press releases"],
    color: "green",
    status: "Active",
  },
  {
    id: "dc-2",
    level: 2,
    name: "Internal",
    description: "Information for internal use only, not intended for public disclosure",
    handlingRequirements: ["Share only with employees", "Do not publish externally", "Basic access controls"],
    examples: ["Internal policies", "Org charts", "Internal announcements"],
    color: "blue",
    status: "Active",
  },
  {
    id: "dc-3",
    level: 3,
    name: "Confidential",
    description: "Sensitive business information requiring protection",
    handlingRequirements: ["Need-to-know basis", "Encryption required for transmission", "Access logging required"],
    examples: ["Financial reports", "Strategic plans", "Vendor contracts"],
    color: "orange",
    status: "Active",
  },
  {
    id: "dc-4",
    level: 4,
    name: "Restricted",
    description: "Highly sensitive information with strict access controls",
    handlingRequirements: ["Strict need-to-know", "Encryption at rest and in transit", "DLP monitoring", "Approval required for access"],
    examples: ["PII", "Healthcare data", "Payment card data", "Trade secrets"],
    color: "red",
    status: "Active",
  },
];

// Threat categories list
export const threatCategories: ThreatCategory[] = [
  "Cyber Attack",
  "Malware",
  "Social Engineering",
  "Insider Threat",
  "Physical",
  "Natural Disaster",
  "Technical Failure",
  "Human Error",
];

// Vulnerability categories list
export const vulnerabilityCategories: VulnerabilityCategory[] = [
  "Authentication",
  "Authorization",
  "Configuration",
  "Cryptography",
  "Input Validation",
  "Network",
  "Application",
  "Operating System",
];

// Master Data Stats
export function getMasterDataStats() {
  return {
    riskCategories: riskCategories.length,
    controlCategories: controlCategories.length,
    assetTypes: assetTypes.length,
    threats: threats.length,
    vulnerabilities: vulnerabilities.length,
    departments: departments.length,
    locations: locations.length,
    dataClassifications: dataClassifications.length,
    totalItems: riskCategories.length + controlCategories.length + assetTypes.length + threats.length + vulnerabilities.length + departments.length + locations.length + dataClassifications.length,
  };
}

// ==========================================
// COMPLIANCE REPORTS
// ==========================================

export interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  category: ReportCategory;
  type: "Standard" | "Custom" | "Regulatory";
  format: ("PDF" | "Excel" | "Word" | "CSV")[];
  frequency: "On-Demand" | "Daily" | "Weekly" | "Monthly" | "Quarterly" | "Annual";
  lastGenerated: string | null;
  generatedCount: number;
  estimatedTime: string;
  parameters: ReportParameter[];
  sections: string[];
  createdAt: string;
  createdBy: string;
  isScheduled: boolean;
}

export type ReportCategory =
  | "Compliance"
  | "Risk"
  | "Audit"
  | "Controls"
  | "Executive"
  | "Regulatory";

export interface ReportParameter {
  name: string;
  type: "date-range" | "select" | "multi-select" | "checkbox";
  label: string;
  required: boolean;
  options?: string[];
  defaultValue?: string;
}

export interface GeneratedReport {
  id: string;
  templateId: string;
  templateName: string;
  category: ReportCategory;
  status: "Completed" | "Processing" | "Failed" | "Scheduled";
  format: "PDF" | "Excel" | "Word" | "CSV";
  generatedAt: string;
  generatedBy: string;
  fileSize: string;
  downloadUrl: string | null;
  parameters: Record<string, string>;
  expiresAt: string;
}

export interface ScheduledReport {
  id: string;
  templateId: string;
  templateName: string;
  category: ReportCategory;
  frequency: "Daily" | "Weekly" | "Monthly" | "Quarterly";
  nextRun: string;
  lastRun: string | null;
  format: "PDF" | "Excel";
  recipients: string[];
  status: "Active" | "Paused";
  createdBy: string;
}

// Report Templates
export const reportTemplates: ReportTemplate[] = [
  {
    id: "rt-1",
    name: "Compliance Status Report",
    description: "Comprehensive overview of compliance status across all frameworks",
    category: "Compliance",
    type: "Standard",
    format: ["PDF", "Excel"],
    frequency: "Monthly",
    lastGenerated: "2024-12-15",
    generatedCount: 24,
    estimatedTime: "2-3 minutes",
    parameters: [
      { name: "dateRange", type: "date-range", label: "Report Period", required: true },
      { name: "frameworks", type: "multi-select", label: "Frameworks", required: false, options: ["ISO 27001", "SOC 2", "GDPR", "HIPAA", "PCI DSS"] },
    ],
    sections: ["Executive Summary", "Framework Compliance", "Control Status", "Gap Analysis", "Remediation Progress"],
    createdAt: "2024-01-01",
    createdBy: "System",
    isScheduled: true,
  },
  {
    id: "rt-2",
    name: "Control Effectiveness Report",
    description: "Analysis of control implementation and effectiveness metrics",
    category: "Controls",
    type: "Standard",
    format: ["PDF", "Excel", "Word"],
    frequency: "Quarterly",
    lastGenerated: "2024-12-01",
    generatedCount: 8,
    estimatedTime: "3-5 minutes",
    parameters: [
      { name: "dateRange", type: "date-range", label: "Report Period", required: true },
      { name: "controlCategory", type: "multi-select", label: "Control Categories", required: false, options: ["Access Control", "Change Management", "Monitoring", "Incident Management"] },
      { name: "includeEvidence", type: "checkbox", label: "Include Evidence Summary", required: false },
    ],
    sections: ["Control Overview", "Implementation Status", "Effectiveness Metrics", "Testing Results", "Recommendations"],
    createdAt: "2024-01-01",
    createdBy: "System",
    isScheduled: true,
  },
  {
    id: "rt-3",
    name: "Risk Assessment Summary",
    description: "Summary of risk assessments and treatment status",
    category: "Risk",
    type: "Standard",
    format: ["PDF", "Excel"],
    frequency: "Monthly",
    lastGenerated: "2024-12-18",
    generatedCount: 18,
    estimatedTime: "2-4 minutes",
    parameters: [
      { name: "dateRange", type: "date-range", label: "Report Period", required: true },
      { name: "riskLevel", type: "multi-select", label: "Risk Levels", required: false, options: ["Critical", "High", "Medium", "Low"] },
      { name: "department", type: "select", label: "Department", required: false, options: ["All", "IT", "Finance", "HR", "Operations"] },
    ],
    sections: ["Risk Overview", "Risk Distribution", "Treatment Progress", "Trend Analysis", "Action Items"],
    createdAt: "2024-01-01",
    createdBy: "System",
    isScheduled: false,
  },
  {
    id: "rt-4",
    name: "Executive Dashboard Report",
    description: "High-level summary for executive and board presentations",
    category: "Executive",
    type: "Standard",
    format: ["PDF", "Word"],
    frequency: "Quarterly",
    lastGenerated: "2024-12-10",
    generatedCount: 12,
    estimatedTime: "1-2 minutes",
    parameters: [
      { name: "dateRange", type: "date-range", label: "Report Period", required: true },
      { name: "compareLastPeriod", type: "checkbox", label: "Include Period Comparison", required: false },
    ],
    sections: ["Key Metrics", "Compliance Score", "Risk Posture", "Incidents", "Strategic Initiatives"],
    createdAt: "2024-01-01",
    createdBy: "System",
    isScheduled: true,
  },
  {
    id: "rt-5",
    name: "Audit Findings Report",
    description: "Summary of audit findings and remediation status",
    category: "Audit",
    type: "Standard",
    format: ["PDF", "Excel", "Word"],
    frequency: "Monthly",
    lastGenerated: "2024-12-12",
    generatedCount: 15,
    estimatedTime: "2-3 minutes",
    parameters: [
      { name: "dateRange", type: "date-range", label: "Report Period", required: true },
      { name: "auditType", type: "select", label: "Audit Type", required: false, options: ["All", "Internal", "External", "Regulatory"] },
      { name: "findingStatus", type: "multi-select", label: "Finding Status", required: false, options: ["Open", "In Progress", "Closed", "Overdue"] },
    ],
    sections: ["Audit Summary", "Findings by Severity", "Remediation Status", "Trend Analysis", "Upcoming Audits"],
    createdAt: "2024-01-01",
    createdBy: "System",
    isScheduled: false,
  },
  {
    id: "rt-6",
    name: "ISO 27001 Compliance Report",
    description: "Detailed compliance report for ISO 27001 certification",
    category: "Regulatory",
    type: "Regulatory",
    format: ["PDF", "Word"],
    frequency: "On-Demand",
    lastGenerated: "2024-11-20",
    generatedCount: 6,
    estimatedTime: "5-8 minutes",
    parameters: [
      { name: "dateRange", type: "date-range", label: "Report Period", required: true },
      { name: "includeEvidence", type: "checkbox", label: "Include Evidence References", required: false },
      { name: "annexA", type: "checkbox", label: "Include Annex A Controls", required: false },
    ],
    sections: ["ISMS Overview", "Control Implementation", "Annex A Status", "Non-Conformities", "Improvement Actions"],
    createdAt: "2024-01-01",
    createdBy: "System",
    isScheduled: false,
  },
  {
    id: "rt-7",
    name: "SOC 2 Type II Report",
    description: "Report supporting SOC 2 Type II audit requirements",
    category: "Regulatory",
    type: "Regulatory",
    format: ["PDF", "Word"],
    frequency: "Annual",
    lastGenerated: "2024-10-15",
    generatedCount: 2,
    estimatedTime: "8-10 minutes",
    parameters: [
      { name: "dateRange", type: "date-range", label: "Audit Period", required: true },
      { name: "trustPrinciples", type: "multi-select", label: "Trust Principles", required: true, options: ["Security", "Availability", "Processing Integrity", "Confidentiality", "Privacy"] },
    ],
    sections: ["System Description", "Trust Services Criteria", "Control Activities", "Testing Results", "Exceptions"],
    createdAt: "2024-01-01",
    createdBy: "System",
    isScheduled: false,
  },
  {
    id: "rt-8",
    name: "Exception Report",
    description: "Summary of all active exceptions and waivers",
    category: "Compliance",
    type: "Standard",
    format: ["PDF", "Excel"],
    frequency: "Weekly",
    lastGenerated: "2024-12-20",
    generatedCount: 42,
    estimatedTime: "1-2 minutes",
    parameters: [
      { name: "dateRange", type: "date-range", label: "Report Period", required: true },
      { name: "exceptionStatus", type: "multi-select", label: "Status", required: false, options: ["Active", "Pending", "Expiring Soon", "Expired"] },
    ],
    sections: ["Exception Summary", "By Type", "Expiring Soon", "Risk Analysis", "Approval Status"],
    createdAt: "2024-02-15",
    createdBy: "Amanda White",
    isScheduled: true,
  },
  {
    id: "rt-9",
    name: "KPI Performance Report",
    description: "Key performance indicator trends and analysis",
    category: "Executive",
    type: "Standard",
    format: ["PDF", "Excel"],
    frequency: "Monthly",
    lastGenerated: "2024-12-15",
    generatedCount: 11,
    estimatedTime: "2-3 minutes",
    parameters: [
      { name: "dateRange", type: "date-range", label: "Report Period", required: true },
      { name: "kpiCategory", type: "multi-select", label: "KPI Categories", required: false, options: ["Compliance", "Risk", "Security", "Audit", "Training"] },
    ],
    sections: ["KPI Dashboard", "Trend Analysis", "Target vs Actual", "Underperforming KPIs", "Recommendations"],
    createdAt: "2024-03-01",
    createdBy: "System",
    isScheduled: true,
  },
  {
    id: "rt-10",
    name: "Vendor Risk Assessment Report",
    description: "Third-party and vendor risk assessment summary",
    category: "Risk",
    type: "Custom",
    format: ["PDF", "Excel"],
    frequency: "Quarterly",
    lastGenerated: "2024-12-05",
    generatedCount: 5,
    estimatedTime: "3-4 minutes",
    parameters: [
      { name: "dateRange", type: "date-range", label: "Report Period", required: true },
      { name: "vendorTier", type: "multi-select", label: "Vendor Tier", required: false, options: ["Critical", "High", "Medium", "Low"] },
    ],
    sections: ["Vendor Overview", "Risk Distribution", "Assessment Status", "Due Diligence", "Contract Renewals"],
    createdAt: "2024-04-01",
    createdBy: "Vendor Management Lead",
    isScheduled: false,
  },
];

// Generated Reports History
export const generatedReports: GeneratedReport[] = [
  { id: "gr-1", templateId: "rt-1", templateName: "Compliance Status Report", category: "Compliance", status: "Completed", format: "PDF", generatedAt: "2024-12-20T10:30:00", generatedBy: "Amanda White", fileSize: "2.4 MB", downloadUrl: "/reports/compliance-status-dec-2024.pdf", parameters: { dateRange: "Dec 2024" }, expiresAt: "2025-01-20" },
  { id: "gr-2", templateId: "rt-4", templateName: "Executive Dashboard Report", category: "Executive", status: "Completed", format: "PDF", generatedAt: "2024-12-19T14:15:00", generatedBy: "John Smith", fileSize: "1.8 MB", downloadUrl: "/reports/exec-dashboard-q4-2024.pdf", parameters: { dateRange: "Q4 2024" }, expiresAt: "2025-01-19" },
  { id: "gr-3", templateId: "rt-3", templateName: "Risk Assessment Summary", category: "Risk", status: "Completed", format: "Excel", generatedAt: "2024-12-18T09:00:00", generatedBy: "Patricia Moore", fileSize: "856 KB", downloadUrl: "/reports/risk-summary-dec-2024.xlsx", parameters: { dateRange: "Dec 2024", riskLevel: "High, Critical" }, expiresAt: "2025-01-18" },
  { id: "gr-4", templateId: "rt-5", templateName: "Audit Findings Report", category: "Audit", status: "Completed", format: "PDF", generatedAt: "2024-12-17T16:45:00", generatedBy: "Sandra Martinez", fileSize: "3.2 MB", downloadUrl: "/reports/audit-findings-dec-2024.pdf", parameters: { dateRange: "Dec 2024", auditType: "All" }, expiresAt: "2025-01-17" },
  { id: "gr-5", templateId: "rt-2", templateName: "Control Effectiveness Report", category: "Controls", status: "Completed", format: "PDF", generatedAt: "2024-12-15T11:20:00", generatedBy: "Emily Brown", fileSize: "4.1 MB", downloadUrl: "/reports/control-effectiveness-q4-2024.pdf", parameters: { dateRange: "Q4 2024" }, expiresAt: "2025-01-15" },
  { id: "gr-6", templateId: "rt-8", templateName: "Exception Report", category: "Compliance", status: "Completed", format: "PDF", generatedAt: "2024-12-20T08:00:00", generatedBy: "System (Scheduled)", fileSize: "512 KB", downloadUrl: "/reports/exceptions-weekly-dec20.pdf", parameters: { dateRange: "Dec 14-20, 2024" }, expiresAt: "2025-01-20" },
  { id: "gr-7", templateId: "rt-9", templateName: "KPI Performance Report", category: "Executive", status: "Processing", format: "PDF", generatedAt: "2024-12-20T12:00:00", generatedBy: "System (Scheduled)", fileSize: "-", downloadUrl: null, parameters: { dateRange: "Dec 2024" }, expiresAt: "2025-01-20" },
  { id: "gr-8", templateId: "rt-6", templateName: "ISO 27001 Compliance Report", category: "Regulatory", status: "Completed", format: "Word", generatedAt: "2024-11-20T10:00:00", generatedBy: "John Smith", fileSize: "5.8 MB", downloadUrl: "/reports/iso27001-nov-2024.docx", parameters: { dateRange: "2024", includeEvidence: "Yes" }, expiresAt: "2024-12-20" },
  { id: "gr-9", templateId: "rt-1", templateName: "Compliance Status Report", category: "Compliance", status: "Failed", format: "Excel", generatedAt: "2024-12-16T09:30:00", generatedBy: "Amanda White", fileSize: "-", downloadUrl: null, parameters: { dateRange: "Dec 2024" }, expiresAt: "2025-01-16" },
  { id: "gr-10", templateId: "rt-10", templateName: "Vendor Risk Assessment Report", category: "Risk", status: "Completed", format: "PDF", generatedAt: "2024-12-05T15:30:00", generatedBy: "Vendor Management Lead", fileSize: "2.1 MB", downloadUrl: "/reports/vendor-risk-q4-2024.pdf", parameters: { dateRange: "Q4 2024" }, expiresAt: "2025-01-05" },
];

// Scheduled Reports
export const scheduledReports: ScheduledReport[] = [
  { id: "sr-1", templateId: "rt-1", templateName: "Compliance Status Report", category: "Compliance", frequency: "Monthly", nextRun: "2025-01-01T08:00:00", lastRun: "2024-12-01T08:00:00", format: "PDF", recipients: ["compliance@company.com", "ciso@company.com"], status: "Active", createdBy: "Amanda White" },
  { id: "sr-2", templateId: "rt-4", templateName: "Executive Dashboard Report", category: "Executive", frequency: "Quarterly", nextRun: "2025-01-01T09:00:00", lastRun: "2024-10-01T09:00:00", format: "PDF", recipients: ["executives@company.com", "board@company.com"], status: "Active", createdBy: "John Smith" },
  { id: "sr-3", templateId: "rt-8", templateName: "Exception Report", category: "Compliance", frequency: "Weekly", nextRun: "2024-12-27T08:00:00", lastRun: "2024-12-20T08:00:00", format: "PDF", recipients: ["compliance@company.com"], status: "Active", createdBy: "Amanda White" },
  { id: "sr-4", templateId: "rt-9", templateName: "KPI Performance Report", category: "Executive", frequency: "Monthly", nextRun: "2025-01-15T10:00:00", lastRun: "2024-12-15T10:00:00", format: "PDF", recipients: ["management@company.com"], status: "Active", createdBy: "System" },
  { id: "sr-5", templateId: "rt-2", templateName: "Control Effectiveness Report", category: "Controls", frequency: "Quarterly", nextRun: "2025-01-01T11:00:00", lastRun: "2024-10-01T11:00:00", format: "Excel", recipients: ["security@company.com", "audit@company.com"], status: "Active", createdBy: "Emily Brown" },
  { id: "sr-6", templateId: "rt-5", templateName: "Audit Findings Report", category: "Audit", frequency: "Monthly", nextRun: "2025-01-12T14:00:00", lastRun: "2024-12-12T14:00:00", format: "PDF", recipients: ["audit@company.com", "compliance@company.com"], status: "Paused", createdBy: "Sandra Martinez" },
];

// Report category list
export const reportCategories: ReportCategory[] = [
  "Compliance",
  "Risk",
  "Audit",
  "Controls",
  "Executive",
  "Regulatory",
];

// Helper functions for reports
export function getReportTemplateById(id: string): ReportTemplate | undefined {
  return reportTemplates.find((t) => t.id === id);
}

export function getReportStats() {
  return {
    totalTemplates: reportTemplates.length,
    standardTemplates: reportTemplates.filter((t) => t.type === "Standard").length,
    customTemplates: reportTemplates.filter((t) => t.type === "Custom").length,
    regulatoryTemplates: reportTemplates.filter((t) => t.type === "Regulatory").length,
    totalGenerated: generatedReports.length,
    completedReports: generatedReports.filter((r) => r.status === "Completed").length,
    processingReports: generatedReports.filter((r) => r.status === "Processing").length,
    failedReports: generatedReports.filter((r) => r.status === "Failed").length,
    scheduledReports: scheduledReports.length,
    activeSchedules: scheduledReports.filter((s) => s.status === "Active").length,
  };
}

// ============================================
// ASSET INVENTORY
// ============================================

export type AssetStatus = "Active" | "Inactive" | "Retired" | "Under Maintenance" | "Pending Disposal";
export type AssetCriticality = "Critical" | "High" | "Medium" | "Low";
export type AssetClassificationLevel = "Public" | "Internal" | "Confidential" | "Restricted";

export interface Asset {
  id: string;
  assetId: string;
  name: string;
  description: string;
  assetTypeId: string;
  assetTypeName: string;
  assetTypeCategory: "Hardware" | "Software" | "Data" | "People" | "Services" | "Facilities";
  status: AssetStatus;
  criticality: AssetCriticality;
  classification: AssetClassificationLevel;
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  departmentId: string;
  departmentName: string;
  locationId: string;
  locationName: string;
  vendor: string | null;
  serialNumber: string | null;
  purchaseDate: string | null;
  purchaseCost: number | null;
  warrantyExpiry: string | null;
  lastAuditDate: string | null;
  nextAuditDate: string | null;
  ipAddress: string | null;
  macAddress: string | null;
  hostname: string | null;
  operatingSystem: string | null;
  version: string | null;
  licenseType: string | null;
  licenseExpiry: string | null;
  associatedRisks: number;
  associatedControls: number;
  tags: string[];
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export const assets: Asset[] = [
  // Servers
  {
    id: "ast-1",
    assetId: "AST-SRV-001",
    name: "Production Web Server 01",
    description: "Primary production web server hosting customer-facing applications",
    assetTypeId: "at-1",
    assetTypeName: "Server",
    assetTypeCategory: "Hardware",
    status: "Active",
    criticality: "Critical",
    classification: "Confidential",
    ownerId: "user-1",
    ownerName: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    departmentId: "dept-1",
    departmentName: "Information Technology",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: "Dell Technologies",
    serialNumber: "DELL-SRV-2024-001",
    purchaseDate: "2024-01-15",
    purchaseCost: 25000,
    warrantyExpiry: "2027-01-15",
    lastAuditDate: "2024-11-15",
    nextAuditDate: "2025-02-15",
    ipAddress: "10.0.1.101",
    macAddress: "00:1A:2B:3C:4D:5E",
    hostname: "prod-web-01",
    operatingSystem: "Ubuntu Server",
    version: "22.04 LTS",
    licenseType: null,
    licenseExpiry: null,
    associatedRisks: 5,
    associatedControls: 12,
    tags: ["Production", "Web", "Customer-Facing", "Critical Infrastructure"],
    notes: "Primary production server - requires 24/7 monitoring",
    createdAt: "2024-01-15",
    updatedAt: "2024-12-20",
  },
  {
    id: "ast-2",
    assetId: "AST-SRV-002",
    name: "Production Database Server 01",
    description: "Primary database server hosting PostgreSQL databases",
    assetTypeId: "at-1",
    assetTypeName: "Server",
    assetTypeCategory: "Hardware",
    status: "Active",
    criticality: "Critical",
    classification: "Restricted",
    ownerId: "user-1",
    ownerName: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    departmentId: "dept-1",
    departmentName: "Information Technology",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: "HPE",
    serialNumber: "HPE-SRV-2024-002",
    purchaseDate: "2024-01-20",
    purchaseCost: 45000,
    warrantyExpiry: "2027-01-20",
    lastAuditDate: "2024-11-20",
    nextAuditDate: "2025-02-20",
    ipAddress: "10.0.1.102",
    macAddress: "00:1A:2B:3C:4D:5F",
    hostname: "prod-db-01",
    operatingSystem: "Red Hat Enterprise Linux",
    version: "9.0",
    licenseType: null,
    licenseExpiry: null,
    associatedRisks: 8,
    associatedControls: 15,
    tags: ["Production", "Database", "Critical Infrastructure", "PII"],
    notes: "Contains customer PII - requires enhanced security controls",
    createdAt: "2024-01-20",
    updatedAt: "2024-12-18",
  },
  {
    id: "ast-3",
    assetId: "AST-SRV-003",
    name: "Backup Server 01",
    description: "Centralized backup server for all production systems",
    assetTypeId: "at-1",
    assetTypeName: "Server",
    assetTypeCategory: "Hardware",
    status: "Active",
    criticality: "High",
    classification: "Confidential",
    ownerId: "user-1",
    ownerName: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    departmentId: "dept-1",
    departmentName: "Information Technology",
    locationId: "loc-4",
    locationName: "DR Site",
    vendor: "Dell Technologies",
    serialNumber: "DELL-SRV-2024-003",
    purchaseDate: "2024-02-01",
    purchaseCost: 35000,
    warrantyExpiry: "2027-02-01",
    lastAuditDate: "2024-10-15",
    nextAuditDate: "2025-01-15",
    ipAddress: "10.0.2.101",
    macAddress: "00:1A:2B:3C:4D:60",
    hostname: "bkp-srv-01",
    operatingSystem: "Ubuntu Server",
    version: "22.04 LTS",
    licenseType: null,
    licenseExpiry: null,
    associatedRisks: 3,
    associatedControls: 8,
    tags: ["Backup", "DR", "Critical Infrastructure"],
    notes: "Daily backups scheduled at 2 AM",
    createdAt: "2024-02-01",
    updatedAt: "2024-12-15",
  },
  // Workstations
  {
    id: "ast-4",
    assetId: "AST-WKS-001",
    name: "Finance Workstation 01",
    description: "Desktop workstation for finance team",
    assetTypeId: "at-2",
    assetTypeName: "Workstation",
    assetTypeCategory: "Hardware",
    status: "Active",
    criticality: "High",
    classification: "Confidential",
    ownerId: "user-3",
    ownerName: "David Miller",
    ownerEmail: "david.miller@company.com",
    departmentId: "dept-3",
    departmentName: "Finance",
    locationId: "loc-1",
    locationName: "Headquarters",
    vendor: "Dell Technologies",
    serialNumber: "DELL-WKS-2024-001",
    purchaseDate: "2024-03-01",
    purchaseCost: 2500,
    warrantyExpiry: "2027-03-01",
    lastAuditDate: "2024-09-15",
    nextAuditDate: "2025-03-15",
    ipAddress: "10.10.5.101",
    macAddress: "00:1A:2B:3C:4D:61",
    hostname: "fin-wks-01",
    operatingSystem: "Windows",
    version: "11 Pro",
    licenseType: "OEM",
    licenseExpiry: null,
    associatedRisks: 2,
    associatedControls: 6,
    tags: ["Finance", "Desktop", "Financial Data"],
    notes: null,
    createdAt: "2024-03-01",
    updatedAt: "2024-12-10",
  },
  {
    id: "ast-5",
    assetId: "AST-WKS-002",
    name: "HR Workstation 01",
    description: "Desktop workstation for HR team",
    assetTypeId: "at-2",
    assetTypeName: "Workstation",
    assetTypeCategory: "Hardware",
    status: "Active",
    criticality: "High",
    classification: "Restricted",
    ownerId: "user-4",
    ownerName: "Lisa Williams",
    ownerEmail: "lisa.williams@company.com",
    departmentId: "dept-4",
    departmentName: "Human Resources",
    locationId: "loc-1",
    locationName: "Headquarters",
    vendor: "HP",
    serialNumber: "HP-WKS-2024-001",
    purchaseDate: "2024-03-15",
    purchaseCost: 2200,
    warrantyExpiry: "2027-03-15",
    lastAuditDate: "2024-09-20",
    nextAuditDate: "2025-03-20",
    ipAddress: "10.10.4.101",
    macAddress: "00:1A:2B:3C:4D:62",
    hostname: "hr-wks-01",
    operatingSystem: "Windows",
    version: "11 Pro",
    licenseType: "OEM",
    licenseExpiry: null,
    associatedRisks: 3,
    associatedControls: 7,
    tags: ["HR", "Desktop", "Employee Data", "PII"],
    notes: "Contains sensitive employee records",
    createdAt: "2024-03-15",
    updatedAt: "2024-12-12",
  },
  // Laptops
  {
    id: "ast-6",
    assetId: "AST-LAP-001",
    name: "Executive Laptop - CEO",
    description: "MacBook Pro for CEO",
    assetTypeId: "at-3",
    assetTypeName: "Laptop",
    assetTypeCategory: "Hardware",
    status: "Active",
    criticality: "Critical",
    classification: "Restricted",
    ownerId: "user-10",
    ownerName: "Robert Chen",
    ownerEmail: "robert.chen@company.com",
    departmentId: "dept-6",
    departmentName: "Operations",
    locationId: "loc-1",
    locationName: "Headquarters",
    vendor: "Apple",
    serialNumber: "APPLE-MAC-2024-001",
    purchaseDate: "2024-02-01",
    purchaseCost: 4500,
    warrantyExpiry: "2027-02-01",
    lastAuditDate: "2024-11-01",
    nextAuditDate: "2025-02-01",
    ipAddress: null,
    macAddress: "00:1A:2B:3C:4D:63",
    hostname: "exec-lap-ceo",
    operatingSystem: "macOS",
    version: "Sonoma 14.2",
    licenseType: null,
    licenseExpiry: null,
    associatedRisks: 4,
    associatedControls: 10,
    tags: ["Executive", "Mobile", "Strategic Data"],
    notes: "Encrypted with FileVault, MDM enrolled",
    createdAt: "2024-02-01",
    updatedAt: "2024-12-18",
  },
  {
    id: "ast-7",
    assetId: "AST-LAP-002",
    name: "Developer Laptop 01",
    description: "MacBook Pro for senior developer",
    assetTypeId: "at-3",
    assetTypeName: "Laptop",
    assetTypeCategory: "Hardware",
    status: "Active",
    criticality: "Medium",
    classification: "Internal",
    ownerId: "user-8",
    ownerName: "Emily Brown",
    ownerEmail: "emily.brown@company.com",
    departmentId: "dept-9",
    departmentName: "Research & Development",
    locationId: "loc-5",
    locationName: "Innovation Center",
    vendor: "Apple",
    serialNumber: "APPLE-MAC-2024-002",
    purchaseDate: "2024-04-01",
    purchaseCost: 3800,
    warrantyExpiry: "2027-04-01",
    lastAuditDate: "2024-10-15",
    nextAuditDate: "2025-01-15",
    ipAddress: null,
    macAddress: "00:1A:2B:3C:4D:64",
    hostname: "dev-lap-01",
    operatingSystem: "macOS",
    version: "Sonoma 14.2",
    licenseType: null,
    licenseExpiry: null,
    associatedRisks: 2,
    associatedControls: 5,
    tags: ["Development", "Mobile", "Source Code"],
    notes: "Full disk encryption enabled",
    createdAt: "2024-04-01",
    updatedAt: "2024-12-15",
  },
  {
    id: "ast-8",
    assetId: "AST-LAP-003",
    name: "Sales Laptop 01",
    description: "Dell laptop for sales representative",
    assetTypeId: "at-3",
    assetTypeName: "Laptop",
    assetTypeCategory: "Hardware",
    status: "Active",
    criticality: "Medium",
    classification: "Confidential",
    ownerId: "user-7",
    ownerName: "James Wilson",
    ownerEmail: "james.wilson@company.com",
    departmentId: "dept-8",
    departmentName: "Sales",
    locationId: "loc-2",
    locationName: "Regional Office - East",
    vendor: "Dell Technologies",
    serialNumber: "DELL-LAP-2024-001",
    purchaseDate: "2024-05-01",
    purchaseCost: 1800,
    warrantyExpiry: "2027-05-01",
    lastAuditDate: "2024-11-10",
    nextAuditDate: "2025-02-10",
    ipAddress: null,
    macAddress: "00:1A:2B:3C:4D:65",
    hostname: "sales-lap-01",
    operatingSystem: "Windows",
    version: "11 Pro",
    licenseType: "OEM",
    licenseExpiry: null,
    associatedRisks: 2,
    associatedControls: 5,
    tags: ["Sales", "Mobile", "Customer Data", "CRM"],
    notes: "VPN always-on policy enforced",
    createdAt: "2024-05-01",
    updatedAt: "2024-12-10",
  },
  // Network Equipment
  {
    id: "ast-9",
    assetId: "AST-NET-001",
    name: "Core Switch - DC01",
    description: "Primary core switch for data center",
    assetTypeId: "at-5",
    assetTypeName: "Network Equipment",
    assetTypeCategory: "Hardware",
    status: "Active",
    criticality: "Critical",
    classification: "Internal",
    ownerId: "user-1",
    ownerName: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    departmentId: "dept-1",
    departmentName: "Information Technology",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: "Cisco",
    serialNumber: "CISCO-SW-2024-001",
    purchaseDate: "2024-01-10",
    purchaseCost: 15000,
    warrantyExpiry: "2029-01-10",
    lastAuditDate: "2024-12-01",
    nextAuditDate: "2025-03-01",
    ipAddress: "10.0.0.1",
    macAddress: "00:1A:2B:3C:4D:66",
    hostname: "core-sw-dc01",
    operatingSystem: "Cisco IOS",
    version: "17.3",
    licenseType: "Enterprise",
    licenseExpiry: "2029-01-10",
    associatedRisks: 6,
    associatedControls: 14,
    tags: ["Network", "Critical Infrastructure", "Core"],
    notes: "HA pair with core-sw-dc02",
    createdAt: "2024-01-10",
    updatedAt: "2024-12-15",
  },
  {
    id: "ast-10",
    assetId: "AST-NET-002",
    name: "Firewall - Primary",
    description: "Primary perimeter firewall",
    assetTypeId: "at-5",
    assetTypeName: "Network Equipment",
    assetTypeCategory: "Hardware",
    status: "Active",
    criticality: "Critical",
    classification: "Internal",
    ownerId: "user-2",
    ownerName: "John Smith",
    ownerEmail: "john.smith@company.com",
    departmentId: "dept-2",
    departmentName: "Information Security",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: "Palo Alto Networks",
    serialNumber: "PAN-FW-2024-001",
    purchaseDate: "2024-01-05",
    purchaseCost: 35000,
    warrantyExpiry: "2029-01-05",
    lastAuditDate: "2024-12-10",
    nextAuditDate: "2025-01-10",
    ipAddress: "10.0.0.254",
    macAddress: "00:1A:2B:3C:4D:67",
    hostname: "fw-primary",
    operatingSystem: "PAN-OS",
    version: "11.0",
    licenseType: "Enterprise",
    licenseExpiry: "2029-01-05",
    associatedRisks: 8,
    associatedControls: 18,
    tags: ["Security", "Network", "Critical Infrastructure", "Perimeter"],
    notes: "Active/Passive HA configuration",
    createdAt: "2024-01-05",
    updatedAt: "2024-12-18",
  },
  // Applications
  {
    id: "ast-11",
    assetId: "AST-APP-001",
    name: "ERP System - SAP S/4HANA",
    description: "Enterprise resource planning system",
    assetTypeId: "at-7",
    assetTypeName: "Application",
    assetTypeCategory: "Software",
    status: "Active",
    criticality: "Critical",
    classification: "Confidential",
    ownerId: "user-6",
    ownerName: "Thomas Brown",
    ownerEmail: "thomas.brown@company.com",
    departmentId: "dept-6",
    departmentName: "Operations",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: "SAP",
    serialNumber: null,
    purchaseDate: "2023-06-01",
    purchaseCost: 250000,
    warrantyExpiry: null,
    lastAuditDate: "2024-11-01",
    nextAuditDate: "2025-02-01",
    ipAddress: "10.0.1.110",
    macAddress: null,
    hostname: "erp-prod-01",
    operatingSystem: null,
    version: "2023",
    licenseType: "Enterprise",
    licenseExpiry: "2026-06-01",
    associatedRisks: 10,
    associatedControls: 22,
    tags: ["ERP", "Business Critical", "Financial Data", "Operations"],
    notes: "Core business system - requires change approval board review",
    createdAt: "2023-06-01",
    updatedAt: "2024-12-20",
  },
  {
    id: "ast-12",
    assetId: "AST-APP-002",
    name: "CRM System - Salesforce",
    description: "Customer relationship management platform",
    assetTypeId: "at-7",
    assetTypeName: "Application",
    assetTypeCategory: "Software",
    status: "Active",
    criticality: "High",
    classification: "Confidential",
    ownerId: "user-7",
    ownerName: "James Wilson",
    ownerEmail: "james.wilson@company.com",
    departmentId: "dept-8",
    departmentName: "Sales",
    locationId: "loc-1",
    locationName: "Headquarters",
    vendor: "Salesforce",
    serialNumber: null,
    purchaseDate: "2023-01-01",
    purchaseCost: 85000,
    warrantyExpiry: null,
    lastAuditDate: "2024-10-15",
    nextAuditDate: "2025-01-15",
    ipAddress: null,
    macAddress: null,
    hostname: null,
    operatingSystem: null,
    version: "Spring '24",
    licenseType: "Enterprise",
    licenseExpiry: "2025-12-31",
    associatedRisks: 5,
    associatedControls: 12,
    tags: ["CRM", "Customer Data", "Sales", "Cloud"],
    notes: "SSO integrated, 150 user licenses",
    createdAt: "2023-01-01",
    updatedAt: "2024-12-15",
  },
  {
    id: "ast-13",
    assetId: "AST-APP-003",
    name: "HRIS - Workday",
    description: "Human resource information system",
    assetTypeId: "at-7",
    assetTypeName: "Application",
    assetTypeCategory: "Software",
    status: "Active",
    criticality: "High",
    classification: "Restricted",
    ownerId: "user-4",
    ownerName: "Lisa Williams",
    ownerEmail: "lisa.williams@company.com",
    departmentId: "dept-4",
    departmentName: "Human Resources",
    locationId: "loc-1",
    locationName: "Headquarters",
    vendor: "Workday",
    serialNumber: null,
    purchaseDate: "2023-03-01",
    purchaseCost: 120000,
    warrantyExpiry: null,
    lastAuditDate: "2024-11-20",
    nextAuditDate: "2025-02-20",
    ipAddress: null,
    macAddress: null,
    hostname: null,
    operatingSystem: null,
    version: "2024 R2",
    licenseType: "Enterprise",
    licenseExpiry: "2026-03-01",
    associatedRisks: 6,
    associatedControls: 15,
    tags: ["HR", "Employee Data", "PII", "Cloud", "Payroll"],
    notes: "Contains all employee PII and payroll data",
    createdAt: "2023-03-01",
    updatedAt: "2024-12-18",
  },
  // Databases
  {
    id: "ast-14",
    assetId: "AST-DBS-001",
    name: "Customer Database",
    description: "Primary customer data database",
    assetTypeId: "at-8",
    assetTypeName: "Database",
    assetTypeCategory: "Software",
    status: "Active",
    criticality: "Critical",
    classification: "Restricted",
    ownerId: "user-1",
    ownerName: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    departmentId: "dept-1",
    departmentName: "Information Technology",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: "PostgreSQL",
    serialNumber: null,
    purchaseDate: null,
    purchaseCost: null,
    warrantyExpiry: null,
    lastAuditDate: "2024-12-01",
    nextAuditDate: "2025-03-01",
    ipAddress: "10.0.1.102",
    macAddress: null,
    hostname: "prod-db-01",
    operatingSystem: null,
    version: "15.4",
    licenseType: "Open Source",
    licenseExpiry: null,
    associatedRisks: 9,
    associatedControls: 16,
    tags: ["Database", "Customer Data", "PII", "Critical"],
    notes: "Daily backups, encrypted at rest",
    createdAt: "2024-01-20",
    updatedAt: "2024-12-20",
  },
  {
    id: "ast-15",
    assetId: "AST-DBS-002",
    name: "Financial Database",
    description: "Financial transactions and records database",
    assetTypeId: "at-8",
    assetTypeName: "Database",
    assetTypeCategory: "Software",
    status: "Active",
    criticality: "Critical",
    classification: "Restricted",
    ownerId: "user-3",
    ownerName: "David Miller",
    ownerEmail: "david.miller@company.com",
    departmentId: "dept-3",
    departmentName: "Finance",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: "Oracle",
    serialNumber: null,
    purchaseDate: "2023-01-01",
    purchaseCost: 75000,
    warrantyExpiry: null,
    lastAuditDate: "2024-11-15",
    nextAuditDate: "2025-02-15",
    ipAddress: "10.0.1.103",
    macAddress: null,
    hostname: "fin-db-01",
    operatingSystem: null,
    version: "19c",
    licenseType: "Enterprise",
    licenseExpiry: "2026-01-01",
    associatedRisks: 7,
    associatedControls: 18,
    tags: ["Database", "Financial Data", "SOX", "Critical"],
    notes: "SOX compliant, audit logging enabled",
    createdAt: "2023-01-01",
    updatedAt: "2024-12-15",
  },
  // Cloud Services
  {
    id: "ast-16",
    assetId: "AST-CLD-001",
    name: "AWS Production Account",
    description: "Primary AWS cloud infrastructure account",
    assetTypeId: "at-10",
    assetTypeName: "Cloud Service",
    assetTypeCategory: "Services",
    status: "Active",
    criticality: "Critical",
    classification: "Confidential",
    ownerId: "user-1",
    ownerName: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    departmentId: "dept-1",
    departmentName: "Information Technology",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: "Amazon Web Services",
    serialNumber: null,
    purchaseDate: "2022-01-01",
    purchaseCost: 180000,
    warrantyExpiry: null,
    lastAuditDate: "2024-12-15",
    nextAuditDate: "2025-01-15",
    ipAddress: null,
    macAddress: null,
    hostname: null,
    operatingSystem: null,
    version: null,
    licenseType: "Pay-as-you-go",
    licenseExpiry: null,
    associatedRisks: 12,
    associatedControls: 25,
    tags: ["Cloud", "AWS", "Infrastructure", "Critical"],
    notes: "Production workloads, us-east-1 and us-west-2 regions",
    createdAt: "2022-01-01",
    updatedAt: "2024-12-20",
  },
  {
    id: "ast-17",
    assetId: "AST-CLD-002",
    name: "Microsoft 365 Enterprise",
    description: "Microsoft 365 E5 subscription",
    assetTypeId: "at-10",
    assetTypeName: "Cloud Service",
    assetTypeCategory: "Services",
    status: "Active",
    criticality: "High",
    classification: "Confidential",
    ownerId: "user-1",
    ownerName: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    departmentId: "dept-1",
    departmentName: "Information Technology",
    locationId: "loc-1",
    locationName: "Headquarters",
    vendor: "Microsoft",
    serialNumber: null,
    purchaseDate: "2023-07-01",
    purchaseCost: 95000,
    warrantyExpiry: null,
    lastAuditDate: "2024-10-01",
    nextAuditDate: "2025-01-01",
    ipAddress: null,
    macAddress: null,
    hostname: null,
    operatingSystem: null,
    version: "E5",
    licenseType: "Subscription",
    licenseExpiry: "2025-07-01",
    associatedRisks: 4,
    associatedControls: 15,
    tags: ["Cloud", "Microsoft", "Email", "Productivity"],
    notes: "850 user licenses, includes Defender and Intune",
    createdAt: "2023-07-01",
    updatedAt: "2024-12-10",
  },
  // Data Assets
  {
    id: "ast-18",
    assetId: "AST-DAT-001",
    name: "Customer PII Repository",
    description: "Centralized repository for customer personally identifiable information",
    assetTypeId: "at-11",
    assetTypeName: "Personal Data",
    assetTypeCategory: "Data",
    status: "Active",
    criticality: "Critical",
    classification: "Restricted",
    ownerId: "user-12",
    ownerName: "Amanda White",
    ownerEmail: "amanda.white@company.com",
    departmentId: "dept-12",
    departmentName: "Compliance",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: null,
    serialNumber: null,
    purchaseDate: null,
    purchaseCost: null,
    warrantyExpiry: null,
    lastAuditDate: "2024-12-01",
    nextAuditDate: "2025-01-01",
    ipAddress: null,
    macAddress: null,
    hostname: null,
    operatingSystem: null,
    version: null,
    licenseType: null,
    licenseExpiry: null,
    associatedRisks: 15,
    associatedControls: 28,
    tags: ["PII", "Customer Data", "GDPR", "CCPA", "Critical"],
    notes: "Subject to GDPR, CCPA regulations - annual privacy impact assessment required",
    createdAt: "2024-01-01",
    updatedAt: "2024-12-20",
  },
  {
    id: "ast-19",
    assetId: "AST-DAT-002",
    name: "Financial Records Archive",
    description: "Historical financial records and transaction data",
    assetTypeId: "at-12",
    assetTypeName: "Financial Data",
    assetTypeCategory: "Data",
    status: "Active",
    criticality: "High",
    classification: "Restricted",
    ownerId: "user-3",
    ownerName: "David Miller",
    ownerEmail: "david.miller@company.com",
    departmentId: "dept-3",
    departmentName: "Finance",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: null,
    serialNumber: null,
    purchaseDate: null,
    purchaseCost: null,
    warrantyExpiry: null,
    lastAuditDate: "2024-11-01",
    nextAuditDate: "2025-02-01",
    ipAddress: null,
    macAddress: null,
    hostname: null,
    operatingSystem: null,
    version: null,
    licenseType: null,
    licenseExpiry: null,
    associatedRisks: 8,
    associatedControls: 20,
    tags: ["Financial", "SOX", "Audit", "Archive"],
    notes: "7-year retention policy, SOX compliant",
    createdAt: "2020-01-01",
    updatedAt: "2024-12-15",
  },
  // Facilities
  {
    id: "ast-20",
    assetId: "AST-FAC-001",
    name: "Corporate Headquarters",
    description: "Main corporate office building",
    assetTypeId: "at-14",
    assetTypeName: "Facility",
    assetTypeCategory: "Facilities",
    status: "Active",
    criticality: "High",
    classification: "Internal",
    ownerId: "user-6",
    ownerName: "Thomas Brown",
    ownerEmail: "thomas.brown@company.com",
    departmentId: "dept-6",
    departmentName: "Operations",
    locationId: "loc-1",
    locationName: "Headquarters",
    vendor: null,
    serialNumber: null,
    purchaseDate: "2018-01-01",
    purchaseCost: 15000000,
    warrantyExpiry: null,
    lastAuditDate: "2024-06-01",
    nextAuditDate: "2025-06-01",
    ipAddress: null,
    macAddress: null,
    hostname: null,
    operatingSystem: null,
    version: null,
    licenseType: null,
    licenseExpiry: null,
    associatedRisks: 5,
    associatedControls: 12,
    tags: ["Facility", "Office", "Primary Location"],
    notes: "24/7 security, access control system",
    createdAt: "2018-01-01",
    updatedAt: "2024-12-01",
  },
  // Mobile Devices
  {
    id: "ast-21",
    assetId: "AST-MOB-001",
    name: "Corporate iPhone - Executive",
    description: "iPhone 15 Pro for executives",
    assetTypeId: "at-4",
    assetTypeName: "Mobile Device",
    assetTypeCategory: "Hardware",
    status: "Active",
    criticality: "High",
    classification: "Confidential",
    ownerId: "user-10",
    ownerName: "Robert Chen",
    ownerEmail: "robert.chen@company.com",
    departmentId: "dept-6",
    departmentName: "Operations",
    locationId: "loc-1",
    locationName: "Headquarters",
    vendor: "Apple",
    serialNumber: "APPLE-IPH-2024-001",
    purchaseDate: "2024-10-01",
    purchaseCost: 1499,
    warrantyExpiry: "2026-10-01",
    lastAuditDate: "2024-12-01",
    nextAuditDate: "2025-03-01",
    ipAddress: null,
    macAddress: "00:1A:2B:3C:4D:70",
    hostname: null,
    operatingSystem: "iOS",
    version: "17.2",
    licenseType: null,
    licenseExpiry: null,
    associatedRisks: 3,
    associatedControls: 8,
    tags: ["Mobile", "Executive", "MDM"],
    notes: "MDM enrolled, remote wipe enabled",
    createdAt: "2024-10-01",
    updatedAt: "2024-12-15",
  },
  // Under Maintenance
  {
    id: "ast-22",
    assetId: "AST-SRV-004",
    name: "Development Server 02",
    description: "Secondary development environment server",
    assetTypeId: "at-1",
    assetTypeName: "Server",
    assetTypeCategory: "Hardware",
    status: "Under Maintenance",
    criticality: "Medium",
    classification: "Internal",
    ownerId: "user-8",
    ownerName: "Emily Brown",
    ownerEmail: "emily.brown@company.com",
    departmentId: "dept-9",
    departmentName: "Research & Development",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: "Dell Technologies",
    serialNumber: "DELL-SRV-2023-005",
    purchaseDate: "2023-06-01",
    purchaseCost: 18000,
    warrantyExpiry: "2026-06-01",
    lastAuditDate: "2024-09-15",
    nextAuditDate: "2025-03-15",
    ipAddress: "10.0.3.102",
    macAddress: "00:1A:2B:3C:4D:71",
    hostname: "dev-srv-02",
    operatingSystem: "Ubuntu Server",
    version: "22.04 LTS",
    licenseType: null,
    licenseExpiry: null,
    associatedRisks: 1,
    associatedControls: 4,
    tags: ["Development", "Non-Production"],
    notes: "Hardware upgrade in progress - expected completion 2024-12-30",
    createdAt: "2023-06-01",
    updatedAt: "2024-12-18",
  },
  // Retired
  {
    id: "ast-23",
    assetId: "AST-SRV-005",
    name: "Legacy Web Server",
    description: "Decommissioned legacy web server",
    assetTypeId: "at-1",
    assetTypeName: "Server",
    assetTypeCategory: "Hardware",
    status: "Retired",
    criticality: "Low",
    classification: "Internal",
    ownerId: "user-1",
    ownerName: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    departmentId: "dept-1",
    departmentName: "Information Technology",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: "HPE",
    serialNumber: "HPE-SRV-2019-001",
    purchaseDate: "2019-03-01",
    purchaseCost: 12000,
    warrantyExpiry: "2022-03-01",
    lastAuditDate: "2024-06-01",
    nextAuditDate: null,
    ipAddress: null,
    macAddress: "00:1A:2B:3C:4D:72",
    hostname: "legacy-web-01",
    operatingSystem: "CentOS",
    version: "7",
    licenseType: null,
    licenseExpiry: null,
    associatedRisks: 0,
    associatedControls: 0,
    tags: ["Retired", "Legacy"],
    notes: "Decommissioned 2024-06-15, awaiting secure disposal",
    createdAt: "2019-03-01",
    updatedAt: "2024-06-15",
  },
  // Pending Disposal
  {
    id: "ast-24",
    assetId: "AST-LAP-004",
    name: "Old Finance Laptop",
    description: "Replaced finance department laptop",
    assetTypeId: "at-3",
    assetTypeName: "Laptop",
    assetTypeCategory: "Hardware",
    status: "Pending Disposal",
    criticality: "Low",
    classification: "Confidential",
    ownerId: "user-3",
    ownerName: "David Miller",
    ownerEmail: "david.miller@company.com",
    departmentId: "dept-3",
    departmentName: "Finance",
    locationId: "loc-1",
    locationName: "Headquarters",
    vendor: "Dell Technologies",
    serialNumber: "DELL-LAP-2020-015",
    purchaseDate: "2020-04-01",
    purchaseCost: 1500,
    warrantyExpiry: "2023-04-01",
    lastAuditDate: "2024-11-01",
    nextAuditDate: null,
    ipAddress: null,
    macAddress: "00:1A:2B:3C:4D:73",
    hostname: null,
    operatingSystem: "Windows",
    version: "10 Pro",
    licenseType: "OEM",
    licenseExpiry: null,
    associatedRisks: 1,
    associatedControls: 2,
    tags: ["Disposal", "Secure Wipe Required"],
    notes: "Requires secure data wipe before disposal - scheduled for 2024-12-30",
    createdAt: "2020-04-01",
    updatedAt: "2024-12-10",
  },
  // Storage
  {
    id: "ast-25",
    assetId: "AST-STG-001",
    name: "Primary SAN Storage",
    description: "Primary storage area network for production systems",
    assetTypeId: "at-6",
    assetTypeName: "Storage",
    assetTypeCategory: "Hardware",
    status: "Active",
    criticality: "Critical",
    classification: "Confidential",
    ownerId: "user-1",
    ownerName: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    departmentId: "dept-1",
    departmentName: "Information Technology",
    locationId: "loc-3",
    locationName: "Primary Data Center",
    vendor: "NetApp",
    serialNumber: "NTAP-SAN-2024-001",
    purchaseDate: "2024-02-01",
    purchaseCost: 85000,
    warrantyExpiry: "2029-02-01",
    lastAuditDate: "2024-11-01",
    nextAuditDate: "2025-02-01",
    ipAddress: "10.0.1.50",
    macAddress: "00:1A:2B:3C:4D:74",
    hostname: "san-primary",
    operatingSystem: "ONTAP",
    version: "9.12",
    licenseType: "Enterprise",
    licenseExpiry: "2029-02-01",
    associatedRisks: 6,
    associatedControls: 14,
    tags: ["Storage", "SAN", "Critical Infrastructure"],
    notes: "500TB capacity, 85% utilized",
    createdAt: "2024-02-01",
    updatedAt: "2024-12-20",
  },
];

// Asset categories for filtering
export const assetCategories = ["Hardware", "Software", "Data", "People", "Services", "Facilities"] as const;

// Helper functions for assets
export function getAssetById(id: string): Asset | undefined {
  return assets.find((a) => a.id === id);
}

export function getAssetsByDepartment(departmentId: string): Asset[] {
  return assets.filter((a) => a.departmentId === departmentId);
}

export function getAssetsByType(assetTypeId: string): Asset[] {
  return assets.filter((a) => a.assetTypeId === assetTypeId);
}

export function getAssetsByStatus(status: AssetStatus): Asset[] {
  return assets.filter((a) => a.status === status);
}

export function getAssetStats() {
  const totalAssets = assets.length;
  const activeAssets = assets.filter((a) => a.status === "Active").length;
  const criticalAssets = assets.filter((a) => a.criticality === "Critical").length;
  const highRiskAssets = assets.filter((a) => a.associatedRisks >= 5).length;

  const byCategory = assetCategories.reduce((acc, cat) => {
    acc[cat] = assets.filter((a) => a.assetTypeCategory === cat).length;
    return acc;
  }, {} as Record<string, number>);

  const byStatus = {
    Active: assets.filter((a) => a.status === "Active").length,
    Inactive: assets.filter((a) => a.status === "Inactive").length,
    "Under Maintenance": assets.filter((a) => a.status === "Under Maintenance").length,
    Retired: assets.filter((a) => a.status === "Retired").length,
    "Pending Disposal": assets.filter((a) => a.status === "Pending Disposal").length,
  };

  const byCriticality = {
    Critical: assets.filter((a) => a.criticality === "Critical").length,
    High: assets.filter((a) => a.criticality === "High").length,
    Medium: assets.filter((a) => a.criticality === "Medium").length,
    Low: assets.filter((a) => a.criticality === "Low").length,
  };

  const byClassification = {
    Public: assets.filter((a) => a.classification === "Public").length,
    Internal: assets.filter((a) => a.classification === "Internal").length,
    Confidential: assets.filter((a) => a.classification === "Confidential").length,
    Restricted: assets.filter((a) => a.classification === "Restricted").length,
  };

  const totalValue = assets
    .filter((a) => a.purchaseCost !== null)
    .reduce((sum, a) => sum + (a.purchaseCost || 0), 0);

  const expiringLicenses = assets.filter((a) => {
    if (!a.licenseExpiry) return false;
    const expiry = new Date(a.licenseExpiry);
    const threeMonths = new Date();
    threeMonths.setMonth(threeMonths.getMonth() + 3);
    return expiry <= threeMonths;
  }).length;

  const expiringWarranties = assets.filter((a) => {
    if (!a.warrantyExpiry) return false;
    const expiry = new Date(a.warrantyExpiry);
    const threeMonths = new Date();
    threeMonths.setMonth(threeMonths.getMonth() + 3);
    return expiry <= threeMonths;
  }).length;

  return {
    totalAssets,
    activeAssets,
    criticalAssets,
    highRiskAssets,
    byCategory,
    byStatus,
    byCriticality,
    byClassification,
    totalValue,
    expiringLicenses,
    expiringWarranties,
  };
}

// ============================================
// ASSET CLASSIFICATION
// ============================================

export interface ClassificationScheme {
  id: string;
  name: string;
  description: string;
  type: "Data" | "Asset" | "Information" | "Custom";
  status: "Active" | "Draft" | "Archived";
  levels: ClassificationLevel[];
  applicableTo: string[];
  owner: string;
  lastReviewDate: string;
  nextReviewDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClassificationLevel {
  id: string;
  level: number;
  name: string;
  description: string;
  color: string;
  icon: string;
  handlingRequirements: string[];
  accessControls: string[];
  retentionPeriod: string;
  disposalMethod: string;
  encryptionRequired: boolean;
  dlpEnabled: boolean;
  examples: string[];
}

export interface ClassificationPolicy {
  id: string;
  name: string;
  description: string;
  schemeId: string;
  schemeName: string;
  status: "Active" | "Draft" | "Under Review" | "Archived";
  version: string;
  effectiveDate: string;
  reviewDate: string;
  owner: string;
  approvedBy: string | null;
  approvalDate: string | null;
  scope: string[];
  exceptions: number;
  createdAt: string;
  updatedAt: string;
}

export interface ClassificationActivity {
  id: string;
  assetId: string;
  assetName: string;
  action: "Classified" | "Reclassified" | "Reviewed" | "Declassified";
  previousLevel: string | null;
  newLevel: string;
  performedBy: string;
  reason: string;
  timestamp: string;
}

// Classification Schemes
export const classificationSchemes: ClassificationScheme[] = [
  {
    id: "cs-1",
    name: "Data Classification Scheme",
    description: "Standard data classification scheme for all organizational data assets",
    type: "Data",
    status: "Active",
    levels: [
      {
        id: "cl-1",
        level: 1,
        name: "Public",
        description: "Information that can be freely shared with the public without any restrictions",
        color: "green",
        icon: "Globe",
        handlingRequirements: [
          "No special handling required",
          "Can be published externally",
          "No approval needed for sharing",
        ],
        accessControls: ["No restrictions"],
        retentionPeriod: "As needed",
        disposalMethod: "Standard deletion",
        encryptionRequired: false,
        dlpEnabled: false,
        examples: ["Marketing materials", "Public website content", "Press releases", "Published reports"],
      },
      {
        id: "cl-2",
        level: 2,
        name: "Internal",
        description: "Information for internal use only, not intended for public disclosure",
        color: "blue",
        icon: "Building",
        handlingRequirements: [
          "Share only with employees and authorized contractors",
          "Do not publish externally without approval",
          "Use internal communication channels",
        ],
        accessControls: ["Employee authentication required", "Basic access logging"],
        retentionPeriod: "3 years",
        disposalMethod: "Secure deletion",
        encryptionRequired: false,
        dlpEnabled: false,
        examples: ["Internal policies", "Org charts", "Meeting notes", "Project documentation"],
      },
      {
        id: "cl-3",
        level: 3,
        name: "Confidential",
        description: "Sensitive business information requiring protection from unauthorized access",
        color: "orange",
        icon: "Lock",
        handlingRequirements: [
          "Need-to-know basis only",
          "Encryption required for email transmission",
          "Secure storage required",
          "Label documents appropriately",
        ],
        accessControls: ["Role-based access", "Access logging required", "MFA for remote access"],
        retentionPeriod: "7 years",
        disposalMethod: "Secure shredding/wiping",
        encryptionRequired: true,
        dlpEnabled: true,
        examples: ["Financial reports", "Strategic plans", "Vendor contracts", "Employee salaries"],
      },
      {
        id: "cl-4",
        level: 4,
        name: "Restricted",
        description: "Highly sensitive information with the strictest access controls",
        color: "red",
        icon: "ShieldAlert",
        handlingRequirements: [
          "Strict need-to-know with documented approval",
          "Encryption at rest and in transit mandatory",
          "No printing without authorization",
          "No external sharing under any circumstances",
          "Immediate incident reporting for breaches",
        ],
        accessControls: [
          "Explicit approval required",
          "Comprehensive audit logging",
          "MFA mandatory",
          "Regular access reviews",
        ],
        retentionPeriod: "10 years or regulatory requirement",
        disposalMethod: "Certified destruction",
        encryptionRequired: true,
        dlpEnabled: true,
        examples: ["PII", "PHI", "Payment card data", "Trade secrets", "M&A information"],
      },
    ],
    applicableTo: ["Data", "Documents", "Databases", "Applications"],
    owner: "John Smith",
    lastReviewDate: "2024-09-15",
    nextReviewDate: "2025-09-15",
    createdAt: "2023-01-01",
    updatedAt: "2024-09-15",
  },
  {
    id: "cs-2",
    name: "Asset Criticality Scheme",
    description: "Classification scheme for determining asset criticality based on business impact",
    type: "Asset",
    status: "Active",
    levels: [
      {
        id: "ac-1",
        level: 1,
        name: "Low",
        description: "Assets with minimal business impact if compromised or unavailable",
        color: "green",
        icon: "CircleMinus",
        handlingRequirements: [
          "Standard maintenance procedures",
          "Annual review",
        ],
        accessControls: ["Standard authentication"],
        retentionPeriod: "N/A",
        disposalMethod: "Standard disposal",
        encryptionRequired: false,
        dlpEnabled: false,
        examples: ["Test systems", "Development environments", "Non-critical tools"],
      },
      {
        id: "ac-2",
        level: 2,
        name: "Medium",
        description: "Assets with moderate business impact affecting departmental operations",
        color: "yellow",
        icon: "Circle",
        handlingRequirements: [
          "Regular maintenance and patching",
          "Semi-annual review",
          "Basic backup procedures",
        ],
        accessControls: ["Role-based access", "Activity logging"],
        retentionPeriod: "N/A",
        disposalMethod: "Secure disposal",
        encryptionRequired: false,
        dlpEnabled: false,
        examples: ["Departmental applications", "Team collaboration tools", "Secondary systems"],
      },
      {
        id: "ac-3",
        level: 3,
        name: "High",
        description: "Assets critical to business operations with significant impact if unavailable",
        color: "orange",
        icon: "CirclePlus",
        handlingRequirements: [
          "Priority maintenance and patching",
          "Quarterly review",
          "Regular backups",
          "Documented recovery procedures",
        ],
        accessControls: ["Enhanced access controls", "MFA", "Detailed audit logging"],
        retentionPeriod: "N/A",
        disposalMethod: "Certified destruction",
        encryptionRequired: true,
        dlpEnabled: false,
        examples: ["CRM systems", "HRIS", "Business applications", "Secondary data centers"],
      },
      {
        id: "ac-4",
        level: 4,
        name: "Critical",
        description: "Mission-critical assets essential for business continuity",
        color: "red",
        icon: "AlertTriangle",
        handlingRequirements: [
          "Immediate patching for critical vulnerabilities",
          "Monthly review",
          "Real-time monitoring",
          "Tested DR procedures",
          "24/7 support coverage",
        ],
        accessControls: [
          "Strict access controls",
          "MFA mandatory",
          "Privileged access management",
          "Continuous monitoring",
        ],
        retentionPeriod: "N/A",
        disposalMethod: "Certified destruction with verification",
        encryptionRequired: true,
        dlpEnabled: true,
        examples: ["ERP systems", "Production databases", "Core network infrastructure", "Primary data center"],
      },
    ],
    applicableTo: ["Hardware", "Software", "Services", "Facilities"],
    owner: "Sarah Johnson",
    lastReviewDate: "2024-10-01",
    nextReviewDate: "2025-10-01",
    createdAt: "2023-01-01",
    updatedAt: "2024-10-01",
  },
  {
    id: "cs-3",
    name: "Information Sensitivity Scheme",
    description: "Classification for information based on regulatory and compliance requirements",
    type: "Information",
    status: "Active",
    levels: [
      {
        id: "is-1",
        level: 1,
        name: "Unclassified",
        description: "General information with no sensitivity requirements",
        color: "gray",
        icon: "FileText",
        handlingRequirements: ["Standard handling"],
        accessControls: ["Basic authentication"],
        retentionPeriod: "As needed",
        disposalMethod: "Standard deletion",
        encryptionRequired: false,
        dlpEnabled: false,
        examples: ["General communications", "Public documents"],
      },
      {
        id: "is-2",
        level: 2,
        name: "Sensitive",
        description: "Information requiring protection under privacy regulations",
        color: "yellow",
        icon: "Eye",
        handlingRequirements: [
          "Privacy notice required",
          "Purpose limitation",
          "Data minimization",
        ],
        accessControls: ["Access controls", "Consent management"],
        retentionPeriod: "Per regulatory requirement",
        disposalMethod: "Secure deletion with verification",
        encryptionRequired: true,
        dlpEnabled: true,
        examples: ["Customer emails", "Contact information", "Preferences"],
      },
      {
        id: "is-3",
        level: 3,
        name: "Regulated",
        description: "Information subject to specific regulatory requirements (GDPR, HIPAA, PCI)",
        color: "red",
        icon: "Scale",
        handlingRequirements: [
          "Regulatory compliance mandatory",
          "Data subject rights support",
          "Breach notification procedures",
          "Regular audits",
        ],
        accessControls: [
          "Strict access controls",
          "Comprehensive audit trail",
          "Regular access reviews",
        ],
        retentionPeriod: "Per specific regulation",
        disposalMethod: "Certified destruction per regulation",
        encryptionRequired: true,
        dlpEnabled: true,
        examples: ["PII under GDPR", "PHI under HIPAA", "Cardholder data under PCI DSS"],
      },
    ],
    applicableTo: ["Personal Data", "Customer Data", "Healthcare Data", "Financial Data"],
    owner: "Amanda White",
    lastReviewDate: "2024-11-01",
    nextReviewDate: "2025-05-01",
    createdAt: "2023-06-01",
    updatedAt: "2024-11-01",
  },
];

// Classification Policies
export const classificationPolicies: ClassificationPolicy[] = [
  {
    id: "cp-1",
    name: "Data Classification Policy",
    description: "Establishes requirements for classifying and handling data based on sensitivity",
    schemeId: "cs-1",
    schemeName: "Data Classification Scheme",
    status: "Active",
    version: "2.1",
    effectiveDate: "2024-01-01",
    reviewDate: "2025-01-01",
    owner: "John Smith",
    approvedBy: "CISO",
    approvalDate: "2023-12-15",
    scope: ["All employees", "Contractors", "Third parties"],
    exceptions: 3,
    createdAt: "2023-01-01",
    updatedAt: "2024-06-15",
  },
  {
    id: "cp-2",
    name: "Asset Criticality Assessment Policy",
    description: "Defines procedures for assessing and assigning criticality levels to assets",
    schemeId: "cs-2",
    schemeName: "Asset Criticality Scheme",
    status: "Active",
    version: "1.3",
    effectiveDate: "2024-03-01",
    reviewDate: "2025-03-01",
    owner: "Sarah Johnson",
    approvedBy: "CIO",
    approvalDate: "2024-02-20",
    scope: ["IT Department", "Asset Owners", "Risk Management"],
    exceptions: 1,
    createdAt: "2023-06-01",
    updatedAt: "2024-08-01",
  },
  {
    id: "cp-3",
    name: "PII Handling Policy",
    description: "Specific requirements for handling personally identifiable information",
    schemeId: "cs-3",
    schemeName: "Information Sensitivity Scheme",
    status: "Active",
    version: "3.0",
    effectiveDate: "2024-05-01",
    reviewDate: "2024-11-01",
    owner: "Amanda White",
    approvedBy: "DPO",
    approvalDate: "2024-04-25",
    scope: ["All employees", "HR", "Customer Service", "Marketing"],
    exceptions: 0,
    createdAt: "2022-06-01",
    updatedAt: "2024-05-01",
  },
  {
    id: "cp-4",
    name: "Information Labeling Standard",
    description: "Standards for labeling and marking classified information",
    schemeId: "cs-1",
    schemeName: "Data Classification Scheme",
    status: "Active",
    version: "1.2",
    effectiveDate: "2024-02-01",
    reviewDate: "2025-02-01",
    owner: "John Smith",
    approvedBy: "CISO",
    approvalDate: "2024-01-20",
    scope: ["All employees", "Document creators"],
    exceptions: 2,
    createdAt: "2023-09-01",
    updatedAt: "2024-02-01",
  },
  {
    id: "cp-5",
    name: "Data Retention and Disposal Policy",
    description: "Requirements for retaining and securely disposing of classified data",
    schemeId: "cs-1",
    schemeName: "Data Classification Scheme",
    status: "Under Review",
    version: "2.0-draft",
    effectiveDate: "2024-01-01",
    reviewDate: "2024-12-31",
    owner: "Amanda White",
    approvedBy: null,
    approvalDate: null,
    scope: ["All employees", "IT Department", "Records Management"],
    exceptions: 0,
    createdAt: "2023-01-01",
    updatedAt: "2024-12-01",
  },
];

// Classification Activities (recent)
export const classificationActivities: ClassificationActivity[] = [
  {
    id: "ca-1",
    assetId: "ast-18",
    assetName: "Customer PII Repository",
    action: "Reviewed",
    previousLevel: "Restricted",
    newLevel: "Restricted",
    performedBy: "Amanda White",
    reason: "Annual classification review - no changes required",
    timestamp: "2024-12-20T14:30:00",
  },
  {
    id: "ca-2",
    assetId: "ast-12",
    assetName: "CRM System - Salesforce",
    action: "Reclassified",
    previousLevel: "Internal",
    newLevel: "Confidential",
    performedBy: "John Smith",
    reason: "Now contains sensitive customer financial data",
    timestamp: "2024-12-18T10:15:00",
  },
  {
    id: "ca-3",
    assetId: "ast-7",
    assetName: "Developer Laptop 01",
    action: "Classified",
    previousLevel: null,
    newLevel: "Internal",
    performedBy: "Sarah Johnson",
    reason: "Initial classification upon asset registration",
    timestamp: "2024-12-15T09:00:00",
  },
  {
    id: "ca-4",
    assetId: "ast-14",
    assetName: "Customer Database",
    action: "Reviewed",
    previousLevel: "Restricted",
    newLevel: "Restricted",
    performedBy: "Amanda White",
    reason: "Quarterly review for PCI compliance",
    timestamp: "2024-12-12T16:45:00",
  },
  {
    id: "ca-5",
    assetId: "ast-23",
    assetName: "Legacy Web Server",
    action: "Declassified",
    previousLevel: "Confidential",
    newLevel: "Internal",
    performedBy: "Sarah Johnson",
    reason: "Server decommissioned, data migrated to new system",
    timestamp: "2024-12-10T11:30:00",
  },
  {
    id: "ca-6",
    assetId: "ast-11",
    assetName: "ERP System - SAP S/4HANA",
    action: "Reviewed",
    previousLevel: "Confidential",
    newLevel: "Confidential",
    performedBy: "Thomas Brown",
    reason: "Annual SOX compliance review",
    timestamp: "2024-12-05T14:00:00",
  },
  {
    id: "ca-7",
    assetId: "ast-16",
    assetName: "AWS Production Account",
    action: "Reclassified",
    previousLevel: "Confidential",
    newLevel: "Restricted",
    performedBy: "John Smith",
    reason: "Upgraded due to new PCI workloads",
    timestamp: "2024-12-01T09:30:00",
  },
  {
    id: "ca-8",
    assetId: "ast-4",
    assetName: "Finance Workstation 01",
    action: "Classified",
    previousLevel: null,
    newLevel: "Confidential",
    performedBy: "David Miller",
    reason: "Initial classification for finance department asset",
    timestamp: "2024-11-28T10:00:00",
  },
];

// Helper functions for classification
export function getClassificationSchemeById(id: string): ClassificationScheme | undefined {
  return classificationSchemes.find((s) => s.id === id);
}

export function getClassificationStats() {
  const assetClassificationDistribution = {
    Public: assets.filter((a) => a.classification === "Public").length,
    Internal: assets.filter((a) => a.classification === "Internal").length,
    Confidential: assets.filter((a) => a.classification === "Confidential").length,
    Restricted: assets.filter((a) => a.classification === "Restricted").length,
  };

  const assetCriticalityDistribution = {
    Low: assets.filter((a) => a.criticality === "Low").length,
    Medium: assets.filter((a) => a.criticality === "Medium").length,
    High: assets.filter((a) => a.criticality === "High").length,
    Critical: assets.filter((a) => a.criticality === "Critical").length,
  };

  return {
    totalSchemes: classificationSchemes.length,
    activeSchemes: classificationSchemes.filter((s) => s.status === "Active").length,
    totalPolicies: classificationPolicies.length,
    activePolicies: classificationPolicies.filter((p) => p.status === "Active").length,
    policiesUnderReview: classificationPolicies.filter((p) => p.status === "Under Review").length,
    totalExceptions: classificationPolicies.reduce((sum, p) => sum + p.exceptions, 0),
    recentActivities: classificationActivities.length,
    assetClassificationDistribution,
    assetCriticalityDistribution,
    unclassifiedAssets: 0, // All assets are classified in our dummy data
  };
}

// ============================================================================
// ASSET SETTINGS DATA
// ============================================================================

export interface AssetSettingCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  settings: AssetSetting[];
}

export interface AssetSetting {
  id: string;
  key: string;
  name: string;
  description: string;
  type: "toggle" | "select" | "number" | "text" | "multiselect";
  value: string | number | boolean | string[];
  options?: { label: string; value: string }[];
  required: boolean;
  category: string;
}

export interface AssetCustomField {
  id: string;
  name: string;
  fieldKey: string;
  type: "text" | "number" | "date" | "select" | "multiselect" | "boolean" | "url" | "email";
  required: boolean;
  applicableTo: string[];
  options?: string[];
  placeholder?: string;
  helpText?: string;
  order: number;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AssetWorkflow {
  id: string;
  name: string;
  description: string;
  trigger: "creation" | "update" | "disposal" | "transfer" | "classification_change" | "status_change";
  enabled: boolean;
  steps: WorkflowStep[];
  notifications: boolean;
  approvalRequired: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowStep {
  id: string;
  order: number;
  name: string;
  type: "approval" | "notification" | "task" | "automation";
  assignee?: string;
  assigneeRole?: string;
  dueInDays?: number;
  condition?: string;
}

export interface AssetIntegration {
  id: string;
  name: string;
  type: "cmdb" | "itsm" | "siem" | "vulnerability_scanner" | "cloud_provider" | "endpoint_protection" | "backup";
  provider: string;
  status: "connected" | "disconnected" | "error" | "pending";
  lastSync: string | null;
  syncFrequency: string;
  assetsImported: number;
  enabled: boolean;
  config: {
    endpoint?: string;
    apiKeyConfigured: boolean;
    syncDirection: "import" | "export" | "bidirectional";
  };
}

export interface AssetNotificationRule {
  id: string;
  name: string;
  description: string;
  event: string;
  enabled: boolean;
  recipients: string[];
  recipientRoles: string[];
  channels: ("email" | "in_app" | "slack" | "teams")[];
  template: string;
  conditions: string[];
  createdAt: string;
}

export interface AssetRetentionPolicy {
  id: string;
  name: string;
  assetTypes: string[];
  retentionPeriod: number;
  retentionUnit: "days" | "months" | "years";
  action: "archive" | "delete" | "review" | "notify";
  enabled: boolean;
  lastRun: string | null;
  nextRun: string;
  assetsAffected: number;
}

// Asset Settings Categories and Settings
export const assetSettingsCategories: AssetSettingCategory[] = [
  {
    id: "cat-general",
    name: "General Settings",
    description: "Basic asset management configuration",
    icon: "Settings",
    settings: [
      {
        id: "set-1",
        key: "auto_generate_asset_id",
        name: "Auto-generate Asset IDs",
        description: "Automatically generate unique asset identifiers",
        type: "toggle",
        value: true,
        required: false,
        category: "cat-general",
      },
      {
        id: "set-2",
        key: "asset_id_prefix",
        name: "Asset ID Prefix",
        description: "Prefix for auto-generated asset IDs",
        type: "text",
        value: "AST",
        required: true,
        category: "cat-general",
      },
      {
        id: "set-3",
        key: "asset_id_length",
        name: "Asset ID Number Length",
        description: "Number of digits in asset ID (e.g., AST0001)",
        type: "number",
        value: 4,
        required: true,
        category: "cat-general",
      },
      {
        id: "set-4",
        key: "default_status",
        name: "Default Asset Status",
        description: "Status assigned to newly created assets",
        type: "select",
        value: "Active",
        options: [
          { label: "Active", value: "Active" },
          { label: "Inactive", value: "Inactive" },
          { label: "Pending Approval", value: "Pending Approval" },
        ],
        required: true,
        category: "cat-general",
      },
      {
        id: "set-5",
        key: "require_owner",
        name: "Require Asset Owner",
        description: "Make asset owner a required field",
        type: "toggle",
        value: true,
        required: false,
        category: "cat-general",
      },
      {
        id: "set-6",
        key: "require_department",
        name: "Require Department",
        description: "Make department a required field",
        type: "toggle",
        value: true,
        required: false,
        category: "cat-general",
      },
    ],
  },
  {
    id: "cat-classification",
    name: "Classification Settings",
    description: "Data classification and sensitivity configuration",
    icon: "Shield",
    settings: [
      {
        id: "set-7",
        key: "require_classification",
        name: "Require Classification",
        description: "Make data classification mandatory for all assets",
        type: "toggle",
        value: true,
        required: false,
        category: "cat-classification",
      },
      {
        id: "set-8",
        key: "default_classification",
        name: "Default Classification",
        description: "Default classification for new assets",
        type: "select",
        value: "Internal",
        options: [
          { label: "Public", value: "Public" },
          { label: "Internal", value: "Internal" },
          { label: "Confidential", value: "Confidential" },
          { label: "Restricted", value: "Restricted" },
        ],
        required: true,
        category: "cat-classification",
      },
      {
        id: "set-9",
        key: "classification_review_period",
        name: "Classification Review Period",
        description: "Days between mandatory classification reviews",
        type: "number",
        value: 365,
        required: true,
        category: "cat-classification",
      },
      {
        id: "set-10",
        key: "require_criticality",
        name: "Require Criticality Rating",
        description: "Make criticality rating mandatory",
        type: "toggle",
        value: true,
        required: false,
        category: "cat-classification",
      },
      {
        id: "set-11",
        key: "auto_inherit_classification",
        name: "Auto-inherit Classification",
        description: "Child assets inherit parent classification by default",
        type: "toggle",
        value: false,
        required: false,
        category: "cat-classification",
      },
    ],
  },
  {
    id: "cat-lifecycle",
    name: "Lifecycle Settings",
    description: "Asset lifecycle and disposal configuration",
    icon: "RefreshCw",
    settings: [
      {
        id: "set-12",
        key: "enable_lifecycle_tracking",
        name: "Enable Lifecycle Tracking",
        description: "Track asset lifecycle stages and transitions",
        type: "toggle",
        value: true,
        required: false,
        category: "cat-lifecycle",
      },
      {
        id: "set-13",
        key: "warranty_expiry_alert_days",
        name: "Warranty Expiry Alert",
        description: "Days before warranty expiry to send alert",
        type: "number",
        value: 30,
        required: true,
        category: "cat-lifecycle",
      },
      {
        id: "set-14",
        key: "maintenance_reminder_days",
        name: "Maintenance Reminder",
        description: "Days before scheduled maintenance to send reminder",
        type: "number",
        value: 7,
        required: true,
        category: "cat-lifecycle",
      },
      {
        id: "set-15",
        key: "disposal_approval_required",
        name: "Require Disposal Approval",
        description: "Require manager approval for asset disposal",
        type: "toggle",
        value: true,
        required: false,
        category: "cat-lifecycle",
      },
      {
        id: "set-16",
        key: "disposal_methods",
        name: "Allowed Disposal Methods",
        description: "Approved methods for asset disposal",
        type: "multiselect",
        value: ["Secure Wipe", "Physical Destruction", "Donation", "Resale", "Recycling"],
        options: [
          { label: "Secure Wipe", value: "Secure Wipe" },
          { label: "Physical Destruction", value: "Physical Destruction" },
          { label: "Donation", value: "Donation" },
          { label: "Resale", value: "Resale" },
          { label: "Recycling", value: "Recycling" },
          { label: "Return to Vendor", value: "Return to Vendor" },
        ],
        required: true,
        category: "cat-lifecycle",
      },
    ],
  },
  {
    id: "cat-audit",
    name: "Audit & Compliance",
    description: "Audit trail and compliance settings",
    icon: "ClipboardCheck",
    settings: [
      {
        id: "set-17",
        key: "enable_audit_trail",
        name: "Enable Audit Trail",
        description: "Track all changes to asset records",
        type: "toggle",
        value: true,
        required: false,
        category: "cat-audit",
      },
      {
        id: "set-18",
        key: "audit_retention_days",
        name: "Audit Log Retention",
        description: "Days to retain audit log entries",
        type: "number",
        value: 2555,
        required: true,
        category: "cat-audit",
      },
      {
        id: "set-19",
        key: "require_change_reason",
        name: "Require Change Reason",
        description: "Require reason when modifying asset records",
        type: "toggle",
        value: true,
        required: false,
        category: "cat-audit",
      },
      {
        id: "set-20",
        key: "compliance_frameworks",
        name: "Compliance Frameworks",
        description: "Frameworks to track for asset compliance",
        type: "multiselect",
        value: ["ISO 27001", "SOC 2", "PCI DSS"],
        options: [
          { label: "ISO 27001", value: "ISO 27001" },
          { label: "SOC 2", value: "SOC 2" },
          { label: "PCI DSS", value: "PCI DSS" },
          { label: "HIPAA", value: "HIPAA" },
          { label: "GDPR", value: "GDPR" },
          { label: "NIST CSF", value: "NIST CSF" },
        ],
        required: false,
        category: "cat-audit",
      },
    ],
  },
  {
    id: "cat-discovery",
    name: "Asset Discovery",
    description: "Automatic asset discovery settings",
    icon: "Search",
    settings: [
      {
        id: "set-21",
        key: "enable_auto_discovery",
        name: "Enable Auto-Discovery",
        description: "Automatically discover assets on the network",
        type: "toggle",
        value: true,
        required: false,
        category: "cat-discovery",
      },
      {
        id: "set-22",
        key: "discovery_frequency",
        name: "Discovery Frequency",
        description: "How often to run asset discovery",
        type: "select",
        value: "daily",
        options: [
          { label: "Hourly", value: "hourly" },
          { label: "Daily", value: "daily" },
          { label: "Weekly", value: "weekly" },
          { label: "Monthly", value: "monthly" },
        ],
        required: true,
        category: "cat-discovery",
      },
      {
        id: "set-23",
        key: "auto_create_discovered",
        name: "Auto-Create Discovered Assets",
        description: "Automatically create records for discovered assets",
        type: "toggle",
        value: false,
        required: false,
        category: "cat-discovery",
      },
      {
        id: "set-24",
        key: "discovery_subnets",
        name: "Discovery Subnets",
        description: "Network subnets to scan for assets",
        type: "text",
        value: "10.0.0.0/8, 192.168.0.0/16",
        required: false,
        category: "cat-discovery",
      },
    ],
  },
];

// Custom Fields
export const assetCustomFields: AssetCustomField[] = [
  {
    id: "cf-1",
    name: "Business Unit",
    fieldKey: "business_unit",
    type: "select",
    required: true,
    applicableTo: ["Hardware", "Software", "Data", "Services"],
    options: ["Corporate", "Engineering", "Sales", "Marketing", "Finance", "HR", "Operations"],
    placeholder: "Select business unit",
    helpText: "The business unit that owns or uses this asset",
    order: 1,
    enabled: true,
    createdAt: "2024-01-15T10:00:00",
    updatedAt: "2024-06-01T14:30:00",
  },
  {
    id: "cf-2",
    name: "Cost Center",
    fieldKey: "cost_center",
    type: "text",
    required: true,
    applicableTo: ["Hardware", "Software", "Services"],
    placeholder: "e.g., CC-1001",
    helpText: "Cost center code for financial tracking",
    order: 2,
    enabled: true,
    createdAt: "2024-01-15T10:00:00",
    updatedAt: "2024-06-01T14:30:00",
  },
  {
    id: "cf-3",
    name: "Contract End Date",
    fieldKey: "contract_end_date",
    type: "date",
    required: false,
    applicableTo: ["Software", "Services"],
    helpText: "End date of the service or license contract",
    order: 3,
    enabled: true,
    createdAt: "2024-02-10T09:00:00",
    updatedAt: "2024-06-15T11:00:00",
  },
  {
    id: "cf-4",
    name: "Compliance Required",
    fieldKey: "compliance_required",
    type: "multiselect",
    required: false,
    applicableTo: ["Hardware", "Software", "Data", "Services"],
    options: ["PCI DSS", "HIPAA", "SOC 2", "ISO 27001", "GDPR"],
    helpText: "Compliance frameworks applicable to this asset",
    order: 4,
    enabled: true,
    createdAt: "2024-02-20T08:00:00",
    updatedAt: "2024-07-01T16:00:00",
  },
  {
    id: "cf-5",
    name: "Data Residency",
    fieldKey: "data_residency",
    type: "select",
    required: false,
    applicableTo: ["Data", "Software", "Services"],
    options: ["US", "EU", "APAC", "Global", "On-Premise"],
    placeholder: "Select data residency",
    helpText: "Geographic location where data is stored",
    order: 5,
    enabled: true,
    createdAt: "2024-03-01T10:00:00",
    updatedAt: "2024-07-10T09:00:00",
  },
  {
    id: "cf-6",
    name: "Support Contact",
    fieldKey: "support_contact",
    type: "email",
    required: false,
    applicableTo: ["Hardware", "Software", "Services"],
    placeholder: "support@vendor.com",
    helpText: "Primary support contact email",
    order: 6,
    enabled: true,
    createdAt: "2024-03-15T14:00:00",
    updatedAt: "2024-07-20T10:00:00",
  },
  {
    id: "cf-7",
    name: "Documentation URL",
    fieldKey: "documentation_url",
    type: "url",
    required: false,
    applicableTo: ["Software", "Services"],
    placeholder: "https://docs.example.com",
    helpText: "Link to asset documentation",
    order: 7,
    enabled: true,
    createdAt: "2024-04-01T11:00:00",
    updatedAt: "2024-08-01T15:00:00",
  },
  {
    id: "cf-8",
    name: "License Count",
    fieldKey: "license_count",
    type: "number",
    required: false,
    applicableTo: ["Software"],
    placeholder: "Number of licenses",
    helpText: "Total number of licenses purchased",
    order: 8,
    enabled: true,
    createdAt: "2024-04-10T09:00:00",
    updatedAt: "2024-08-15T12:00:00",
  },
  {
    id: "cf-9",
    name: "Encryption Enabled",
    fieldKey: "encryption_enabled",
    type: "boolean",
    required: false,
    applicableTo: ["Hardware", "Data"],
    helpText: "Whether encryption is enabled on this asset",
    order: 9,
    enabled: true,
    createdAt: "2024-05-01T10:00:00",
    updatedAt: "2024-09-01T14:00:00",
  },
  {
    id: "cf-10",
    name: "Backup Frequency",
    fieldKey: "backup_frequency",
    type: "select",
    required: false,
    applicableTo: ["Hardware", "Data", "Software"],
    options: ["Real-time", "Hourly", "Daily", "Weekly", "Monthly", "None"],
    placeholder: "Select backup frequency",
    helpText: "How often this asset is backed up",
    order: 10,
    enabled: false,
    createdAt: "2024-05-15T08:00:00",
    updatedAt: "2024-09-10T11:00:00",
  },
];

// Workflows
export const assetWorkflows: AssetWorkflow[] = [
  {
    id: "wf-1",
    name: "New Asset Onboarding",
    description: "Workflow for onboarding new assets into the inventory",
    trigger: "creation",
    enabled: true,
    steps: [
      { id: "step-1", order: 1, name: "IT Review", type: "approval", assigneeRole: "IT Manager", dueInDays: 2 },
      { id: "step-2", order: 2, name: "Security Classification", type: "task", assigneeRole: "Security Team", dueInDays: 3 },
      { id: "step-3", order: 3, name: "Owner Notification", type: "notification", assigneeRole: "Asset Owner" },
      { id: "step-4", order: 4, name: "Add to Monitoring", type: "automation", condition: "asset.type === 'Hardware'" },
    ],
    notifications: true,
    approvalRequired: true,
    createdAt: "2024-01-10T09:00:00",
    updatedAt: "2024-08-15T14:00:00",
  },
  {
    id: "wf-2",
    name: "Asset Disposal",
    description: "Secure disposal process for decommissioned assets",
    trigger: "disposal",
    enabled: true,
    steps: [
      { id: "step-5", order: 1, name: "Data Backup Verification", type: "task", assigneeRole: "IT Team", dueInDays: 1 },
      { id: "step-6", order: 2, name: "Manager Approval", type: "approval", assigneeRole: "Department Manager", dueInDays: 3 },
      { id: "step-7", order: 3, name: "Security Clearance", type: "approval", assigneeRole: "Security Officer", dueInDays: 2, condition: "asset.classification !== 'Public'" },
      { id: "step-8", order: 4, name: "Data Wipe Certificate", type: "task", assigneeRole: "IT Team", dueInDays: 5 },
      { id: "step-9", order: 5, name: "Finance Notification", type: "notification", assigneeRole: "Finance Team" },
    ],
    notifications: true,
    approvalRequired: true,
    createdAt: "2024-02-01T10:00:00",
    updatedAt: "2024-09-01T11:00:00",
  },
  {
    id: "wf-3",
    name: "Asset Transfer",
    description: "Process for transferring assets between departments or owners",
    trigger: "transfer",
    enabled: true,
    steps: [
      { id: "step-10", order: 1, name: "Current Owner Approval", type: "approval", assigneeRole: "Current Owner", dueInDays: 2 },
      { id: "step-11", order: 2, name: "New Owner Acceptance", type: "approval", assigneeRole: "New Owner", dueInDays: 3 },
      { id: "step-12", order: 3, name: "Update Records", type: "automation" },
      { id: "step-13", order: 4, name: "Stakeholder Notification", type: "notification", assigneeRole: "IT Team" },
    ],
    notifications: true,
    approvalRequired: true,
    createdAt: "2024-03-15T14:00:00",
    updatedAt: "2024-09-10T16:00:00",
  },
  {
    id: "wf-4",
    name: "Classification Change Review",
    description: "Review process when asset classification is modified",
    trigger: "classification_change",
    enabled: true,
    steps: [
      { id: "step-14", order: 1, name: "Security Review", type: "approval", assigneeRole: "Security Team", dueInDays: 2 },
      { id: "step-15", order: 2, name: "Update Access Controls", type: "task", assigneeRole: "IT Team", dueInDays: 1 },
      { id: "step-16", order: 3, name: "Compliance Check", type: "task", assigneeRole: "Compliance Team", dueInDays: 3, condition: "newClassification === 'Restricted' || newClassification === 'Confidential'" },
    ],
    notifications: true,
    approvalRequired: true,
    createdAt: "2024-04-01T09:00:00",
    updatedAt: "2024-10-01T10:00:00",
  },
  {
    id: "wf-5",
    name: "Maintenance Tracking",
    description: "Track and notify about scheduled maintenance",
    trigger: "status_change",
    enabled: false,
    steps: [
      { id: "step-17", order: 1, name: "Schedule Maintenance Window", type: "task", assigneeRole: "IT Team", dueInDays: 7 },
      { id: "step-18", order: 2, name: "User Notification", type: "notification", assigneeRole: "Asset Users" },
    ],
    notifications: true,
    approvalRequired: false,
    createdAt: "2024-05-01T11:00:00",
    updatedAt: "2024-10-15T09:00:00",
  },
];

// Integrations
export const assetIntegrations: AssetIntegration[] = [
  {
    id: "int-1",
    name: "ServiceNow CMDB",
    type: "cmdb",
    provider: "ServiceNow",
    status: "connected",
    lastSync: "2024-12-20T08:00:00",
    syncFrequency: "Every 6 hours",
    assetsImported: 1250,
    enabled: true,
    config: { endpoint: "https://company.service-now.com", apiKeyConfigured: true, syncDirection: "bidirectional" },
  },
  {
    id: "int-2",
    name: "Qualys Vulnerability Scanner",
    type: "vulnerability_scanner",
    provider: "Qualys",
    status: "connected",
    lastSync: "2024-12-20T06:00:00",
    syncFrequency: "Daily",
    assetsImported: 890,
    enabled: true,
    config: { endpoint: "https://qualysapi.qualys.com", apiKeyConfigured: true, syncDirection: "import" },
  },
  {
    id: "int-3",
    name: "AWS Asset Inventory",
    type: "cloud_provider",
    provider: "Amazon Web Services",
    status: "connected",
    lastSync: "2024-12-20T07:30:00",
    syncFrequency: "Every 4 hours",
    assetsImported: 456,
    enabled: true,
    config: { endpoint: "AWS Config", apiKeyConfigured: true, syncDirection: "import" },
  },
  {
    id: "int-4",
    name: "Jira Service Management",
    type: "itsm",
    provider: "Atlassian",
    status: "disconnected",
    lastSync: "2024-12-15T10:00:00",
    syncFrequency: "Every 2 hours",
    assetsImported: 0,
    enabled: false,
    config: { endpoint: "https://company.atlassian.net", apiKeyConfigured: true, syncDirection: "bidirectional" },
  },
  {
    id: "int-5",
    name: "Splunk SIEM",
    type: "siem",
    provider: "Splunk",
    status: "connected",
    lastSync: "2024-12-20T09:00:00",
    syncFrequency: "Real-time",
    assetsImported: 0,
    enabled: true,
    config: { endpoint: "https://splunk.company.com:8089", apiKeyConfigured: true, syncDirection: "export" },
  },
  {
    id: "int-6",
    name: "Azure Asset Discovery",
    type: "cloud_provider",
    provider: "Microsoft Azure",
    status: "error",
    lastSync: "2024-12-18T14:00:00",
    syncFrequency: "Every 4 hours",
    assetsImported: 234,
    enabled: true,
    config: { endpoint: "Azure Resource Graph", apiKeyConfigured: true, syncDirection: "import" },
  },
  {
    id: "int-7",
    name: "CrowdStrike Endpoint",
    type: "endpoint_protection",
    provider: "CrowdStrike",
    status: "pending",
    lastSync: null,
    syncFrequency: "Hourly",
    assetsImported: 0,
    enabled: false,
    config: { endpoint: "https://api.crowdstrike.com", apiKeyConfigured: false, syncDirection: "import" },
  },
  {
    id: "int-8",
    name: "Veeam Backup",
    type: "backup",
    provider: "Veeam",
    status: "connected",
    lastSync: "2024-12-20T05:00:00",
    syncFrequency: "Daily",
    assetsImported: 180,
    enabled: true,
    config: { endpoint: "https://veeam.company.local", apiKeyConfigured: true, syncDirection: "import" },
  },
];

// Notification Rules
export const assetNotificationRules: AssetNotificationRule[] = [
  {
    id: "notif-1",
    name: "Warranty Expiry Alert",
    description: "Notify when asset warranty is about to expire",
    event: "warranty_expiring",
    enabled: true,
    recipients: [],
    recipientRoles: ["Asset Owner", "IT Manager"],
    channels: ["email", "in_app"],
    template: "warranty_expiry",
    conditions: ["daysUntilExpiry <= 30"],
    createdAt: "2024-01-15T10:00:00",
  },
  {
    id: "notif-2",
    name: "New Asset Created",
    description: "Notify IT team when a new asset is added",
    event: "asset_created",
    enabled: true,
    recipients: ["it-team@company.com"],
    recipientRoles: ["IT Team"],
    channels: ["email", "slack"],
    template: "new_asset",
    conditions: [],
    createdAt: "2024-01-20T09:00:00",
  },
  {
    id: "notif-3",
    name: "High-Value Asset Modified",
    description: "Alert security when critical assets are modified",
    event: "asset_updated",
    enabled: true,
    recipients: ["security@company.com"],
    recipientRoles: ["Security Team"],
    channels: ["email", "in_app", "teams"],
    template: "asset_modified",
    conditions: ["asset.criticality === 'Critical'", "asset.value > 50000"],
    createdAt: "2024-02-01T14:00:00",
  },
  {
    id: "notif-4",
    name: "Classification Change",
    description: "Notify compliance team of classification changes",
    event: "classification_changed",
    enabled: true,
    recipients: [],
    recipientRoles: ["Compliance Team", "Security Team"],
    channels: ["email", "in_app"],
    template: "classification_change",
    conditions: ["newClassification !== oldClassification"],
    createdAt: "2024-02-15T11:00:00",
  },
  {
    id: "notif-5",
    name: "Asset Disposal Initiated",
    description: "Notify stakeholders when disposal process starts",
    event: "disposal_initiated",
    enabled: true,
    recipients: [],
    recipientRoles: ["Asset Owner", "Department Manager", "Finance Team"],
    channels: ["email", "in_app"],
    template: "disposal_initiated",
    conditions: [],
    createdAt: "2024-03-01T10:00:00",
  },
  {
    id: "notif-6",
    name: "License Expiry Warning",
    description: "Warn about expiring software licenses",
    event: "license_expiring",
    enabled: true,
    recipients: ["procurement@company.com"],
    recipientRoles: ["IT Manager", "Procurement"],
    channels: ["email"],
    template: "license_expiry",
    conditions: ["daysUntilExpiry <= 60"],
    createdAt: "2024-03-15T09:00:00",
  },
  {
    id: "notif-7",
    name: "Maintenance Due",
    description: "Reminder for scheduled maintenance",
    event: "maintenance_due",
    enabled: false,
    recipients: [],
    recipientRoles: ["IT Team"],
    channels: ["in_app"],
    template: "maintenance_due",
    conditions: ["daysUntilMaintenance <= 7"],
    createdAt: "2024-04-01T08:00:00",
  },
  {
    id: "notif-8",
    name: "Integration Sync Failed",
    description: "Alert when integration sync fails",
    event: "integration_error",
    enabled: true,
    recipients: ["it-admin@company.com"],
    recipientRoles: ["System Admin"],
    channels: ["email", "slack", "in_app"],
    template: "integration_error",
    conditions: [],
    createdAt: "2024-04-15T12:00:00",
  },
];

// Retention Policies
export const assetRetentionPolicies: AssetRetentionPolicy[] = [
  {
    id: "ret-1",
    name: "Retired Hardware Retention",
    assetTypes: ["Hardware"],
    retentionPeriod: 3,
    retentionUnit: "years",
    action: "archive",
    enabled: true,
    lastRun: "2024-12-01T00:00:00",
    nextRun: "2025-01-01T00:00:00",
    assetsAffected: 45,
  },
  {
    id: "ret-2",
    name: "Software License Records",
    assetTypes: ["Software"],
    retentionPeriod: 7,
    retentionUnit: "years",
    action: "archive",
    enabled: true,
    lastRun: "2024-12-01T00:00:00",
    nextRun: "2025-01-01T00:00:00",
    assetsAffected: 120,
  },
  {
    id: "ret-3",
    name: "Expired Service Contracts",
    assetTypes: ["Services"],
    retentionPeriod: 5,
    retentionUnit: "years",
    action: "review",
    enabled: true,
    lastRun: "2024-11-15T00:00:00",
    nextRun: "2025-02-15T00:00:00",
    assetsAffected: 28,
  },
  {
    id: "ret-4",
    name: "Data Asset Cleanup",
    assetTypes: ["Data"],
    retentionPeriod: 90,
    retentionUnit: "days",
    action: "notify",
    enabled: false,
    lastRun: null,
    nextRun: "2025-01-15T00:00:00",
    assetsAffected: 0,
  },
  {
    id: "ret-5",
    name: "Facility Records Archive",
    assetTypes: ["Facilities"],
    retentionPeriod: 10,
    retentionUnit: "years",
    action: "archive",
    enabled: true,
    lastRun: "2024-06-01T00:00:00",
    nextRun: "2025-06-01T00:00:00",
    assetsAffected: 15,
  },
];

// Helper functions for asset settings
export function getAssetSettingsByCategory(categoryId: string): AssetSetting[] {
  const category = assetSettingsCategories.find((c) => c.id === categoryId);
  return category?.settings || [];
}

export function getAssetSettingsStats() {
  const totalSettings = assetSettingsCategories.reduce((sum, cat) => sum + cat.settings.length, 0);
  const enabledToggles = assetSettingsCategories.reduce(
    (sum, cat) => sum + cat.settings.filter((s) => s.type === "toggle" && s.value === true).length,
    0
  );

  return {
    totalCategories: assetSettingsCategories.length,
    totalSettings,
    customFields: assetCustomFields.length,
    enabledCustomFields: assetCustomFields.filter((f) => f.enabled).length,
    workflows: assetWorkflows.length,
    enabledWorkflows: assetWorkflows.filter((w) => w.enabled).length,
    integrations: assetIntegrations.length,
    connectedIntegrations: assetIntegrations.filter((i) => i.status === "connected").length,
    notificationRules: assetNotificationRules.length,
    enabledNotifications: assetNotificationRules.filter((n) => n.enabled).length,
    retentionPolicies: assetRetentionPolicies.length,
    enabledRetentionPolicies: assetRetentionPolicies.filter((p) => p.enabled).length,
  };
}

// ============================================================================
// ASSET REPORTS DATA
// ============================================================================

export interface AssetReportTemplate {
  id: string;
  name: string;
  description: string;
  category: "inventory" | "compliance" | "financial" | "lifecycle" | "security" | "custom";
  type: "summary" | "detailed" | "trend" | "comparison" | "audit";
  icon: string;
  fields: string[];
  filters: string[];
  chartTypes: string[];
  popular: boolean;
  lastGenerated: string | null;
  generationCount: number;
}

export interface AssetScheduledReport {
  id: string;
  templateId: string;
  templateName: string;
  name: string;
  frequency: "daily" | "weekly" | "monthly" | "quarterly";
  nextRun: string;
  lastRun: string | null;
  recipients: string[];
  format: "pdf" | "excel" | "csv";
  enabled: boolean;
  createdBy: string;
  createdAt: string;
}

export interface AssetGeneratedReport {
  id: string;
  templateId: string;
  templateName: string;
  name: string;
  generatedAt: string;
  generatedBy: string;
  format: "pdf" | "excel" | "csv";
  size: string;
  status: "completed" | "processing" | "failed";
  downloadUrl: string | null;
  expiresAt: string;
  filters: Record<string, string>;
}

export interface AssetTrendData {
  month: string;
  totalAssets: number;
  activeAssets: number;
  newAssets: number;
  retiredAssets: number;
  totalValue: number;
}

export interface AssetCostData {
  category: string;
  purchaseCost: number;
  maintenanceCost: number;
  licenseCost: number;
  totalCost: number;
  assetCount: number;
}

// Report Templates
export const assetReportTemplates: AssetReportTemplate[] = [
  {
    id: "rpt-1",
    name: "Asset Inventory Summary",
    description: "Complete overview of all assets with counts by category, status, and location",
    category: "inventory",
    type: "summary",
    icon: "LayoutDashboard",
    fields: ["Asset ID", "Name", "Category", "Status", "Location", "Owner"],
    filters: ["Category", "Status", "Department", "Location"],
    chartTypes: ["pie", "bar"],
    popular: true,
    lastGenerated: "2024-12-20T10:30:00",
    generationCount: 156,
  },
  {
    id: "rpt-2",
    name: "Asset Compliance Report",
    description: "Detailed compliance status of assets against regulatory frameworks",
    category: "compliance",
    type: "detailed",
    icon: "Shield",
    fields: ["Asset ID", "Name", "Classification", "Compliance Status", "Last Audit", "Next Audit"],
    filters: ["Framework", "Compliance Status", "Classification"],
    chartTypes: ["bar", "gauge"],
    popular: true,
    lastGenerated: "2024-12-19T14:00:00",
    generationCount: 89,
  },
  {
    id: "rpt-3",
    name: "Asset Financial Summary",
    description: "Financial overview including purchase costs, depreciation, and maintenance expenses",
    category: "financial",
    type: "summary",
    icon: "DollarSign",
    fields: ["Asset ID", "Name", "Purchase Cost", "Current Value", "Depreciation", "Maintenance Cost"],
    filters: ["Category", "Department", "Date Range"],
    chartTypes: ["bar", "line", "pie"],
    popular: true,
    lastGenerated: "2024-12-18T09:15:00",
    generationCount: 124,
  },
  {
    id: "rpt-4",
    name: "Asset Lifecycle Report",
    description: "Track assets through their lifecycle stages from acquisition to disposal",
    category: "lifecycle",
    type: "trend",
    icon: "RefreshCw",
    fields: ["Asset ID", "Name", "Purchase Date", "Age", "Status", "Expected EOL"],
    filters: ["Status", "Age Range", "Category"],
    chartTypes: ["line", "bar"],
    popular: false,
    lastGenerated: "2024-12-15T11:00:00",
    generationCount: 67,
  },
  {
    id: "rpt-5",
    name: "Security Classification Report",
    description: "Assets grouped by security classification with handling requirements",
    category: "security",
    type: "detailed",
    icon: "Lock",
    fields: ["Asset ID", "Name", "Classification", "Criticality", "Encryption", "Access Level"],
    filters: ["Classification", "Criticality", "Department"],
    chartTypes: ["pie", "bar"],
    popular: true,
    lastGenerated: "2024-12-20T08:00:00",
    generationCount: 98,
  },
  {
    id: "rpt-6",
    name: "Asset Trend Analysis",
    description: "Historical trends of asset inventory, acquisitions, and retirements",
    category: "inventory",
    type: "trend",
    icon: "TrendingUp",
    fields: ["Month", "Total Assets", "New Assets", "Retired Assets", "Net Change"],
    filters: ["Date Range", "Category"],
    chartTypes: ["line", "area"],
    popular: false,
    lastGenerated: "2024-12-17T16:30:00",
    generationCount: 45,
  },
  {
    id: "rpt-7",
    name: "Warranty Expiration Report",
    description: "Assets with upcoming or expired warranties requiring attention",
    category: "lifecycle",
    type: "detailed",
    icon: "Calendar",
    fields: ["Asset ID", "Name", "Warranty Start", "Warranty End", "Days Remaining", "Vendor"],
    filters: ["Expiry Range", "Vendor", "Category"],
    chartTypes: ["bar", "timeline"],
    popular: false,
    lastGenerated: "2024-12-16T10:00:00",
    generationCount: 78,
  },
  {
    id: "rpt-8",
    name: "Department Asset Comparison",
    description: "Compare asset distribution and costs across departments",
    category: "financial",
    type: "comparison",
    icon: "GitCompare",
    fields: ["Department", "Asset Count", "Total Value", "Avg Age", "Compliance %"],
    filters: ["Departments", "Category"],
    chartTypes: ["bar", "radar"],
    popular: false,
    lastGenerated: "2024-12-14T13:45:00",
    generationCount: 34,
  },
  {
    id: "rpt-9",
    name: "Asset Audit Trail",
    description: "Complete audit history of asset changes and activities",
    category: "compliance",
    type: "audit",
    icon: "FileText",
    fields: ["Asset ID", "Action", "Changed By", "Changed At", "Old Value", "New Value"],
    filters: ["Asset", "Action Type", "Date Range", "User"],
    chartTypes: ["timeline"],
    popular: false,
    lastGenerated: "2024-12-19T17:00:00",
    generationCount: 56,
  },
  {
    id: "rpt-10",
    name: "License Utilization Report",
    description: "Software license usage and compliance status",
    category: "compliance",
    type: "detailed",
    icon: "Key",
    fields: ["Software", "Total Licenses", "Used", "Available", "Compliance", "Cost"],
    filters: ["Vendor", "Compliance Status"],
    chartTypes: ["bar", "gauge"],
    popular: true,
    lastGenerated: "2024-12-20T07:30:00",
    generationCount: 112,
  },
];

// Asset Scheduled Reports
export const assetScheduledReports: AssetScheduledReport[] = [
  {
    id: "sch-1",
    templateId: "rpt-1",
    templateName: "Asset Inventory Summary",
    name: "Weekly Inventory Report",
    frequency: "weekly",
    nextRun: "2024-12-23T08:00:00",
    lastRun: "2024-12-16T08:00:00",
    recipients: ["it-team@company.com", "management@company.com"],
    format: "pdf",
    enabled: true,
    createdBy: "Sarah Johnson",
    createdAt: "2024-01-15T10:00:00",
  },
  {
    id: "sch-2",
    templateId: "rpt-2",
    templateName: "Asset Compliance Report",
    name: "Monthly Compliance Review",
    frequency: "monthly",
    nextRun: "2025-01-01T09:00:00",
    lastRun: "2024-12-01T09:00:00",
    recipients: ["compliance@company.com", "security@company.com"],
    format: "pdf",
    enabled: true,
    createdBy: "Amanda White",
    createdAt: "2024-02-01T14:00:00",
  },
  {
    id: "sch-3",
    templateId: "rpt-3",
    templateName: "Asset Financial Summary",
    name: "Quarterly Financial Report",
    frequency: "quarterly",
    nextRun: "2025-01-01T10:00:00",
    lastRun: "2024-10-01T10:00:00",
    recipients: ["finance@company.com", "cfo@company.com"],
    format: "excel",
    enabled: true,
    createdBy: "David Miller",
    createdAt: "2024-01-01T08:00:00",
  },
  {
    id: "sch-4",
    templateId: "rpt-7",
    templateName: "Warranty Expiration Report",
    name: "Daily Warranty Check",
    frequency: "daily",
    nextRun: "2024-12-23T06:00:00",
    lastRun: "2024-12-22T06:00:00",
    recipients: ["it-ops@company.com"],
    format: "csv",
    enabled: true,
    createdBy: "John Smith",
    createdAt: "2024-03-15T11:00:00",
  },
  {
    id: "sch-5",
    templateId: "rpt-5",
    templateName: "Security Classification Report",
    name: "Weekly Security Review",
    frequency: "weekly",
    nextRun: "2024-12-27T07:00:00",
    lastRun: "2024-12-20T07:00:00",
    recipients: ["security@company.com", "ciso@company.com"],
    format: "pdf",
    enabled: true,
    createdBy: "Thomas Brown",
    createdAt: "2024-04-01T09:00:00",
  },
  {
    id: "sch-6",
    templateId: "rpt-10",
    templateName: "License Utilization Report",
    name: "Monthly License Audit",
    frequency: "monthly",
    nextRun: "2025-01-01T08:00:00",
    lastRun: "2024-12-01T08:00:00",
    recipients: ["it-manager@company.com", "procurement@company.com"],
    format: "excel",
    enabled: false,
    createdBy: "Lisa Williams",
    createdAt: "2024-05-01T10:00:00",
  },
];

// Asset Generated Reports (History)
export const assetGeneratedReports: AssetGeneratedReport[] = [
  {
    id: "gen-1",
    templateId: "rpt-1",
    templateName: "Asset Inventory Summary",
    name: "Asset Inventory Summary - Dec 2024",
    generatedAt: "2024-12-20T10:30:00",
    generatedBy: "Sarah Johnson",
    format: "pdf",
    size: "2.4 MB",
    status: "completed",
    downloadUrl: "/reports/asset-inventory-dec-2024.pdf",
    expiresAt: "2025-01-20T10:30:00",
    filters: { category: "All", status: "All" },
  },
  {
    id: "gen-2",
    templateId: "rpt-5",
    templateName: "Security Classification Report",
    name: "Security Classification - Q4 2024",
    generatedAt: "2024-12-20T08:00:00",
    generatedBy: "Thomas Brown",
    format: "pdf",
    size: "1.8 MB",
    status: "completed",
    downloadUrl: "/reports/security-classification-q4-2024.pdf",
    expiresAt: "2025-01-20T08:00:00",
    filters: { classification: "All", criticality: "High,Critical" },
  },
  {
    id: "gen-3",
    templateId: "rpt-2",
    templateName: "Asset Compliance Report",
    name: "ISO 27001 Compliance Report",
    generatedAt: "2024-12-19T14:00:00",
    generatedBy: "Amanda White",
    format: "pdf",
    size: "3.1 MB",
    status: "completed",
    downloadUrl: "/reports/iso27001-compliance-dec-2024.pdf",
    expiresAt: "2025-01-19T14:00:00",
    filters: { framework: "ISO 27001" },
  },
  {
    id: "gen-4",
    templateId: "rpt-3",
    templateName: "Asset Financial Summary",
    name: "Financial Summary - Dec 2024",
    generatedAt: "2024-12-18T09:15:00",
    generatedBy: "David Miller",
    format: "excel",
    size: "856 KB",
    status: "completed",
    downloadUrl: "/reports/financial-summary-dec-2024.xlsx",
    expiresAt: "2025-01-18T09:15:00",
    filters: { department: "All" },
  },
  {
    id: "gen-5",
    templateId: "rpt-6",
    templateName: "Asset Trend Analysis",
    name: "Asset Trends - 2024 YTD",
    generatedAt: "2024-12-17T16:30:00",
    generatedBy: "John Smith",
    format: "pdf",
    size: "1.2 MB",
    status: "completed",
    downloadUrl: "/reports/asset-trends-2024.pdf",
    expiresAt: "2025-01-17T16:30:00",
    filters: { dateRange: "2024-01-01 to 2024-12-17" },
  },
  {
    id: "gen-6",
    templateId: "rpt-7",
    templateName: "Warranty Expiration Report",
    name: "Expiring Warranties - Next 90 Days",
    generatedAt: "2024-12-16T10:00:00",
    generatedBy: "Sarah Johnson",
    format: "csv",
    size: "124 KB",
    status: "completed",
    downloadUrl: "/reports/warranty-expiry-90days.csv",
    expiresAt: "2025-01-16T10:00:00",
    filters: { expiryRange: "90 days" },
  },
  {
    id: "gen-7",
    templateId: "rpt-10",
    templateName: "License Utilization Report",
    name: "Software License Audit - Dec 2024",
    generatedAt: "2024-12-20T07:30:00",
    generatedBy: "Lisa Williams",
    format: "excel",
    size: "432 KB",
    status: "completed",
    downloadUrl: "/reports/license-audit-dec-2024.xlsx",
    expiresAt: "2025-01-20T07:30:00",
    filters: { vendor: "All" },
  },
  {
    id: "gen-8",
    templateId: "rpt-1",
    templateName: "Asset Inventory Summary",
    name: "Hardware Inventory Export",
    generatedAt: "2024-12-22T09:00:00",
    generatedBy: "System",
    format: "csv",
    size: "0 KB",
    status: "processing",
    downloadUrl: null,
    expiresAt: "2025-01-22T09:00:00",
    filters: { category: "Hardware" },
  },
];

// Asset Trend Data (12 months)
export const assetTrendData: AssetTrendData[] = [
  { month: "Jan 2024", totalAssets: 180, activeAssets: 165, newAssets: 8, retiredAssets: 3, totalValue: 425000 },
  { month: "Feb 2024", totalAssets: 185, activeAssets: 170, newAssets: 7, retiredAssets: 2, totalValue: 445000 },
  { month: "Mar 2024", totalAssets: 192, activeAssets: 176, newAssets: 10, retiredAssets: 3, totalValue: 478000 },
  { month: "Apr 2024", totalAssets: 198, activeAssets: 182, newAssets: 9, retiredAssets: 3, totalValue: 502000 },
  { month: "May 2024", totalAssets: 205, activeAssets: 188, newAssets: 11, retiredAssets: 4, totalValue: 535000 },
  { month: "Jun 2024", totalAssets: 210, activeAssets: 192, newAssets: 8, retiredAssets: 3, totalValue: 558000 },
  { month: "Jul 2024", totalAssets: 215, activeAssets: 196, newAssets: 7, retiredAssets: 2, totalValue: 572000 },
  { month: "Aug 2024", totalAssets: 220, activeAssets: 200, newAssets: 9, retiredAssets: 4, totalValue: 598000 },
  { month: "Sep 2024", totalAssets: 228, activeAssets: 207, newAssets: 12, retiredAssets: 4, totalValue: 632000 },
  { month: "Oct 2024", totalAssets: 235, activeAssets: 213, newAssets: 10, retiredAssets: 3, totalValue: 665000 },
  { month: "Nov 2024", totalAssets: 242, activeAssets: 219, newAssets: 9, retiredAssets: 2, totalValue: 695000 },
  { month: "Dec 2024", totalAssets: 250, activeAssets: 225, newAssets: 11, retiredAssets: 3, totalValue: 728000 },
];

// Asset Cost Data by Category
export const assetCostData: AssetCostData[] = [
  { category: "Servers", purchaseCost: 185000, maintenanceCost: 24000, licenseCost: 0, totalCost: 209000, assetCount: 8 },
  { category: "Workstations", purchaseCost: 45000, maintenanceCost: 5000, licenseCost: 0, totalCost: 50000, assetCount: 15 },
  { category: "Laptops", purchaseCost: 72000, maintenanceCost: 8000, licenseCost: 0, totalCost: 80000, assetCount: 25 },
  { category: "Network Equipment", purchaseCost: 95000, maintenanceCost: 12000, licenseCost: 0, totalCost: 107000, assetCount: 12 },
  { category: "Software", purchaseCost: 0, maintenanceCost: 15000, licenseCost: 125000, totalCost: 140000, assetCount: 45 },
  { category: "Cloud Services", purchaseCost: 0, maintenanceCost: 0, licenseCost: 85000, totalCost: 85000, assetCount: 18 },
  { category: "Storage", purchaseCost: 120000, maintenanceCost: 18000, licenseCost: 8000, totalCost: 146000, assetCount: 6 },
  { category: "Mobile Devices", purchaseCost: 28000, maintenanceCost: 3000, licenseCost: 0, totalCost: 31000, assetCount: 20 },
];

// Helper functions for asset reports
export function getAssetReportTemplateById(id: string): AssetReportTemplate | undefined {
  return assetReportTemplates.find((r) => r.id === id);
}

export function getAssetReportsByCategory(category: AssetReportTemplate["category"]): AssetReportTemplate[] {
  return assetReportTemplates.filter((r) => r.category === category);
}

export function getAssetReportsStats() {
  return {
    totalTemplates: assetReportTemplates.length,
    popularTemplates: assetReportTemplates.filter((t) => t.popular).length,
    scheduledReports: assetScheduledReports.length,
    activeSchedules: assetScheduledReports.filter((s) => s.enabled).length,
    generatedReports: assetGeneratedReports.length,
    completedReports: assetGeneratedReports.filter((r) => r.status === "completed").length,
    processingReports: assetGeneratedReports.filter((r) => r.status === "processing").length,
    totalGenerations: assetReportTemplates.reduce((sum, t) => sum + t.generationCount, 0),
  };
}

// ==================== RISK MANAGEMENT DATA ====================

export type RiskSeverity = "Critical" | "High" | "Medium" | "Low";
export type RiskStatus = "Open" | "In Progress" | "Mitigated" | "Accepted" | "Closed";
export type RiskResponseType = "Mitigate" | "Transfer" | "Accept" | "Avoid";
export type RiskType = "Strategic" | "Operational" | "Financial" | "Compliance" | "Cyber" | "Reputational";

export interface Risk {
  id: string;
  riskId: string;
  name: string;
  description: string;
  category: string;
  categoryCode: string;
  type: RiskType;
  severity: RiskSeverity;
  likelihood: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  inherentRiskScore: number;
  residualRiskScore: number;
  status: RiskStatus;
  responseType: RiskResponseType;
  owner: string;
  ownerEmail: string;
  department: string;
  relatedProcesses: string[];
  relatedAssets: string[];
  threats: string[];
  vulnerabilities: string[];
  controls: string[];
  dueDate: string | null;
  lastAssessment: string;
  nextAssessment: string;
  createdAt: string;
  updatedAt: string;
}

export interface RiskTrendData {
  month: string;
  totalRisks: number;
  criticalRisks: number;
  highRisks: number;
  mediumRisks: number;
  lowRisks: number;
  mitigatedRisks: number;
  newRisks: number;
}

export interface RiskHeatMapCell {
  likelihood: number;
  impact: number;
  count: number;
  risks: string[];
}

export interface RiskActivity {
  id: string;
  riskId: string;
  riskName: string;
  action: "created" | "updated" | "assessed" | "mitigated" | "escalated" | "closed" | "reopened";
  description: string;
  user: string;
  timestamp: string;
}

export interface RiskByCategory {
  category: string;
  categoryCode: string;
  total: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
}

export interface RiskByDepartment {
  department: string;
  departmentCode: string;
  total: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
  mitigated: number;
}

// Risk Register Data
export const risks: Risk[] = [
  {
    id: "risk-1",
    riskId: "RSK-001",
    name: "Ransomware Attack on Critical Systems",
    description: "Risk of ransomware encrypting critical business systems and data, leading to operational disruption and potential data loss",
    category: "Cyber Risk",
    categoryCode: "CYB",
    type: "Cyber",
    severity: "Critical",
    likelihood: 4,
    impact: 5,
    inherentRiskScore: 20,
    residualRiskScore: 12,
    status: "In Progress",
    responseType: "Mitigate",
    owner: "John Smith",
    ownerEmail: "john.smith@company.com",
    department: "Information Security",
    relatedProcesses: ["IT Operations", "Data Backup", "Incident Response"],
    relatedAssets: ["Servers", "Databases", "Workstations"],
    threats: ["Ransomware Attack", "Phishing Attack"],
    vulnerabilities: ["Unpatched Software", "Weak Password Policy"],
    controls: ["Endpoint Protection", "Email Filtering", "Backup & Recovery", "Security Awareness Training"],
    dueDate: "2025-01-31",
    lastAssessment: "2024-12-15",
    nextAssessment: "2025-03-15",
    createdAt: "2024-01-15",
    updatedAt: "2024-12-20",
  },
  {
    id: "risk-2",
    riskId: "RSK-002",
    name: "Data Breach - Customer PII",
    description: "Unauthorized access to customer personally identifiable information resulting in regulatory fines and reputational damage",
    category: "Compliance Risk",
    categoryCode: "COM",
    type: "Compliance",
    severity: "Critical",
    likelihood: 3,
    impact: 5,
    inherentRiskScore: 15,
    residualRiskScore: 9,
    status: "In Progress",
    responseType: "Mitigate",
    owner: "Amanda White",
    ownerEmail: "amanda.white@company.com",
    department: "Compliance",
    relatedProcesses: ["Customer Data Processing", "Access Management"],
    relatedAssets: ["Customer Database", "CRM System"],
    threats: ["Data Exfiltration by Insider", "Credential Theft"],
    vulnerabilities: ["Excessive Privileges", "Missing MFA"],
    controls: ["Access Control", "Data Encryption", "DLP", "Audit Logging"],
    dueDate: "2025-02-28",
    lastAssessment: "2024-12-10",
    nextAssessment: "2025-03-10",
    createdAt: "2024-02-01",
    updatedAt: "2024-12-18",
  },
  {
    id: "risk-3",
    riskId: "RSK-003",
    name: "Third-Party Vendor Security Breach",
    description: "Security compromise through third-party vendor or supplier leading to supply chain attack",
    category: "Vendor/Third Party Risk",
    categoryCode: "VEN",
    type: "Operational",
    severity: "High",
    likelihood: 3,
    impact: 4,
    inherentRiskScore: 12,
    residualRiskScore: 8,
    status: "In Progress",
    responseType: "Mitigate",
    owner: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    department: "Information Technology",
    relatedProcesses: ["Vendor Management", "Procurement"],
    relatedAssets: ["Cloud Services", "SaaS Applications"],
    threats: ["Supply Chain Attack"],
    vulnerabilities: ["Insecure API"],
    controls: ["Vendor Security Assessment", "Contract Security Requirements", "Third-Party Monitoring"],
    dueDate: "2025-03-15",
    lastAssessment: "2024-11-20",
    nextAssessment: "2025-02-20",
    createdAt: "2024-03-01",
    updatedAt: "2024-12-15",
  },
  {
    id: "risk-4",
    riskId: "RSK-004",
    name: "Business Email Compromise",
    description: "Executive email fraud leading to unauthorized financial transactions or data disclosure",
    category: "Cyber Risk",
    categoryCode: "CYB",
    type: "Cyber",
    severity: "High",
    likelihood: 4,
    impact: 4,
    inherentRiskScore: 16,
    residualRiskScore: 8,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "David Miller",
    ownerEmail: "david.miller@company.com",
    department: "Finance",
    relatedProcesses: ["Payment Processing", "Financial Approvals"],
    relatedAssets: ["Email System", "Financial Systems"],
    threats: ["Business Email Compromise", "Phishing Attack"],
    vulnerabilities: ["Missing MFA"],
    controls: ["Email Authentication", "Payment Verification Process", "Security Awareness Training"],
    dueDate: null,
    lastAssessment: "2024-12-01",
    nextAssessment: "2025-03-01",
    createdAt: "2024-01-20",
    updatedAt: "2024-12-10",
  },
  {
    id: "risk-5",
    riskId: "RSK-005",
    name: "Regulatory Non-Compliance - GDPR",
    description: "Failure to comply with GDPR requirements resulting in regulatory fines and enforcement actions",
    category: "Regulatory Risk",
    categoryCode: "REG",
    type: "Compliance",
    severity: "High",
    likelihood: 2,
    impact: 5,
    inherentRiskScore: 10,
    residualRiskScore: 6,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "Michael Chen",
    ownerEmail: "michael.chen@company.com",
    department: "Legal",
    relatedProcesses: ["Data Processing", "Consent Management", "Data Subject Requests"],
    relatedAssets: ["Customer Database", "Marketing Systems"],
    threats: [],
    vulnerabilities: [],
    controls: ["Privacy Policy", "Consent Management", "DSR Process", "Data Mapping"],
    dueDate: null,
    lastAssessment: "2024-12-05",
    nextAssessment: "2025-06-05",
    createdAt: "2024-02-15",
    updatedAt: "2024-12-08",
  },
  {
    id: "risk-6",
    riskId: "RSK-006",
    name: "Critical System Downtime",
    description: "Extended downtime of critical business systems affecting operations and revenue",
    category: "Technology Risk",
    categoryCode: "TEC",
    type: "Operational",
    severity: "High",
    likelihood: 3,
    impact: 4,
    inherentRiskScore: 12,
    residualRiskScore: 6,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    department: "Information Technology",
    relatedProcesses: ["IT Operations", "Business Continuity"],
    relatedAssets: ["Production Servers", "Databases", "Network Infrastructure"],
    threats: ["DDoS Attack", "Power Outage", "Technical Failure"],
    vulnerabilities: [],
    controls: ["High Availability", "Disaster Recovery", "Backup Systems", "Monitoring"],
    dueDate: null,
    lastAssessment: "2024-11-15",
    nextAssessment: "2025-02-15",
    createdAt: "2024-01-10",
    updatedAt: "2024-12-05",
  },
  {
    id: "risk-7",
    riskId: "RSK-007",
    name: "Insider Data Theft",
    description: "Malicious or negligent employee actions resulting in theft or exposure of sensitive data",
    category: "Insider Threat",
    categoryCode: "OPR",
    type: "Operational",
    severity: "High",
    likelihood: 2,
    impact: 4,
    inherentRiskScore: 8,
    residualRiskScore: 4,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "Lisa Williams",
    ownerEmail: "lisa.williams@company.com",
    department: "Human Resources",
    relatedProcesses: ["Employee Offboarding", "Access Management"],
    relatedAssets: ["All Data Assets"],
    threats: ["Data Exfiltration by Insider"],
    vulnerabilities: ["Excessive Privileges"],
    controls: ["DLP", "Access Reviews", "Background Checks", "Exit Interviews"],
    dueDate: null,
    lastAssessment: "2024-12-01",
    nextAssessment: "2025-03-01",
    createdAt: "2024-03-10",
    updatedAt: "2024-12-12",
  },
  {
    id: "risk-8",
    riskId: "RSK-008",
    name: "Cloud Misconfiguration",
    description: "Security misconfigurations in cloud environments exposing data or systems",
    category: "Cyber Risk",
    categoryCode: "CYB",
    type: "Cyber",
    severity: "Medium",
    likelihood: 3,
    impact: 3,
    inherentRiskScore: 9,
    residualRiskScore: 6,
    status: "In Progress",
    responseType: "Mitigate",
    owner: "John Smith",
    ownerEmail: "john.smith@company.com",
    department: "Information Security",
    relatedProcesses: ["Cloud Operations", "Change Management"],
    relatedAssets: ["AWS Infrastructure", "Azure Services"],
    threats: ["Misconfiguration"],
    vulnerabilities: ["Configuration Issues"],
    controls: ["Cloud Security Posture Management", "Infrastructure as Code", "Configuration Audits"],
    dueDate: "2025-01-15",
    lastAssessment: "2024-12-10",
    nextAssessment: "2025-03-10",
    createdAt: "2024-04-01",
    updatedAt: "2024-12-18",
  },
  {
    id: "risk-9",
    riskId: "RSK-009",
    name: "Phishing Attack Success",
    description: "Successful phishing attack resulting in credential compromise or malware infection",
    category: "Cyber Risk",
    categoryCode: "CYB",
    type: "Cyber",
    severity: "Medium",
    likelihood: 4,
    impact: 3,
    inherentRiskScore: 12,
    residualRiskScore: 6,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "John Smith",
    ownerEmail: "john.smith@company.com",
    department: "Information Security",
    relatedProcesses: ["Email Security", "User Awareness"],
    relatedAssets: ["Email System", "User Workstations"],
    threats: ["Phishing Attack"],
    vulnerabilities: ["Weak Password Policy"],
    controls: ["Email Filtering", "Phishing Simulation", "Security Awareness Training", "MFA"],
    dueDate: null,
    lastAssessment: "2024-12-18",
    nextAssessment: "2025-03-18",
    createdAt: "2024-02-20",
    updatedAt: "2024-12-20",
  },
  {
    id: "risk-10",
    riskId: "RSK-010",
    name: "Physical Security Breach",
    description: "Unauthorized physical access to facilities resulting in theft or sabotage",
    category: "Physical Security Risk",
    categoryCode: "PHY",
    type: "Operational",
    severity: "Medium",
    likelihood: 2,
    impact: 3,
    inherentRiskScore: 6,
    residualRiskScore: 3,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "Thomas Brown",
    ownerEmail: "thomas.brown@company.com",
    department: "Operations",
    relatedProcesses: ["Physical Security", "Visitor Management"],
    relatedAssets: ["Data Center", "Office Facilities"],
    threats: ["Physical Intrusion"],
    vulnerabilities: [],
    controls: ["Access Control Systems", "CCTV", "Security Guards", "Visitor Management"],
    dueDate: null,
    lastAssessment: "2024-11-01",
    nextAssessment: "2025-02-01",
    createdAt: "2024-01-25",
    updatedAt: "2024-11-20",
  },
  {
    id: "risk-11",
    riskId: "RSK-011",
    name: "Key Person Dependency",
    description: "Over-reliance on specific individuals for critical business functions",
    category: "Human Resources Risk",
    categoryCode: "HRM",
    type: "Operational",
    severity: "Medium",
    likelihood: 3,
    impact: 3,
    inherentRiskScore: 9,
    residualRiskScore: 6,
    status: "Open",
    responseType: "Mitigate",
    owner: "Lisa Williams",
    ownerEmail: "lisa.williams@company.com",
    department: "Human Resources",
    relatedProcesses: ["Succession Planning", "Knowledge Management"],
    relatedAssets: [],
    threats: [],
    vulnerabilities: [],
    controls: ["Cross-Training", "Documentation", "Succession Planning"],
    dueDate: "2025-04-30",
    lastAssessment: "2024-10-15",
    nextAssessment: "2025-01-15",
    createdAt: "2024-05-01",
    updatedAt: "2024-12-01",
  },
  {
    id: "risk-12",
    riskId: "RSK-012",
    name: "API Security Vulnerabilities",
    description: "Exploitable vulnerabilities in APIs exposing sensitive data or functionality",
    category: "Cyber Risk",
    categoryCode: "CYB",
    type: "Cyber",
    severity: "High",
    likelihood: 3,
    impact: 4,
    inherentRiskScore: 12,
    residualRiskScore: 8,
    status: "In Progress",
    responseType: "Mitigate",
    owner: "Emily Brown",
    ownerEmail: "emily.brown@company.com",
    department: "Research & Development",
    relatedProcesses: ["API Development", "Security Testing"],
    relatedAssets: ["API Gateway", "Backend Services"],
    threats: ["API Abuse"],
    vulnerabilities: ["Insecure API"],
    controls: ["API Security Testing", "Rate Limiting", "Authentication", "Input Validation"],
    dueDate: "2025-02-15",
    lastAssessment: "2024-12-05",
    nextAssessment: "2025-03-05",
    createdAt: "2024-06-01",
    updatedAt: "2024-12-15",
  },
  {
    id: "risk-13",
    riskId: "RSK-013",
    name: "Data Center Disaster",
    description: "Natural disaster or catastrophic event affecting primary data center operations",
    category: "Business Continuity Risk",
    categoryCode: "BCP",
    type: "Operational",
    severity: "Critical",
    likelihood: 1,
    impact: 5,
    inherentRiskScore: 5,
    residualRiskScore: 3,
    status: "Accepted",
    responseType: "Accept",
    owner: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    department: "Information Technology",
    relatedProcesses: ["Disaster Recovery", "Business Continuity"],
    relatedAssets: ["Primary Data Center"],
    threats: ["Natural Disaster - Flood", "Power Outage"],
    vulnerabilities: [],
    controls: ["DR Site", "Backup Power", "Insurance", "BCP Plan"],
    dueDate: null,
    lastAssessment: "2024-09-01",
    nextAssessment: "2025-03-01",
    createdAt: "2024-01-05",
    updatedAt: "2024-09-15",
  },
  {
    id: "risk-14",
    riskId: "RSK-014",
    name: "Intellectual Property Theft",
    description: "Theft or unauthorized disclosure of proprietary information and trade secrets",
    category: "Strategic Risk",
    categoryCode: "STR",
    type: "Strategic",
    severity: "High",
    likelihood: 2,
    impact: 5,
    inherentRiskScore: 10,
    residualRiskScore: 6,
    status: "In Progress",
    responseType: "Mitigate",
    owner: "Michael Chen",
    ownerEmail: "michael.chen@company.com",
    department: "Legal",
    relatedProcesses: ["IP Management", "NDA Management"],
    relatedAssets: ["R&D Documents", "Source Code"],
    threats: ["Data Exfiltration by Insider"],
    vulnerabilities: ["Excessive Privileges"],
    controls: ["IP Classification", "NDAs", "Access Controls", "DLP"],
    dueDate: "2025-03-31",
    lastAssessment: "2024-11-10",
    nextAssessment: "2025-02-10",
    createdAt: "2024-04-15",
    updatedAt: "2024-12-10",
  },
  {
    id: "risk-15",
    riskId: "RSK-015",
    name: "Financial Fraud",
    description: "Internal or external fraud resulting in financial losses",
    category: "Financial Risk",
    categoryCode: "FIN",
    type: "Financial",
    severity: "High",
    likelihood: 2,
    impact: 4,
    inherentRiskScore: 8,
    residualRiskScore: 4,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "David Miller",
    ownerEmail: "david.miller@company.com",
    department: "Finance",
    relatedProcesses: ["Financial Controls", "Payment Processing"],
    relatedAssets: ["Financial Systems", "Bank Accounts"],
    threats: ["Business Email Compromise"],
    vulnerabilities: [],
    controls: ["Segregation of Duties", "Dual Authorization", "Reconciliation", "Fraud Detection"],
    dueDate: null,
    lastAssessment: "2024-12-01",
    nextAssessment: "2025-06-01",
    createdAt: "2024-02-01",
    updatedAt: "2024-12-08",
  },
  {
    id: "risk-16",
    riskId: "RSK-016",
    name: "Reputation Damage from Security Incident",
    description: "Negative publicity and loss of customer trust following a security incident",
    category: "Reputational Risk",
    categoryCode: "REP",
    type: "Reputational",
    severity: "Medium",
    likelihood: 2,
    impact: 4,
    inherentRiskScore: 8,
    residualRiskScore: 6,
    status: "Open",
    responseType: "Mitigate",
    owner: "Rachel Green",
    ownerEmail: "rachel.green@company.com",
    department: "Marketing",
    relatedProcesses: ["Crisis Communications", "Incident Response"],
    relatedAssets: ["Brand Assets"],
    threats: [],
    vulnerabilities: [],
    controls: ["Crisis Communications Plan", "Incident Response Plan", "PR Agency Retainer"],
    dueDate: "2025-02-28",
    lastAssessment: "2024-10-01",
    nextAssessment: "2025-01-01",
    createdAt: "2024-05-15",
    updatedAt: "2024-11-15",
  },
  {
    id: "risk-17",
    riskId: "RSK-017",
    name: "Software License Non-Compliance",
    description: "Violation of software licensing terms resulting in legal and financial penalties",
    category: "Compliance Risk",
    categoryCode: "COM",
    type: "Compliance",
    severity: "Medium",
    likelihood: 2,
    impact: 3,
    inherentRiskScore: 6,
    residualRiskScore: 3,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    department: "Information Technology",
    relatedProcesses: ["Software Asset Management", "Procurement"],
    relatedAssets: ["All Software Assets"],
    threats: [],
    vulnerabilities: [],
    controls: ["License Management Tool", "Software Inventory", "Regular Audits"],
    dueDate: null,
    lastAssessment: "2024-11-01",
    nextAssessment: "2025-05-01",
    createdAt: "2024-03-20",
    updatedAt: "2024-11-15",
  },
  {
    id: "risk-18",
    riskId: "RSK-018",
    name: "Zero-Day Vulnerability Exploitation",
    description: "Exploitation of unknown vulnerabilities before patches are available",
    category: "Cyber Risk",
    categoryCode: "CYB",
    type: "Cyber",
    severity: "Critical",
    likelihood: 2,
    impact: 5,
    inherentRiskScore: 10,
    residualRiskScore: 8,
    status: "In Progress",
    responseType: "Mitigate",
    owner: "John Smith",
    ownerEmail: "john.smith@company.com",
    department: "Information Security",
    relatedProcesses: ["Threat Intelligence", "Vulnerability Management"],
    relatedAssets: ["All IT Systems"],
    threats: ["Zero-Day Exploit"],
    vulnerabilities: [],
    controls: ["Threat Intelligence", "EDR", "Network Segmentation", "Rapid Patching Process"],
    dueDate: "2025-01-31",
    lastAssessment: "2024-12-15",
    nextAssessment: "2025-03-15",
    createdAt: "2024-06-15",
    updatedAt: "2024-12-20",
  },
  {
    id: "risk-19",
    riskId: "RSK-019",
    name: "Customer Service Disruption",
    description: "Inability to provide customer service due to system outages or staff shortages",
    category: "Operational Risk",
    categoryCode: "OPR",
    type: "Operational",
    severity: "Medium",
    likelihood: 2,
    impact: 3,
    inherentRiskScore: 6,
    residualRiskScore: 4,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "Amy Wilson",
    ownerEmail: "amy.wilson@company.com",
    department: "Customer Service",
    relatedProcesses: ["Customer Support", "Incident Management"],
    relatedAssets: ["Contact Center Systems", "CRM"],
    threats: ["DDoS Attack", "Technical Failure"],
    vulnerabilities: [],
    controls: ["Redundant Systems", "Overflow Capacity", "Self-Service Portal"],
    dueDate: null,
    lastAssessment: "2024-11-20",
    nextAssessment: "2025-02-20",
    createdAt: "2024-04-10",
    updatedAt: "2024-11-25",
  },
  {
    id: "risk-20",
    riskId: "RSK-020",
    name: "Market Competition Risk",
    description: "Loss of market share due to competitive pressures and market changes",
    category: "Strategic Risk",
    categoryCode: "STR",
    type: "Strategic",
    severity: "Medium",
    likelihood: 3,
    impact: 3,
    inherentRiskScore: 9,
    residualRiskScore: 6,
    status: "Open",
    responseType: "Accept",
    owner: "James Wilson",
    ownerEmail: "james.wilson@company.com",
    department: "Sales",
    relatedProcesses: ["Sales Strategy", "Market Analysis"],
    relatedAssets: [],
    threats: [],
    vulnerabilities: [],
    controls: ["Competitive Intelligence", "Product Innovation", "Customer Retention Programs"],
    dueDate: "2025-06-30",
    lastAssessment: "2024-10-01",
    nextAssessment: "2025-04-01",
    createdAt: "2024-07-01",
    updatedAt: "2024-12-01",
  },
  {
    id: "risk-21",
    riskId: "RSK-021",
    name: "DDoS Attack on Public Services",
    description: "Distributed denial of service attack affecting customer-facing services",
    category: "Cyber Risk",
    categoryCode: "CYB",
    type: "Cyber",
    severity: "High",
    likelihood: 3,
    impact: 3,
    inherentRiskScore: 9,
    residualRiskScore: 4,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "John Smith",
    ownerEmail: "john.smith@company.com",
    department: "Information Security",
    relatedProcesses: ["Incident Response", "Network Security"],
    relatedAssets: ["Web Applications", "API Gateway"],
    threats: ["DDoS Attack"],
    vulnerabilities: [],
    controls: ["DDoS Protection Service", "CDN", "Auto-Scaling", "Rate Limiting"],
    dueDate: null,
    lastAssessment: "2024-12-10",
    nextAssessment: "2025-03-10",
    createdAt: "2024-02-28",
    updatedAt: "2024-12-15",
  },
  {
    id: "risk-22",
    riskId: "RSK-022",
    name: "Privileged Access Abuse",
    description: "Misuse of privileged access by administrators or power users",
    category: "Insider Threat",
    categoryCode: "OPR",
    type: "Operational",
    severity: "High",
    likelihood: 2,
    impact: 4,
    inherentRiskScore: 8,
    residualRiskScore: 4,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "John Smith",
    ownerEmail: "john.smith@company.com",
    department: "Information Security",
    relatedProcesses: ["Access Management", "Privileged Access Management"],
    relatedAssets: ["All Systems"],
    threats: ["Data Exfiltration by Insider"],
    vulnerabilities: ["Excessive Privileges"],
    controls: ["PAM Solution", "Session Recording", "Access Reviews", "Least Privilege"],
    dueDate: null,
    lastAssessment: "2024-12-01",
    nextAssessment: "2025-03-01",
    createdAt: "2024-03-15",
    updatedAt: "2024-12-10",
  },
  {
    id: "risk-23",
    riskId: "RSK-023",
    name: "Environmental Compliance Failure",
    description: "Non-compliance with environmental regulations and sustainability requirements",
    category: "Environmental Risk",
    categoryCode: "ENV",
    type: "Compliance",
    severity: "Low",
    likelihood: 2,
    impact: 2,
    inherentRiskScore: 4,
    residualRiskScore: 2,
    status: "Closed",
    responseType: "Mitigate",
    owner: "Thomas Brown",
    ownerEmail: "thomas.brown@company.com",
    department: "Operations",
    relatedProcesses: ["Environmental Management", "Waste Disposal"],
    relatedAssets: ["Facilities"],
    threats: [],
    vulnerabilities: [],
    controls: ["Environmental Policy", "Waste Management", "Sustainability Reporting"],
    dueDate: null,
    lastAssessment: "2024-08-01",
    nextAssessment: "2025-08-01",
    createdAt: "2024-01-01",
    updatedAt: "2024-09-01",
  },
  {
    id: "risk-24",
    riskId: "RSK-024",
    name: "Mobile Device Data Leakage",
    description: "Data exposure through lost, stolen, or compromised mobile devices",
    category: "Cyber Risk",
    categoryCode: "CYB",
    type: "Cyber",
    severity: "Medium",
    likelihood: 3,
    impact: 3,
    inherentRiskScore: 9,
    residualRiskScore: 4,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "John Smith",
    ownerEmail: "john.smith@company.com",
    department: "Information Security",
    relatedProcesses: ["Mobile Device Management", "BYOD"],
    relatedAssets: ["Mobile Devices", "Laptops"],
    threats: ["Physical Intrusion"],
    vulnerabilities: ["Weak Encryption"],
    controls: ["MDM Solution", "Device Encryption", "Remote Wipe", "Screen Lock Policy"],
    dueDate: null,
    lastAssessment: "2024-11-15",
    nextAssessment: "2025-02-15",
    createdAt: "2024-04-20",
    updatedAt: "2024-11-20",
  },
  {
    id: "risk-25",
    riskId: "RSK-025",
    name: "Privacy Regulation Violation",
    description: "Violation of privacy regulations such as CCPA or other data protection laws",
    category: "Privacy Risk",
    categoryCode: "PRI",
    type: "Compliance",
    severity: "High",
    likelihood: 2,
    impact: 4,
    inherentRiskScore: 8,
    residualRiskScore: 4,
    status: "Mitigated",
    responseType: "Mitigate",
    owner: "Amanda White",
    ownerEmail: "amanda.white@company.com",
    department: "Compliance",
    relatedProcesses: ["Privacy Management", "Data Processing"],
    relatedAssets: ["Personal Data Systems"],
    threats: [],
    vulnerabilities: [],
    controls: ["Privacy Impact Assessments", "Consent Management", "Data Retention Policy", "Privacy Training"],
    dueDate: null,
    lastAssessment: "2024-12-05",
    nextAssessment: "2025-06-05",
    createdAt: "2024-05-01",
    updatedAt: "2024-12-10",
  },
];

// Risk Trend Data (Last 12 months)
export const riskTrendData: RiskTrendData[] = [
  { month: "Jan 2024", totalRisks: 72, criticalRisks: 5, highRisks: 18, mediumRisks: 32, lowRisks: 17, mitigatedRisks: 38, newRisks: 8 },
  { month: "Feb 2024", totalRisks: 75, criticalRisks: 6, highRisks: 19, mediumRisks: 33, lowRisks: 17, mitigatedRisks: 40, newRisks: 5 },
  { month: "Mar 2024", totalRisks: 78, criticalRisks: 5, highRisks: 20, mediumRisks: 35, lowRisks: 18, mitigatedRisks: 42, newRisks: 6 },
  { month: "Apr 2024", totalRisks: 76, criticalRisks: 5, highRisks: 19, mediumRisks: 34, lowRisks: 18, mitigatedRisks: 45, newRisks: 3 },
  { month: "May 2024", totalRisks: 79, criticalRisks: 6, highRisks: 20, mediumRisks: 35, lowRisks: 18, mitigatedRisks: 46, newRisks: 5 },
  { month: "Jun 2024", totalRisks: 82, criticalRisks: 6, highRisks: 21, mediumRisks: 36, lowRisks: 19, mitigatedRisks: 48, newRisks: 6 },
  { month: "Jul 2024", totalRisks: 80, criticalRisks: 5, highRisks: 20, mediumRisks: 36, lowRisks: 19, mitigatedRisks: 50, newRisks: 3 },
  { month: "Aug 2024", totalRisks: 81, criticalRisks: 5, highRisks: 21, mediumRisks: 36, lowRisks: 19, mitigatedRisks: 52, newRisks: 4 },
  { month: "Sep 2024", totalRisks: 83, criticalRisks: 6, highRisks: 21, mediumRisks: 37, lowRisks: 19, mitigatedRisks: 53, newRisks: 5 },
  { month: "Oct 2024", totalRisks: 84, criticalRisks: 5, highRisks: 22, mediumRisks: 37, lowRisks: 20, mitigatedRisks: 55, newRisks: 4 },
  { month: "Nov 2024", totalRisks: 85, criticalRisks: 5, highRisks: 22, mediumRisks: 38, lowRisks: 20, mitigatedRisks: 57, newRisks: 3 },
  { month: "Dec 2024", totalRisks: 84, criticalRisks: 4, highRisks: 21, mediumRisks: 38, lowRisks: 21, mitigatedRisks: 60, newRisks: 2 },
];

// Risk Heat Map Data
export const riskHeatMapData: RiskHeatMapCell[] = [
  // Likelihood 1 (Rare)
  { likelihood: 1, impact: 1, count: 0, risks: [] },
  { likelihood: 1, impact: 2, count: 0, risks: [] },
  { likelihood: 1, impact: 3, count: 1, risks: ["RSK-023"] },
  { likelihood: 1, impact: 4, count: 0, risks: [] },
  { likelihood: 1, impact: 5, count: 1, risks: ["RSK-013"] },
  // Likelihood 2 (Unlikely)
  { likelihood: 2, impact: 1, count: 0, risks: [] },
  { likelihood: 2, impact: 2, count: 1, risks: ["RSK-023"] },
  { likelihood: 2, impact: 3, count: 2, risks: ["RSK-010", "RSK-019"] },
  { likelihood: 2, impact: 4, count: 5, risks: ["RSK-007", "RSK-015", "RSK-016", "RSK-022", "RSK-025"] },
  { likelihood: 2, impact: 5, count: 3, risks: ["RSK-005", "RSK-014", "RSK-018"] },
  // Likelihood 3 (Possible)
  { likelihood: 3, impact: 1, count: 0, risks: [] },
  { likelihood: 3, impact: 2, count: 0, risks: [] },
  { likelihood: 3, impact: 3, count: 4, risks: ["RSK-008", "RSK-011", "RSK-20", "RSK-024"] },
  { likelihood: 3, impact: 4, count: 3, risks: ["RSK-003", "RSK-006", "RSK-012"] },
  { likelihood: 3, impact: 5, count: 1, risks: ["RSK-002"] },
  // Likelihood 4 (Likely)
  { likelihood: 4, impact: 1, count: 0, risks: [] },
  { likelihood: 4, impact: 2, count: 0, risks: [] },
  { likelihood: 4, impact: 3, count: 2, risks: ["RSK-009", "RSK-021"] },
  { likelihood: 4, impact: 4, count: 1, risks: ["RSK-004"] },
  { likelihood: 4, impact: 5, count: 1, risks: ["RSK-001"] },
  // Likelihood 5 (Almost Certain)
  { likelihood: 5, impact: 1, count: 0, risks: [] },
  { likelihood: 5, impact: 2, count: 0, risks: [] },
  { likelihood: 5, impact: 3, count: 0, risks: [] },
  { likelihood: 5, impact: 4, count: 0, risks: [] },
  { likelihood: 5, impact: 5, count: 0, risks: [] },
];

// Risk Activity Log
export const riskActivities: RiskActivity[] = [
  { id: "act-1", riskId: "RSK-001", riskName: "Ransomware Attack on Critical Systems", action: "updated", description: "Updated residual risk score after implementing additional controls", user: "John Smith", timestamp: "2024-12-20T14:30:00" },
  { id: "act-2", riskId: "RSK-018", riskName: "Zero-Day Vulnerability Exploitation", action: "assessed", description: "Completed quarterly risk assessment", user: "John Smith", timestamp: "2024-12-20T11:15:00" },
  { id: "act-3", riskId: "RSK-009", riskName: "Phishing Attack Success", action: "mitigated", description: "Implemented enhanced email filtering and MFA", user: "John Smith", timestamp: "2024-12-19T16:45:00" },
  { id: "act-4", riskId: "RSK-002", riskName: "Data Breach - Customer PII", action: "updated", description: "Added new controls and updated assessment", user: "Amanda White", timestamp: "2024-12-19T10:30:00" },
  { id: "act-5", riskId: "RSK-012", riskName: "API Security Vulnerabilities", action: "escalated", description: "Escalated due to new vulnerability discovery", user: "Emily Brown", timestamp: "2024-12-18T15:00:00" },
  { id: "act-6", riskId: "RSK-008", riskName: "Cloud Misconfiguration", action: "assessed", description: "Conducted cloud security posture review", user: "John Smith", timestamp: "2024-12-18T09:00:00" },
  { id: "act-7", riskId: "RSK-021", riskName: "DDoS Attack on Public Services", action: "mitigated", description: "Deployed enhanced DDoS protection", user: "John Smith", timestamp: "2024-12-17T14:20:00" },
  { id: "act-8", riskId: "RSK-024", riskName: "Mobile Device Data Leakage", action: "updated", description: "Updated MDM policies", user: "John Smith", timestamp: "2024-12-16T11:00:00" },
  { id: "act-9", riskId: "RSK-003", riskName: "Third-Party Vendor Security Breach", action: "assessed", description: "Completed vendor security review", user: "Sarah Johnson", timestamp: "2024-12-15T16:30:00" },
  { id: "act-10", riskId: "RSK-025", riskName: "Privacy Regulation Violation", action: "mitigated", description: "Implemented enhanced privacy controls", user: "Amanda White", timestamp: "2024-12-15T10:45:00" },
  { id: "act-11", riskId: "RSK-014", riskName: "Intellectual Property Theft", action: "updated", description: "Enhanced DLP rules for IP protection", user: "Michael Chen", timestamp: "2024-12-14T13:15:00" },
  { id: "act-12", riskId: "RSK-004", riskName: "Business Email Compromise", action: "mitigated", description: "Completed BEC training program rollout", user: "David Miller", timestamp: "2024-12-13T09:30:00" },
];

// Risk by Category Distribution
export const risksByCategory: RiskByCategory[] = [
  { category: "Cyber Risk", categoryCode: "CYB", total: 10, critical: 2, high: 4, medium: 4, low: 0 },
  { category: "Operational Risk", categoryCode: "OPR", total: 4, critical: 0, high: 2, medium: 2, low: 0 },
  { category: "Compliance Risk", categoryCode: "COM", total: 3, critical: 1, high: 1, medium: 1, low: 0 },
  { category: "Strategic Risk", categoryCode: "STR", total: 2, critical: 0, high: 1, medium: 1, low: 0 },
  { category: "Financial Risk", categoryCode: "FIN", total: 1, critical: 0, high: 1, medium: 0, low: 0 },
  { category: "Vendor/Third Party Risk", categoryCode: "VEN", total: 1, critical: 0, high: 1, medium: 0, low: 0 },
  { category: "Business Continuity Risk", categoryCode: "BCP", total: 1, critical: 1, high: 0, medium: 0, low: 0 },
  { category: "Reputational Risk", categoryCode: "REP", total: 1, critical: 0, high: 0, medium: 1, low: 0 },
  { category: "Privacy Risk", categoryCode: "PRI", total: 1, critical: 0, high: 1, medium: 0, low: 0 },
  { category: "Environmental Risk", categoryCode: "ENV", total: 1, critical: 0, high: 0, medium: 0, low: 1 },
];

// Risk by Department Distribution
export const risksByDepartment: RiskByDepartment[] = [
  { department: "Information Security", departmentCode: "SEC", total: 10, critical: 2, high: 4, medium: 4, low: 0, mitigated: 6 },
  { department: "Information Technology", departmentCode: "IT", total: 4, critical: 1, high: 1, medium: 2, low: 0, mitigated: 3 },
  { department: "Compliance", departmentCode: "COM", total: 3, critical: 1, high: 1, medium: 0, low: 0, mitigated: 2 },
  { department: "Finance", departmentCode: "FIN", total: 2, critical: 0, high: 2, medium: 0, low: 0, mitigated: 2 },
  { department: "Legal", departmentCode: "LEG", total: 2, critical: 0, high: 2, medium: 0, low: 0, mitigated: 1 },
  { department: "Human Resources", departmentCode: "HR", total: 2, critical: 0, high: 1, medium: 1, low: 0, mitigated: 1 },
  { department: "Operations", departmentCode: "OPS", total: 2, critical: 0, high: 0, medium: 1, low: 1, mitigated: 2 },
  { department: "Research & Development", departmentCode: "R&D", total: 1, critical: 0, high: 1, medium: 0, low: 0, mitigated: 0 },
  { department: "Marketing", departmentCode: "MKT", total: 1, critical: 0, high: 0, medium: 1, low: 0, mitigated: 0 },
  { department: "Sales", departmentCode: "SAL", total: 1, critical: 0, high: 0, medium: 1, low: 0, mitigated: 0 },
  { department: "Customer Service", departmentCode: "CUS", total: 1, critical: 0, high: 0, medium: 1, low: 0, mitigated: 1 },
];

// Risk Dashboard Stats Helper
export function getRiskDashboardStats() {
  const totalRisks = risks.length;
  const criticalRisks = risks.filter((r) => r.severity === "Critical").length;
  const highRisks = risks.filter((r) => r.severity === "High").length;
  const mediumRisks = risks.filter((r) => r.severity === "Medium").length;
  const lowRisks = risks.filter((r) => r.severity === "Low").length;

  const openRisks = risks.filter((r) => r.status === "Open").length;
  const inProgressRisks = risks.filter((r) => r.status === "In Progress").length;
  const mitigatedRisks = risks.filter((r) => r.status === "Mitigated").length;
  const acceptedRisks = risks.filter((r) => r.status === "Accepted").length;
  const closedRisks = risks.filter((r) => r.status === "Closed").length;

  const avgInherentScore = risks.reduce((sum, r) => sum + r.inherentRiskScore, 0) / totalRisks;
  const avgResidualScore = risks.reduce((sum, r) => sum + r.residualRiskScore, 0) / totalRisks;
  const riskReduction = ((avgInherentScore - avgResidualScore) / avgInherentScore) * 100;

  const overdueRisks = risks.filter((r) => r.dueDate && new Date(r.dueDate) < new Date() && r.status !== "Closed" && r.status !== "Mitigated").length;
  const assessmentsDue = risks.filter((r) => new Date(r.nextAssessment) <= new Date(new Date().setDate(new Date().getDate() + 30))).length;

  return {
    totalRisks,
    criticalRisks,
    highRisks,
    mediumRisks,
    lowRisks,
    openRisks,
    inProgressRisks,
    mitigatedRisks,
    acceptedRisks,
    closedRisks,
    avgInherentScore: Math.round(avgInherentScore * 10) / 10,
    avgResidualScore: Math.round(avgResidualScore * 10) / 10,
    riskReduction: Math.round(riskReduction),
    overdueRisks,
    assessmentsDue,
  };
}

// Get top risks by severity
export function getTopRisks(count: number = 5): Risk[] {
  return [...risks]
    .sort((a, b) => {
      // Sort by severity (Critical > High > Medium > Low), then by inherent score
      const severityOrder = { Critical: 4, High: 3, Medium: 2, Low: 1 };
      const severityDiff = severityOrder[b.severity] - severityOrder[a.severity];
      if (severityDiff !== 0) return severityDiff;
      return b.inherentRiskScore - a.inherentRiskScore;
    })
    .slice(0, count);
}

// Get recent risk activities
export function getRecentRiskActivities(count: number = 10): RiskActivity[] {
  return [...riskActivities]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, count);
}

// Get risks by status
export function getRisksByStatus(status: RiskStatus): Risk[] {
  return risks.filter((r) => r.status === status);
}

// Get risks by severity
export function getRisksBySeverity(severity: RiskSeverity): Risk[] {
  return risks.filter((r) => r.severity === severity);
}

// Get risk by ID
export function getRiskById(id: string): Risk | undefined {
  return risks.find((r) => r.id === id || r.riskId === id);
}

// ==================== RISK ASSESSMENT DATA ====================

export type AssessmentStatus = "Pending" | "In Progress" | "Completed" | "Approved" | "Rejected";

export interface RiskAssessment {
  id: string;
  assessmentId: string;
  riskId: string;
  riskName: string;
  riskCategory: string;
  assessmentType: "Initial" | "Periodic" | "Ad-hoc" | "Post-Incident";
  status: AssessmentStatus;
  assessor: string;
  assessorEmail: string;
  reviewer: string | null;
  reviewerEmail: string | null;
  // Inherent Risk Scores
  inherentLikelihood: 1 | 2 | 3 | 4 | 5;
  inherentImpact: 1 | 2 | 3 | 4 | 5;
  inherentRiskScore: number;
  // Residual Risk Scores (after controls)
  residualLikelihood: 1 | 2 | 3 | 4 | 5 | null;
  residualImpact: 1 | 2 | 3 | 4 | 5 | null;
  residualRiskScore: number | null;
  // Control Effectiveness
  controlEffectiveness: "Effective" | "Partially Effective" | "Ineffective" | null;
  controlsReviewed: string[];
  // Assessment Details
  findings: string | null;
  recommendations: string | null;
  // Dates
  dueDate: string;
  startedAt: string | null;
  completedAt: string | null;
  approvedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LikelihoodCriteria {
  level: number;
  name: string;
  description: string;
  frequency: string;
  probability: string;
}

export interface ImpactCriteria {
  level: number;
  name: string;
  description: string;
  financial: string;
  operational: string;
  reputational: string;
  regulatory: string;
}

// Likelihood Criteria Matrix
export const likelihoodCriteria: LikelihoodCriteria[] = [
  { level: 1, name: "Rare", description: "Highly unlikely to occur", frequency: "Less than once in 10 years", probability: "<5%" },
  { level: 2, name: "Unlikely", description: "Not expected to occur", frequency: "Once in 5-10 years", probability: "5-20%" },
  { level: 3, name: "Possible", description: "May occur at some point", frequency: "Once in 2-5 years", probability: "20-50%" },
  { level: 4, name: "Likely", description: "Expected to occur", frequency: "Once per year", probability: "50-80%" },
  { level: 5, name: "Almost Certain", description: "Will occur in most circumstances", frequency: "Multiple times per year", probability: ">80%" },
];

// Impact Criteria Matrix
export const impactCriteria: ImpactCriteria[] = [
  { level: 1, name: "Insignificant", description: "Minimal impact on objectives", financial: "<$10K", operational: "No disruption", reputational: "No impact", regulatory: "No action" },
  { level: 2, name: "Minor", description: "Small impact, easily managed", financial: "$10K-$100K", operational: "<1 day disruption", reputational: "Local media", regulatory: "Minor finding" },
  { level: 3, name: "Moderate", description: "Moderate impact, manageable", financial: "$100K-$1M", operational: "1-3 days disruption", reputational: "Regional media", regulatory: "Formal warning" },
  { level: 4, name: "Major", description: "Significant impact on objectives", financial: "$1M-$10M", operational: "1-2 weeks disruption", reputational: "National media", regulatory: "Enforcement action" },
  { level: 5, name: "Catastrophic", description: "Critical impact, threatens viability", financial: ">$10M", operational: ">2 weeks disruption", reputational: "International media", regulatory: "License revocation" },
];

// Risk Assessment Records
export const riskAssessments: RiskAssessment[] = [
  {
    id: "asmt-1",
    assessmentId: "ASMT-2024-001",
    riskId: "RSK-001",
    riskName: "Ransomware Attack on Critical Systems",
    riskCategory: "Cyber Risk",
    assessmentType: "Periodic",
    status: "Completed",
    assessor: "John Smith",
    assessorEmail: "john.smith@company.com",
    reviewer: "Sarah Johnson",
    reviewerEmail: "sarah.johnson@company.com",
    inherentLikelihood: 4,
    inherentImpact: 5,
    inherentRiskScore: 20,
    residualLikelihood: 3,
    residualImpact: 4,
    residualRiskScore: 12,
    controlEffectiveness: "Partially Effective",
    controlsReviewed: ["Endpoint Protection", "Email Filtering", "Backup & Recovery", "Security Awareness Training"],
    findings: "Current controls reduce risk but gaps exist in backup testing frequency and incident response procedures.",
    recommendations: "Increase backup testing frequency to monthly. Update incident response playbook for ransomware scenarios.",
    dueDate: "2024-12-15",
    startedAt: "2024-12-10",
    completedAt: "2024-12-15",
    approvedAt: "2024-12-18",
    createdAt: "2024-12-01",
    updatedAt: "2024-12-18",
  },
  {
    id: "asmt-2",
    assessmentId: "ASMT-2024-002",
    riskId: "RSK-002",
    riskName: "Data Breach - Customer PII",
    riskCategory: "Compliance Risk",
    assessmentType: "Periodic",
    status: "Approved",
    assessor: "Amanda White",
    assessorEmail: "amanda.white@company.com",
    reviewer: "Michael Chen",
    reviewerEmail: "michael.chen@company.com",
    inherentLikelihood: 3,
    inherentImpact: 5,
    inherentRiskScore: 15,
    residualLikelihood: 2,
    residualImpact: 4,
    residualRiskScore: 8,
    controlEffectiveness: "Effective",
    controlsReviewed: ["Access Control", "Data Encryption", "DLP", "Audit Logging"],
    findings: "Strong access controls and encryption in place. DLP rules effectively blocking unauthorized transfers.",
    recommendations: "Continue quarterly access reviews. Consider implementing data classification automation.",
    dueDate: "2024-12-10",
    startedAt: "2024-12-05",
    completedAt: "2024-12-10",
    approvedAt: "2024-12-12",
    createdAt: "2024-11-25",
    updatedAt: "2024-12-12",
  },
  {
    id: "asmt-3",
    assessmentId: "ASMT-2024-003",
    riskId: "RSK-018",
    riskName: "Zero-Day Vulnerability Exploitation",
    riskCategory: "Cyber Risk",
    assessmentType: "Ad-hoc",
    status: "In Progress",
    assessor: "John Smith",
    assessorEmail: "john.smith@company.com",
    reviewer: null,
    reviewerEmail: null,
    inherentLikelihood: 2,
    inherentImpact: 5,
    inherentRiskScore: 10,
    residualLikelihood: null,
    residualImpact: null,
    residualRiskScore: null,
    controlEffectiveness: null,
    controlsReviewed: ["Threat Intelligence", "EDR"],
    findings: null,
    recommendations: null,
    dueDate: "2024-12-28",
    startedAt: "2024-12-20",
    completedAt: null,
    approvedAt: null,
    createdAt: "2024-12-18",
    updatedAt: "2024-12-20",
  },
  {
    id: "asmt-4",
    assessmentId: "ASMT-2024-004",
    riskId: "RSK-003",
    riskName: "Third-Party Vendor Security Breach",
    riskCategory: "Vendor/Third Party Risk",
    assessmentType: "Periodic",
    status: "Pending",
    assessor: "Sarah Johnson",
    assessorEmail: "sarah.johnson@company.com",
    reviewer: null,
    reviewerEmail: null,
    inherentLikelihood: 3,
    inherentImpact: 4,
    inherentRiskScore: 12,
    residualLikelihood: null,
    residualImpact: null,
    residualRiskScore: null,
    controlEffectiveness: null,
    controlsReviewed: [],
    findings: null,
    recommendations: null,
    dueDate: "2024-12-30",
    startedAt: null,
    completedAt: null,
    approvedAt: null,
    createdAt: "2024-12-15",
    updatedAt: "2024-12-15",
  },
  {
    id: "asmt-5",
    assessmentId: "ASMT-2024-005",
    riskId: "RSK-012",
    riskName: "API Security Vulnerabilities",
    riskCategory: "Cyber Risk",
    assessmentType: "Post-Incident",
    status: "In Progress",
    assessor: "Emily Brown",
    assessorEmail: "emily.brown@company.com",
    reviewer: null,
    reviewerEmail: null,
    inherentLikelihood: 3,
    inherentImpact: 4,
    inherentRiskScore: 12,
    residualLikelihood: 2,
    residualImpact: 3,
    residualRiskScore: 6,
    controlEffectiveness: "Partially Effective",
    controlsReviewed: ["API Security Testing", "Rate Limiting", "Authentication"],
    findings: "Recent vulnerability scan identified gaps in API input validation.",
    recommendations: null,
    dueDate: "2024-12-25",
    startedAt: "2024-12-18",
    completedAt: null,
    approvedAt: null,
    createdAt: "2024-12-16",
    updatedAt: "2024-12-20",
  },
  {
    id: "asmt-6",
    assessmentId: "ASMT-2024-006",
    riskId: "RSK-004",
    riskName: "Business Email Compromise",
    riskCategory: "Cyber Risk",
    assessmentType: "Periodic",
    status: "Completed",
    assessor: "David Miller",
    assessorEmail: "david.miller@company.com",
    reviewer: "John Smith",
    reviewerEmail: "john.smith@company.com",
    inherentLikelihood: 4,
    inherentImpact: 4,
    inherentRiskScore: 16,
    residualLikelihood: 2,
    residualImpact: 3,
    residualRiskScore: 6,
    controlEffectiveness: "Effective",
    controlsReviewed: ["Email Authentication", "Payment Verification Process", "Security Awareness Training"],
    findings: "DMARC, DKIM, and SPF properly configured. Finance team follows verification procedures consistently.",
    recommendations: "Continue quarterly phishing simulations. Consider AI-based email threat detection.",
    dueDate: "2024-12-01",
    startedAt: "2024-11-25",
    completedAt: "2024-12-01",
    approvedAt: null,
    createdAt: "2024-11-20",
    updatedAt: "2024-12-01",
  },
  {
    id: "asmt-7",
    assessmentId: "ASMT-2024-007",
    riskId: "RSK-008",
    riskName: "Cloud Misconfiguration",
    riskCategory: "Cyber Risk",
    assessmentType: "Ad-hoc",
    status: "Pending",
    assessor: "John Smith",
    assessorEmail: "john.smith@company.com",
    reviewer: null,
    reviewerEmail: null,
    inherentLikelihood: 3,
    inherentImpact: 3,
    inherentRiskScore: 9,
    residualLikelihood: null,
    residualImpact: null,
    residualRiskScore: null,
    controlEffectiveness: null,
    controlsReviewed: [],
    findings: null,
    recommendations: null,
    dueDate: "2025-01-05",
    startedAt: null,
    completedAt: null,
    approvedAt: null,
    createdAt: "2024-12-20",
    updatedAt: "2024-12-20",
  },
  {
    id: "asmt-8",
    assessmentId: "ASMT-2024-008",
    riskId: "RSK-014",
    riskName: "Intellectual Property Theft",
    riskCategory: "Strategic Risk",
    assessmentType: "Periodic",
    status: "Approved",
    assessor: "Michael Chen",
    assessorEmail: "michael.chen@company.com",
    reviewer: "Lisa Williams",
    reviewerEmail: "lisa.williams@company.com",
    inherentLikelihood: 2,
    inherentImpact: 5,
    inherentRiskScore: 10,
    residualLikelihood: 1,
    residualImpact: 4,
    residualRiskScore: 4,
    controlEffectiveness: "Effective",
    controlsReviewed: ["IP Classification", "NDAs", "Access Controls", "DLP"],
    findings: "Comprehensive IP protection program in place. All employees signed updated NDAs.",
    recommendations: "Implement watermarking for sensitive documents. Review contractor access quarterly.",
    dueDate: "2024-11-30",
    startedAt: "2024-11-20",
    completedAt: "2024-11-28",
    approvedAt: "2024-12-02",
    createdAt: "2024-11-10",
    updatedAt: "2024-12-02",
  },
  {
    id: "asmt-9",
    assessmentId: "ASMT-2024-009",
    riskId: "RSK-006",
    riskName: "Critical System Downtime",
    riskCategory: "Technology Risk",
    assessmentType: "Periodic",
    status: "Completed",
    assessor: "Sarah Johnson",
    assessorEmail: "sarah.johnson@company.com",
    reviewer: "Thomas Brown",
    reviewerEmail: "thomas.brown@company.com",
    inherentLikelihood: 3,
    inherentImpact: 4,
    inherentRiskScore: 12,
    residualLikelihood: 2,
    residualImpact: 2,
    residualRiskScore: 4,
    controlEffectiveness: "Effective",
    controlsReviewed: ["High Availability", "Disaster Recovery", "Backup Systems", "Monitoring"],
    findings: "99.99% uptime achieved this year. DR testing successful in Q3.",
    recommendations: "Schedule chaos engineering exercises. Update runbooks for new microservices.",
    dueDate: "2024-11-15",
    startedAt: "2024-11-10",
    completedAt: "2024-11-15",
    approvedAt: "2024-11-18",
    createdAt: "2024-11-01",
    updatedAt: "2024-11-18",
  },
  {
    id: "asmt-10",
    assessmentId: "ASMT-2024-010",
    riskId: "RSK-025",
    riskName: "Privacy Regulation Violation",
    riskCategory: "Privacy Risk",
    assessmentType: "Periodic",
    status: "Rejected",
    assessor: "Amanda White",
    assessorEmail: "amanda.white@company.com",
    reviewer: "Michael Chen",
    reviewerEmail: "michael.chen@company.com",
    inherentLikelihood: 2,
    inherentImpact: 4,
    inherentRiskScore: 8,
    residualLikelihood: 1,
    residualImpact: 3,
    residualRiskScore: 3,
    controlEffectiveness: "Effective",
    controlsReviewed: ["Privacy Impact Assessments", "Consent Management", "Data Retention Policy"],
    findings: "Privacy controls effective but assessment incomplete - missing CCPA compliance review.",
    recommendations: "Complete CCPA-specific review before resubmission.",
    dueDate: "2024-12-05",
    startedAt: "2024-11-28",
    completedAt: "2024-12-05",
    approvedAt: null,
    createdAt: "2024-11-20",
    updatedAt: "2024-12-08",
  },
  {
    id: "asmt-11",
    assessmentId: "ASMT-2024-011",
    riskId: "RSK-021",
    riskName: "DDoS Attack on Public Services",
    riskCategory: "Cyber Risk",
    assessmentType: "Post-Incident",
    status: "Approved",
    assessor: "John Smith",
    assessorEmail: "john.smith@company.com",
    reviewer: "Sarah Johnson",
    reviewerEmail: "sarah.johnson@company.com",
    inherentLikelihood: 3,
    inherentImpact: 3,
    inherentRiskScore: 9,
    residualLikelihood: 1,
    residualImpact: 2,
    residualRiskScore: 2,
    controlEffectiveness: "Effective",
    controlsReviewed: ["DDoS Protection Service", "CDN", "Auto-Scaling", "Rate Limiting"],
    findings: "After recent DDoS attempt, controls proved highly effective. Attack mitigated within 2 minutes.",
    recommendations: "Document lessons learned. Share threat indicators with industry peers.",
    dueDate: "2024-12-12",
    startedAt: "2024-12-08",
    completedAt: "2024-12-12",
    approvedAt: "2024-12-15",
    createdAt: "2024-12-05",
    updatedAt: "2024-12-15",
  },
  {
    id: "asmt-12",
    assessmentId: "ASMT-2024-012",
    riskId: "RSK-015",
    riskName: "Financial Fraud",
    riskCategory: "Financial Risk",
    assessmentType: "Periodic",
    status: "Pending",
    assessor: "David Miller",
    assessorEmail: "david.miller@company.com",
    reviewer: null,
    reviewerEmail: null,
    inherentLikelihood: 2,
    inherentImpact: 4,
    inherentRiskScore: 8,
    residualLikelihood: null,
    residualImpact: null,
    residualRiskScore: null,
    controlEffectiveness: null,
    controlsReviewed: [],
    findings: null,
    recommendations: null,
    dueDate: "2025-01-10",
    startedAt: null,
    completedAt: null,
    approvedAt: null,
    createdAt: "2024-12-18",
    updatedAt: "2024-12-18",
  },
];

// Assessment Statistics Helper
export function getAssessmentStats() {
  const total = riskAssessments.length;
  const pending = riskAssessments.filter((a) => a.status === "Pending").length;
  const inProgress = riskAssessments.filter((a) => a.status === "In Progress").length;
  const completed = riskAssessments.filter((a) => a.status === "Completed").length;
  const approved = riskAssessments.filter((a) => a.status === "Approved").length;
  const rejected = riskAssessments.filter((a) => a.status === "Rejected").length;

  const overdue = riskAssessments.filter(
    (a) => (a.status === "Pending" || a.status === "In Progress") && new Date(a.dueDate) < new Date()
  ).length;

  const dueSoon = riskAssessments.filter((a) => {
    if (a.status !== "Pending" && a.status !== "In Progress") return false;
    const dueDate = new Date(a.dueDate);
    const now = new Date();
    const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    return dueDate >= now && dueDate <= sevenDaysFromNow;
  }).length;

  const avgCompletionDays = riskAssessments
    .filter((a) => a.startedAt && a.completedAt)
    .map((a) => {
      const start = new Date(a.startedAt!);
      const end = new Date(a.completedAt!);
      return (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
    })
    .reduce((sum, days, _, arr) => sum + days / arr.length, 0);

  return {
    total,
    pending,
    inProgress,
    completed,
    approved,
    rejected,
    overdue,
    dueSoon,
    avgCompletionDays: Math.round(avgCompletionDays * 10) / 10,
  };
}

// Get assessments by status
export function getAssessmentsByStatus(status: AssessmentStatus): RiskAssessment[] {
  return riskAssessments.filter((a) => a.status === status);
}

// Get assessment by ID
export function getAssessmentById(id: string): RiskAssessment | undefined {
  return riskAssessments.find((a) => a.id === id || a.assessmentId === id);
}

// Get assessments for a specific risk
export function getAssessmentsForRisk(riskId: string): RiskAssessment[] {
  return riskAssessments.filter((a) => a.riskId === riskId);
}

// Calculate risk score from likelihood and impact
export function calculateRiskScore(likelihood: number, impact: number): number {
  return likelihood * impact;
}

// Get risk level from score
export function getRiskLevelFromScore(score: number): RiskSeverity {
  if (score >= 20) return "Critical";
  if (score >= 12) return "High";
  if (score >= 6) return "Medium";
  return "Low";
}

// ==================== RISK RESPONSE DATA ====================

export type ResponseStrategy = "Mitigate" | "Transfer" | "Accept" | "Avoid";
export type ActionStatus = "Not Started" | "In Progress" | "Completed" | "Overdue" | "Cancelled";
export type ActionPriority = "Critical" | "High" | "Medium" | "Low";

export interface RiskAction {
  id: string;
  actionId: string;
  title: string;
  description: string;
  type: "Control Implementation" | "Process Change" | "Training" | "Technology" | "Policy" | "Insurance" | "Outsource" | "Other";
  status: ActionStatus;
  priority: ActionPriority;
  owner: string;
  ownerEmail: string;
  dueDate: string;
  completedDate: string | null;
  progress: number;
  cost: number | null;
  notes: string | null;
}

export interface RiskResponse {
  id: string;
  responseId: string;
  riskId: string;
  riskName: string;
  riskSeverity: RiskSeverity;
  strategy: ResponseStrategy;
  status: "Draft" | "Active" | "Implemented" | "Under Review" | "Closed";
  rationale: string;
  targetRiskScore: number;
  currentRiskScore: number;
  originalRiskScore: number;
  owner: string;
  ownerEmail: string;
  approver: string | null;
  approvedDate: string | null;
  actions: RiskAction[];
  targetDate: string;
  implementedDate: string | null;
  reviewDate: string;
  budget: number | null;
  actualCost: number | null;
  createdAt: string;
  updatedAt: string;
}

// Risk Response Records
export const riskResponses: RiskResponse[] = [
  {
    id: "resp-1",
    responseId: "RSP-001",
    riskId: "RSK-001",
    riskName: "Ransomware Attack on Critical Systems",
    riskSeverity: "Critical",
    strategy: "Mitigate",
    status: "Active",
    rationale: "Critical business risk requiring comprehensive mitigation through multiple control layers",
    targetRiskScore: 8,
    currentRiskScore: 12,
    originalRiskScore: 20,
    owner: "John Smith",
    ownerEmail: "john.smith@company.com",
    approver: "Sarah Johnson",
    approvedDate: "2024-01-20",
    actions: [
      { id: "act-1-1", actionId: "ACT-001", title: "Deploy advanced EDR solution", description: "Implement CrowdStrike Falcon across all endpoints", type: "Technology", status: "Completed", priority: "Critical", owner: "John Smith", ownerEmail: "john.smith@company.com", dueDate: "2024-03-15", completedDate: "2024-03-10", progress: 100, cost: 150000, notes: "Successfully deployed to 2,500 endpoints" },
      { id: "act-1-2", actionId: "ACT-002", title: "Implement immutable backups", description: "Configure air-gapped backup solution with 30-day retention", type: "Technology", status: "Completed", priority: "Critical", owner: "Sarah Johnson", ownerEmail: "sarah.johnson@company.com", dueDate: "2024-04-30", completedDate: "2024-04-25", progress: 100, cost: 75000, notes: "AWS S3 with Object Lock enabled" },
      { id: "act-1-3", actionId: "ACT-003", title: "Security awareness training", description: "Roll out phishing simulation and training program", type: "Training", status: "In Progress", priority: "High", owner: "Lisa Williams", ownerEmail: "lisa.williams@company.com", dueDate: "2024-12-31", completedDate: null, progress: 75, cost: 25000, notes: "Q4 training in progress" },
      { id: "act-1-4", actionId: "ACT-004", title: "Network segmentation", description: "Implement micro-segmentation for critical systems", type: "Technology", status: "In Progress", priority: "High", owner: "John Smith", ownerEmail: "john.smith@company.com", dueDate: "2025-02-28", completedDate: null, progress: 40, cost: 200000, notes: "Phase 1 complete, Phase 2 in design" },
    ],
    targetDate: "2025-03-31",
    implementedDate: null,
    reviewDate: "2025-01-15",
    budget: 500000,
    actualCost: 250000,
    createdAt: "2024-01-15",
    updatedAt: "2024-12-20",
  },
  {
    id: "resp-2",
    responseId: "RSP-002",
    riskId: "RSK-002",
    riskName: "Data Breach - Customer PII",
    riskSeverity: "Critical",
    strategy: "Mitigate",
    status: "Active",
    rationale: "Regulatory compliance and reputation protection require strong data protection controls",
    targetRiskScore: 6,
    currentRiskScore: 9,
    originalRiskScore: 15,
    owner: "Amanda White",
    ownerEmail: "amanda.white@company.com",
    approver: "Michael Chen",
    approvedDate: "2024-02-10",
    actions: [
      { id: "act-2-1", actionId: "ACT-005", title: "Implement DLP solution", description: "Deploy Microsoft Purview DLP across all channels", type: "Technology", status: "Completed", priority: "Critical", owner: "John Smith", ownerEmail: "john.smith@company.com", dueDate: "2024-06-30", completedDate: "2024-06-15", progress: 100, cost: 80000, notes: "DLP policies active for email, endpoints, and cloud" },
      { id: "act-2-2", actionId: "ACT-006", title: "Encrypt sensitive data at rest", description: "Implement AES-256 encryption for all PII databases", type: "Technology", status: "Completed", priority: "Critical", owner: "Emily Brown", ownerEmail: "emily.brown@company.com", dueDate: "2024-05-15", completedDate: "2024-05-10", progress: 100, cost: 45000, notes: "All production databases encrypted" },
      { id: "act-2-3", actionId: "ACT-007", title: "Access review automation", description: "Implement quarterly automated access reviews", type: "Process Change", status: "In Progress", priority: "High", owner: "Amanda White", ownerEmail: "amanda.white@company.com", dueDate: "2025-01-31", completedDate: null, progress: 60, cost: 35000, notes: "SailPoint integration in progress" },
    ],
    targetDate: "2025-02-28",
    implementedDate: null,
    reviewDate: "2025-01-31",
    budget: 200000,
    actualCost: 125000,
    createdAt: "2024-02-01",
    updatedAt: "2024-12-18",
  },
  {
    id: "resp-3",
    responseId: "RSP-003",
    riskId: "RSK-013",
    riskName: "Data Center Disaster",
    riskSeverity: "Critical",
    strategy: "Accept",
    status: "Implemented",
    rationale: "Low likelihood combined with comprehensive DR capabilities and insurance coverage makes risk acceptable",
    targetRiskScore: 5,
    currentRiskScore: 3,
    originalRiskScore: 5,
    owner: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    approver: "Thomas Brown",
    approvedDate: "2024-03-01",
    actions: [
      { id: "act-3-1", actionId: "ACT-008", title: "Document risk acceptance", description: "Formal risk acceptance signed by executive sponsor", type: "Policy", status: "Completed", priority: "Medium", owner: "Sarah Johnson", ownerEmail: "sarah.johnson@company.com", dueDate: "2024-03-15", completedDate: "2024-03-12", progress: 100, cost: null, notes: "Signed by CTO" },
      { id: "act-3-2", actionId: "ACT-009", title: "Review insurance coverage", description: "Verify business interruption insurance is adequate", type: "Insurance", status: "Completed", priority: "Medium", owner: "David Miller", ownerEmail: "david.miller@company.com", dueDate: "2024-03-30", completedDate: "2024-03-28", progress: 100, cost: 250000, notes: "$10M coverage confirmed" },
      { id: "act-3-3", actionId: "ACT-010", title: "Annual DR testing", description: "Schedule and conduct annual DR failover test", type: "Process Change", status: "Completed", priority: "High", owner: "Sarah Johnson", ownerEmail: "sarah.johnson@company.com", dueDate: "2024-09-30", completedDate: "2024-09-15", progress: 100, cost: 50000, notes: "Successful failover completed in 4 hours" },
    ],
    targetDate: "2024-04-30",
    implementedDate: "2024-04-15",
    reviewDate: "2025-04-15",
    budget: 350000,
    actualCost: 300000,
    createdAt: "2024-02-15",
    updatedAt: "2024-09-20",
  },
  {
    id: "resp-4",
    responseId: "RSP-004",
    riskId: "RSK-003",
    riskName: "Third-Party Vendor Security Breach",
    riskSeverity: "High",
    strategy: "Transfer",
    status: "Active",
    rationale: "Transfer residual risk through contractual requirements and cyber insurance",
    targetRiskScore: 6,
    currentRiskScore: 8,
    originalRiskScore: 12,
    owner: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    approver: "Michael Chen",
    approvedDate: "2024-04-01",
    actions: [
      { id: "act-4-1", actionId: "ACT-011", title: "Update vendor contracts", description: "Include security requirements and liability clauses in all vendor contracts", type: "Policy", status: "Completed", priority: "High", owner: "Michael Chen", ownerEmail: "michael.chen@company.com", dueDate: "2024-06-30", completedDate: "2024-06-20", progress: 100, cost: 15000, notes: "Legal review completed, template updated" },
      { id: "act-4-2", actionId: "ACT-012", title: "Vendor security assessments", description: "Implement annual security questionnaire for critical vendors", type: "Process Change", status: "In Progress", priority: "High", owner: "Amanda White", ownerEmail: "amanda.white@company.com", dueDate: "2024-12-31", completedDate: null, progress: 70, cost: 30000, notes: "25 of 35 critical vendors assessed" },
      { id: "act-4-3", actionId: "ACT-013", title: "Cyber insurance extension", description: "Extend cyber insurance to cover third-party breaches", type: "Insurance", status: "Completed", priority: "Medium", owner: "David Miller", ownerEmail: "david.miller@company.com", dueDate: "2024-05-31", completedDate: "2024-05-15", progress: 100, cost: 75000, notes: "$5M third-party coverage added" },
    ],
    targetDate: "2025-01-31",
    implementedDate: null,
    reviewDate: "2025-03-15",
    budget: 150000,
    actualCost: 90000,
    createdAt: "2024-03-20",
    updatedAt: "2024-12-15",
  },
  {
    id: "resp-5",
    responseId: "RSP-005",
    riskId: "RSK-004",
    riskName: "Business Email Compromise",
    riskSeverity: "High",
    strategy: "Mitigate",
    status: "Implemented",
    rationale: "High-impact financial risk mitigated through technical controls and process improvements",
    targetRiskScore: 6,
    currentRiskScore: 6,
    originalRiskScore: 16,
    owner: "David Miller",
    ownerEmail: "david.miller@company.com",
    approver: "John Smith",
    approvedDate: "2024-02-01",
    actions: [
      { id: "act-5-1", actionId: "ACT-014", title: "Implement DMARC/DKIM/SPF", description: "Configure email authentication protocols", type: "Technology", status: "Completed", priority: "Critical", owner: "John Smith", ownerEmail: "john.smith@company.com", dueDate: "2024-03-15", completedDate: "2024-03-10", progress: 100, cost: 5000, notes: "DMARC policy at p=reject" },
      { id: "act-5-2", actionId: "ACT-015", title: "Payment verification process", description: "Implement dual authorization for payments over $10K", type: "Process Change", status: "Completed", priority: "Critical", owner: "David Miller", ownerEmail: "david.miller@company.com", dueDate: "2024-04-01", completedDate: "2024-03-28", progress: 100, cost: null, notes: "Process documented and trained" },
      { id: "act-5-3", actionId: "ACT-016", title: "Executive protection training", description: "Targeted BEC awareness for finance and executives", type: "Training", status: "Completed", priority: "High", owner: "Lisa Williams", ownerEmail: "lisa.williams@company.com", dueDate: "2024-05-31", completedDate: "2024-05-20", progress: 100, cost: 10000, notes: "100% completion rate" },
    ],
    targetDate: "2024-06-30",
    implementedDate: "2024-06-15",
    reviewDate: "2025-06-15",
    budget: 50000,
    actualCost: 15000,
    createdAt: "2024-01-25",
    updatedAt: "2024-12-10",
  },
  {
    id: "resp-6",
    responseId: "RSP-006",
    riskId: "RSK-012",
    riskName: "API Security Vulnerabilities",
    riskSeverity: "High",
    strategy: "Mitigate",
    status: "Active",
    rationale: "Critical APIs require hardening to protect customer data and system integrity",
    targetRiskScore: 4,
    currentRiskScore: 8,
    originalRiskScore: 12,
    owner: "Emily Brown",
    ownerEmail: "emily.brown@company.com",
    approver: "Sarah Johnson",
    approvedDate: "2024-06-15",
    actions: [
      { id: "act-6-1", actionId: "ACT-017", title: "API security testing", description: "Implement automated API security scanning in CI/CD", type: "Technology", status: "Completed", priority: "High", owner: "Emily Brown", ownerEmail: "emily.brown@company.com", dueDate: "2024-08-31", completedDate: "2024-08-20", progress: 100, cost: 40000, notes: "Integrated with GitLab pipeline" },
      { id: "act-6-2", actionId: "ACT-018", title: "API gateway implementation", description: "Deploy Kong API gateway for rate limiting and auth", type: "Technology", status: "In Progress", priority: "High", owner: "Emily Brown", ownerEmail: "emily.brown@company.com", dueDate: "2025-01-31", completedDate: null, progress: 50, cost: 60000, notes: "Development environment complete" },
      { id: "act-6-3", actionId: "ACT-019", title: "Input validation standards", description: "Develop and enforce API input validation standards", type: "Policy", status: "In Progress", priority: "Medium", owner: "Emily Brown", ownerEmail: "emily.brown@company.com", dueDate: "2025-02-28", completedDate: null, progress: 30, cost: null, notes: "Standards document in review" },
    ],
    targetDate: "2025-03-31",
    implementedDate: null,
    reviewDate: "2025-03-01",
    budget: 120000,
    actualCost: 40000,
    createdAt: "2024-06-10",
    updatedAt: "2024-12-18",
  },
  {
    id: "resp-7",
    responseId: "RSP-007",
    riskId: "RSK-011",
    riskName: "Key Person Dependency",
    riskSeverity: "Medium",
    strategy: "Mitigate",
    status: "Active",
    rationale: "Reduce operational risk through knowledge transfer and succession planning",
    targetRiskScore: 4,
    currentRiskScore: 6,
    originalRiskScore: 9,
    owner: "Lisa Williams",
    ownerEmail: "lisa.williams@company.com",
    approver: "Thomas Brown",
    approvedDate: "2024-05-20",
    actions: [
      { id: "act-7-1", actionId: "ACT-020", title: "Knowledge documentation", description: "Document critical processes and procedures", type: "Process Change", status: "In Progress", priority: "Medium", owner: "Lisa Williams", ownerEmail: "lisa.williams@company.com", dueDate: "2025-03-31", completedDate: null, progress: 45, cost: null, notes: "15 of 33 critical processes documented" },
      { id: "act-7-2", actionId: "ACT-021", title: "Cross-training program", description: "Implement cross-training for key roles", type: "Training", status: "In Progress", priority: "Medium", owner: "Lisa Williams", ownerEmail: "lisa.williams@company.com", dueDate: "2025-06-30", completedDate: null, progress: 25, cost: 20000, notes: "5 key roles identified" },
      { id: "act-7-3", actionId: "ACT-022", title: "Succession planning", description: "Develop succession plans for critical positions", type: "Policy", status: "Not Started", priority: "Medium", owner: "Lisa Williams", ownerEmail: "lisa.williams@company.com", dueDate: "2025-09-30", completedDate: null, progress: 0, cost: null, notes: null },
    ],
    targetDate: "2025-09-30",
    implementedDate: null,
    reviewDate: "2025-04-30",
    budget: 40000,
    actualCost: 5000,
    createdAt: "2024-05-15",
    updatedAt: "2024-12-01",
  },
  {
    id: "resp-8",
    responseId: "RSP-008",
    riskId: "RSK-020",
    riskName: "Market Competition Risk",
    riskSeverity: "Medium",
    strategy: "Accept",
    status: "Implemented",
    rationale: "Strategic risk accepted with monitoring; competitive response handled through business strategy",
    targetRiskScore: 9,
    currentRiskScore: 6,
    originalRiskScore: 9,
    owner: "James Wilson",
    ownerEmail: "james.wilson@company.com",
    approver: "Thomas Brown",
    approvedDate: "2024-07-15",
    actions: [
      { id: "act-8-1", actionId: "ACT-023", title: "Competitive monitoring", description: "Establish quarterly competitive analysis process", type: "Process Change", status: "Completed", priority: "Medium", owner: "James Wilson", ownerEmail: "james.wilson@company.com", dueDate: "2024-08-31", completedDate: "2024-08-25", progress: 100, cost: 15000, notes: "Process established with marketing" },
      { id: "act-8-2", actionId: "ACT-024", title: "Document risk acceptance", description: "Board-level risk acceptance documentation", type: "Policy", status: "Completed", priority: "Low", owner: "James Wilson", ownerEmail: "james.wilson@company.com", dueDate: "2024-08-15", completedDate: "2024-08-10", progress: 100, cost: null, notes: "Presented to board Q3" },
    ],
    targetDate: "2024-09-30",
    implementedDate: "2024-09-01",
    reviewDate: "2025-09-01",
    budget: 20000,
    actualCost: 15000,
    createdAt: "2024-07-10",
    updatedAt: "2024-12-01",
  },
  {
    id: "resp-9",
    responseId: "RSP-009",
    riskId: "RSK-018",
    riskName: "Zero-Day Vulnerability Exploitation",
    riskSeverity: "Critical",
    strategy: "Mitigate",
    status: "Active",
    rationale: "Defense-in-depth approach to minimize impact of unknown vulnerabilities",
    targetRiskScore: 6,
    currentRiskScore: 8,
    originalRiskScore: 10,
    owner: "John Smith",
    ownerEmail: "john.smith@company.com",
    approver: "Sarah Johnson",
    approvedDate: "2024-07-01",
    actions: [
      { id: "act-9-1", actionId: "ACT-025", title: "Threat intelligence subscription", description: "Subscribe to premium threat intelligence feeds", type: "Technology", status: "Completed", priority: "High", owner: "John Smith", ownerEmail: "john.smith@company.com", dueDate: "2024-08-15", completedDate: "2024-08-01", progress: 100, cost: 50000, notes: "Mandiant and CrowdStrike feeds active" },
      { id: "act-9-2", actionId: "ACT-026", title: "Rapid patching process", description: "Implement 24-hour critical patch deployment capability", type: "Process Change", status: "In Progress", priority: "Critical", owner: "Sarah Johnson", ownerEmail: "sarah.johnson@company.com", dueDate: "2025-01-31", completedDate: null, progress: 70, cost: 30000, notes: "Automated patching for 80% of systems" },
      { id: "act-9-3", actionId: "ACT-027", title: "Application whitelisting", description: "Deploy application control on critical servers", type: "Technology", status: "In Progress", priority: "High", owner: "John Smith", ownerEmail: "john.smith@company.com", dueDate: "2025-03-31", completedDate: null, progress: 35, cost: 40000, notes: "Pilot complete, rollout in progress" },
    ],
    targetDate: "2025-03-31",
    implementedDate: null,
    reviewDate: "2025-02-15",
    budget: 150000,
    actualCost: 80000,
    createdAt: "2024-06-25",
    updatedAt: "2024-12-20",
  },
  {
    id: "resp-10",
    responseId: "RSP-010",
    riskId: "RSK-006",
    riskName: "Critical System Downtime",
    riskSeverity: "High",
    strategy: "Mitigate",
    status: "Implemented",
    rationale: "Business-critical systems require high availability architecture",
    targetRiskScore: 4,
    currentRiskScore: 4,
    originalRiskScore: 12,
    owner: "Sarah Johnson",
    ownerEmail: "sarah.johnson@company.com",
    approver: "Thomas Brown",
    approvedDate: "2024-02-15",
    actions: [
      { id: "act-10-1", actionId: "ACT-028", title: "Multi-region deployment", description: "Deploy production systems across multiple AWS regions", type: "Technology", status: "Completed", priority: "Critical", owner: "Sarah Johnson", ownerEmail: "sarah.johnson@company.com", dueDate: "2024-06-30", completedDate: "2024-06-15", progress: 100, cost: 200000, notes: "Active-active in us-east-1 and us-west-2" },
      { id: "act-10-2", actionId: "ACT-029", title: "Auto-scaling implementation", description: "Configure auto-scaling for all production workloads", type: "Technology", status: "Completed", priority: "High", owner: "Emily Brown", ownerEmail: "emily.brown@company.com", dueDate: "2024-05-31", completedDate: "2024-05-20", progress: 100, cost: 15000, notes: "All services auto-scaling enabled" },
      { id: "act-10-3", actionId: "ACT-030", title: "Monitoring enhancement", description: "Implement comprehensive observability stack", type: "Technology", status: "Completed", priority: "High", owner: "Sarah Johnson", ownerEmail: "sarah.johnson@company.com", dueDate: "2024-07-31", completedDate: "2024-07-25", progress: 100, cost: 45000, notes: "Datadog full stack monitoring" },
    ],
    targetDate: "2024-08-31",
    implementedDate: "2024-08-01",
    reviewDate: "2025-08-01",
    budget: 300000,
    actualCost: 260000,
    createdAt: "2024-02-10",
    updatedAt: "2024-12-05",
  },
];

// Response Statistics Helper
export function getResponseStats() {
  const total = riskResponses.length;
  const byStrategy = {
    mitigate: riskResponses.filter((r) => r.strategy === "Mitigate").length,
    transfer: riskResponses.filter((r) => r.strategy === "Transfer").length,
    accept: riskResponses.filter((r) => r.strategy === "Accept").length,
    avoid: riskResponses.filter((r) => r.strategy === "Avoid").length,
  };
  const byStatus = {
    draft: riskResponses.filter((r) => r.status === "Draft").length,
    active: riskResponses.filter((r) => r.status === "Active").length,
    implemented: riskResponses.filter((r) => r.status === "Implemented").length,
    underReview: riskResponses.filter((r) => r.status === "Under Review").length,
    closed: riskResponses.filter((r) => r.status === "Closed").length,
  };

  const allActions = riskResponses.flatMap((r) => r.actions);
  const totalActions = allActions.length;
  const completedActions = allActions.filter((a) => a.status === "Completed").length;
  const overdueActions = allActions.filter((a) => a.status === "Overdue" || (a.status !== "Completed" && a.status !== "Cancelled" && new Date(a.dueDate) < new Date())).length;
  const inProgressActions = allActions.filter((a) => a.status === "In Progress").length;

  const totalBudget = riskResponses.reduce((sum, r) => sum + (r.budget || 0), 0);
  const totalActualCost = riskResponses.reduce((sum, r) => sum + (r.actualCost || 0), 0);

  const avgRiskReduction = riskResponses.reduce((sum, r) => {
    const reduction = ((r.originalRiskScore - r.currentRiskScore) / r.originalRiskScore) * 100;
    return sum + reduction;
  }, 0) / total;

  return {
    total,
    byStrategy,
    byStatus,
    totalActions,
    completedActions,
    overdueActions,
    inProgressActions,
    actionCompletionRate: Math.round((completedActions / totalActions) * 100),
    totalBudget,
    totalActualCost,
    budgetUtilization: Math.round((totalActualCost / totalBudget) * 100),
    avgRiskReduction: Math.round(avgRiskReduction),
  };
}

// Get responses by strategy
export function getResponsesByStrategy(strategy: ResponseStrategy): RiskResponse[] {
  return riskResponses.filter((r) => r.strategy === strategy);
}

// Get response by ID
export function getResponseById(id: string): RiskResponse | undefined {
  return riskResponses.find((r) => r.id === id || r.responseId === id);
}

// Get response for a specific risk
export function getResponseForRisk(riskId: string): RiskResponse | undefined {
  return riskResponses.find((r) => r.riskId === riskId);
}

// Get all actions across responses
export function getAllActions(): (RiskAction & { responseId: string; riskName: string })[] {
  return riskResponses.flatMap((r) =>
    r.actions.map((a) => ({ ...a, responseId: r.responseId, riskName: r.riskName }))
  );
}

// Get overdue actions
export function getOverdueActions(): (RiskAction & { responseId: string; riskName: string })[] {
  return getAllActions().filter(
    (a) => a.status !== "Completed" && a.status !== "Cancelled" && new Date(a.dueDate) < new Date()
  );
}

// ============================================================================
// RISK SETTINGS DATA
// ============================================================================

export interface RiskSetting {
  id: string;
  name: string;
  description: string;
  type: "toggle" | "select" | "number" | "text" | "multiselect";
  value: boolean | string | number | string[];
  options?: { label: string; value: string }[];
}

export interface RiskSettingCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  settings: RiskSetting[];
}

export interface RiskCategoryConfig {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  enabled: boolean;
  riskCount: number;
  createdAt: string;
}

export interface RiskLikelihoodLevel {
  level: number;
  name: string;
  description: string;
  probability: string;
  color: string;
}

export interface RiskImpactLevel {
  level: number;
  name: string;
  description: string;
  financialImpact: string;
  color: string;
}

export interface RiskMatrixThreshold {
  id: string;
  name: string;
  minScore: number;
  maxScore: number;
  color: string;
  description: string;
  actionRequired: string;
}

export interface RiskWorkflow {
  id: string;
  name: string;
  description: string;
  trigger: "risk_created" | "risk_updated" | "assessment_due" | "response_overdue" | "threshold_exceeded" | "periodic_review";
  enabled: boolean;
  approvalRequired: boolean;
  notifications: boolean;
  escalationEnabled: boolean;
  escalationDays: number | null;
  steps: {
    id: string;
    order: number;
    name: string;
    type: "notification" | "approval" | "assignment" | "escalation" | "status_change" | "automation";
    assigneeRole?: string;
    dueInDays?: number;
    condition?: string;
  }[];
}

export interface RiskNotificationRule {
  id: string;
  name: string;
  description: string;
  event: "risk_created" | "risk_updated" | "assessment_due" | "assessment_overdue" | "response_due" | "response_overdue" | "threshold_exceeded" | "weekly_digest" | "monthly_report";
  enabled: boolean;
  channels: ("email" | "in_app" | "slack" | "teams")[];
  recipientRoles: string[];
  frequency?: "immediate" | "daily" | "weekly";
  conditions?: string;
}

export interface RiskIntegration {
  id: string;
  name: string;
  provider: string;
  type: "grc_platform" | "ticketing" | "compliance" | "threat_intel" | "vulnerability" | "siem";
  status: "connected" | "disconnected" | "error" | "pending";
  config: {
    endpoint: string;
    syncDirection: "import" | "export" | "bidirectional";
    apiKeyConfigured: boolean;
    mappingConfigured: boolean;
  };
  syncFrequency: string;
  lastSync: string | null;
  risksImported: number;
  createdAt: string;
}

// Risk Settings Categories with Settings
export const riskSettingsCategories: RiskSettingCategory[] = [
  {
    id: "general",
    name: "General Settings",
    description: "Basic risk management configuration",
    icon: "Settings",
    settings: [
      {
        id: "risk-id-prefix",
        name: "Risk ID Prefix",
        description: "Prefix used for auto-generated risk IDs",
        type: "text",
        value: "RSK-",
      },
      {
        id: "risk-id-digits",
        name: "Risk ID Digits",
        description: "Number of digits in the risk ID sequence",
        type: "number",
        value: 3,
      },
      {
        id: "default-owner-assignment",
        name: "Default Owner Assignment",
        description: "Automatically assign risk owner based on department",
        type: "toggle",
        value: true,
      },
      {
        id: "require-description",
        name: "Require Description",
        description: "Make risk description a required field",
        type: "toggle",
        value: true,
      },
      {
        id: "default-risk-status",
        name: "Default Risk Status",
        description: "Initial status for newly created risks",
        type: "select",
        value: "Open",
        options: [
          { label: "Open", value: "Open" },
          { label: "Draft", value: "Draft" },
          { label: "Pending Review", value: "Pending Review" },
        ],
      },
      {
        id: "allow-duplicate-risks",
        name: "Allow Duplicate Risk Names",
        description: "Permit multiple risks with the same name",
        type: "toggle",
        value: false,
      },
    ],
  },
  {
    id: "scoring",
    name: "Risk Scoring",
    description: "Configure risk scoring methodology and calculations",
    icon: "Calculator",
    settings: [
      {
        id: "scoring-method",
        name: "Scoring Method",
        description: "Method used to calculate overall risk score",
        type: "select",
        value: "multiplication",
        options: [
          { label: "Multiplication (L × I)", value: "multiplication" },
          { label: "Addition (L + I)", value: "addition" },
          { label: "Weighted Average", value: "weighted" },
          { label: "Maximum Value", value: "maximum" },
        ],
      },
      {
        id: "likelihood-scale",
        name: "Likelihood Scale",
        description: "Number of levels in the likelihood scale",
        type: "select",
        value: "5",
        options: [
          { label: "3 Levels (Low/Medium/High)", value: "3" },
          { label: "5 Levels (1-5)", value: "5" },
          { label: "7 Levels (1-7)", value: "7" },
        ],
      },
      {
        id: "impact-scale",
        name: "Impact Scale",
        description: "Number of levels in the impact scale",
        type: "select",
        value: "5",
        options: [
          { label: "3 Levels (Low/Medium/High)", value: "3" },
          { label: "5 Levels (1-5)", value: "5" },
          { label: "7 Levels (1-7)", value: "7" },
        ],
      },
      {
        id: "residual-risk-calculation",
        name: "Residual Risk Calculation",
        description: "Automatically calculate residual risk based on control effectiveness",
        type: "toggle",
        value: true,
      },
      {
        id: "control-effectiveness-weight",
        name: "Control Effectiveness Weight",
        description: "How much control effectiveness reduces inherent risk (%)",
        type: "number",
        value: 60,
      },
    ],
  },
  {
    id: "assessment",
    name: "Assessment Configuration",
    description: "Risk assessment workflow and requirements",
    icon: "ClipboardCheck",
    settings: [
      {
        id: "require-assessment",
        name: "Require Initial Assessment",
        description: "New risks must have an assessment before approval",
        type: "toggle",
        value: true,
      },
      {
        id: "assessment-frequency",
        name: "Reassessment Frequency",
        description: "How often risks should be reassessed",
        type: "select",
        value: "quarterly",
        options: [
          { label: "Monthly", value: "monthly" },
          { label: "Quarterly", value: "quarterly" },
          { label: "Semi-Annually", value: "semi-annually" },
          { label: "Annually", value: "annually" },
        ],
      },
      {
        id: "require-evidence",
        name: "Require Assessment Evidence",
        description: "Assessors must attach supporting evidence",
        type: "toggle",
        value: false,
      },
      {
        id: "assessment-approval",
        name: "Assessment Approval Required",
        description: "Assessments require manager approval",
        type: "toggle",
        value: true,
      },
      {
        id: "auto-escalate-overdue",
        name: "Auto-Escalate Overdue Assessments",
        description: "Automatically escalate overdue assessments",
        type: "toggle",
        value: true,
      },
      {
        id: "escalation-days",
        name: "Escalation After (Days)",
        description: "Days after due date before escalation",
        type: "number",
        value: 7,
      },
    ],
  },
  {
    id: "response",
    name: "Response Settings",
    description: "Risk response and treatment configuration",
    icon: "Shield",
    settings: [
      {
        id: "require-response-plan",
        name: "Require Response Plan",
        description: "High and Critical risks must have a response plan",
        type: "toggle",
        value: true,
      },
      {
        id: "default-response-strategy",
        name: "Default Response Strategy",
        description: "Default strategy for new response plans",
        type: "select",
        value: "Mitigate",
        options: [
          { label: "Mitigate", value: "Mitigate" },
          { label: "Transfer", value: "Transfer" },
          { label: "Accept", value: "Accept" },
          { label: "Avoid", value: "Avoid" },
        ],
      },
      {
        id: "require-budget",
        name: "Require Budget Estimate",
        description: "Response plans must include budget estimates",
        type: "toggle",
        value: true,
      },
      {
        id: "require-target-date",
        name: "Require Target Date",
        description: "Response plans must have a target completion date",
        type: "toggle",
        value: true,
      },
      {
        id: "action-tracking",
        name: "Action Item Tracking",
        description: "Enable detailed action item tracking for responses",
        type: "toggle",
        value: true,
      },
      {
        id: "acceptance-approval-level",
        name: "Risk Acceptance Approval Level",
        description: "Minimum approval level for risk acceptance",
        type: "select",
        value: "director",
        options: [
          { label: "Manager", value: "manager" },
          { label: "Director", value: "director" },
          { label: "VP/Executive", value: "executive" },
          { label: "Board", value: "board" },
        ],
      },
    ],
  },
  {
    id: "thresholds",
    name: "Risk Thresholds",
    description: "Define risk appetite and tolerance levels",
    icon: "AlertTriangle",
    settings: [
      {
        id: "risk-appetite",
        name: "Organization Risk Appetite",
        description: "Overall organizational risk appetite level",
        type: "select",
        value: "moderate",
        options: [
          { label: "Conservative", value: "conservative" },
          { label: "Moderate", value: "moderate" },
          { label: "Aggressive", value: "aggressive" },
        ],
      },
      {
        id: "critical-threshold",
        name: "Critical Risk Threshold",
        description: "Minimum score for Critical classification",
        type: "number",
        value: 20,
      },
      {
        id: "high-threshold",
        name: "High Risk Threshold",
        description: "Minimum score for High classification",
        type: "number",
        value: 15,
      },
      {
        id: "medium-threshold",
        name: "Medium Risk Threshold",
        description: "Minimum score for Medium classification",
        type: "number",
        value: 8,
      },
      {
        id: "auto-escalate-critical",
        name: "Auto-Escalate Critical Risks",
        description: "Automatically escalate risks exceeding critical threshold",
        type: "toggle",
        value: true,
      },
      {
        id: "board-reporting-threshold",
        name: "Board Reporting Threshold",
        description: "Minimum score for mandatory board reporting",
        type: "number",
        value: 20,
      },
    ],
  },
  {
    id: "reporting",
    name: "Reporting & Analytics",
    description: "Configure risk reporting and dashboards",
    icon: "BarChart3",
    settings: [
      {
        id: "dashboard-refresh",
        name: "Dashboard Auto-Refresh",
        description: "Automatically refresh dashboard data",
        type: "toggle",
        value: true,
      },
      {
        id: "refresh-interval",
        name: "Refresh Interval (minutes)",
        description: "How often to refresh dashboard data",
        type: "number",
        value: 5,
      },
      {
        id: "default-date-range",
        name: "Default Report Date Range",
        description: "Default time period for reports",
        type: "select",
        value: "90days",
        options: [
          { label: "Last 30 Days", value: "30days" },
          { label: "Last 90 Days", value: "90days" },
          { label: "Last 6 Months", value: "6months" },
          { label: "Last Year", value: "1year" },
        ],
      },
      {
        id: "show-trend-analysis",
        name: "Show Trend Analysis",
        description: "Display risk trend charts on dashboard",
        type: "toggle",
        value: true,
      },
      {
        id: "export-formats",
        name: "Export Formats",
        description: "Available formats for report export",
        type: "multiselect",
        value: ["pdf", "excel", "csv"],
        options: [
          { label: "PDF", value: "pdf" },
          { label: "Excel", value: "excel" },
          { label: "CSV", value: "csv" },
          { label: "Word", value: "word" },
          { label: "PowerPoint", value: "ppt" },
        ],
      },
    ],
  },
];

// Risk Category Configurations (for settings page)
export const riskCategoryConfigs: RiskCategoryConfig[] = [
  { id: "cat-1", name: "Cybersecurity", description: "Threats to information systems, data, and digital assets", color: "#ef4444", icon: "Shield", enabled: true, riskCount: 8, createdAt: "2024-01-15" },
  { id: "cat-2", name: "Operational", description: "Risks arising from business operations and processes", color: "#f97316", icon: "Cog", enabled: true, riskCount: 6, createdAt: "2024-01-15" },
  { id: "cat-3", name: "Compliance", description: "Regulatory and legal compliance risks", color: "#8b5cf6", icon: "Scale", enabled: true, riskCount: 4, createdAt: "2024-01-15" },
  { id: "cat-4", name: "Financial", description: "Risks affecting financial performance and assets", color: "#22c55e", icon: "DollarSign", enabled: true, riskCount: 3, createdAt: "2024-01-15" },
  { id: "cat-5", name: "Strategic", description: "Risks to strategic objectives and competitive position", color: "#3b82f6", icon: "Target", enabled: true, riskCount: 2, createdAt: "2024-01-15" },
  { id: "cat-6", name: "Reputational", description: "Risks to brand, reputation, and stakeholder trust", color: "#ec4899", icon: "Users", enabled: true, riskCount: 2, createdAt: "2024-01-15" },
  { id: "cat-7", name: "Technology", description: "IT infrastructure and technology failure risks", color: "#06b6d4", icon: "Server", enabled: true, riskCount: 4, createdAt: "2024-01-15" },
  { id: "cat-8", name: "Third Party", description: "Vendor, supplier, and partner related risks", color: "#a855f7", icon: "Link", enabled: true, riskCount: 3, createdAt: "2024-01-15" },
  { id: "cat-9", name: "Environmental", description: "Climate, natural disaster, and environmental risks", color: "#10b981", icon: "Leaf", enabled: true, riskCount: 1, createdAt: "2024-01-15" },
  { id: "cat-10", name: "Human Resources", description: "Workforce, talent, and employee-related risks", color: "#f59e0b", icon: "UserCog", enabled: true, riskCount: 2, createdAt: "2024-01-15" },
  { id: "cat-11", name: "Legal", description: "Litigation, contracts, and legal liability risks", color: "#6366f1", icon: "Gavel", enabled: false, riskCount: 0, createdAt: "2024-02-01" },
  { id: "cat-12", name: "Project", description: "Project execution and delivery risks", color: "#14b8a6", icon: "FolderKanban", enabled: false, riskCount: 0, createdAt: "2024-02-01" },
];

// Likelihood Levels
export const riskLikelihoodLevels: RiskLikelihoodLevel[] = [
  { level: 1, name: "Rare", description: "Highly unlikely to occur", probability: "<5%", color: "#22c55e" },
  { level: 2, name: "Unlikely", description: "Could occur but not expected", probability: "5-20%", color: "#84cc16" },
  { level: 3, name: "Possible", description: "Might occur at some point", probability: "20-50%", color: "#eab308" },
  { level: 4, name: "Likely", description: "Will probably occur", probability: "50-80%", color: "#f97316" },
  { level: 5, name: "Almost Certain", description: "Expected to occur", probability: ">80%", color: "#ef4444" },
];

// Impact Levels
export const riskImpactLevels: RiskImpactLevel[] = [
  { level: 1, name: "Negligible", description: "Minimal impact, easily absorbed", financialImpact: "<$10K", color: "#22c55e" },
  { level: 2, name: "Minor", description: "Some impact, manageable disruption", financialImpact: "$10K-$100K", color: "#84cc16" },
  { level: 3, name: "Moderate", description: "Significant impact, notable disruption", financialImpact: "$100K-$1M", color: "#eab308" },
  { level: 4, name: "Major", description: "Severe impact, major disruption", financialImpact: "$1M-$10M", color: "#f97316" },
  { level: 5, name: "Catastrophic", description: "Critical impact, threatens organization viability", financialImpact: ">$10M", color: "#ef4444" },
];

// Risk Matrix Thresholds
export const riskMatrixThresholds: RiskMatrixThreshold[] = [
  { id: "thresh-1", name: "Low", minScore: 1, maxScore: 7, color: "#22c55e", description: "Acceptable risk level", actionRequired: "Monitor and review periodically" },
  { id: "thresh-2", name: "Medium", minScore: 8, maxScore: 14, color: "#eab308", description: "Moderate risk requiring attention", actionRequired: "Implement controls, monitor regularly" },
  { id: "thresh-3", name: "High", minScore: 15, maxScore: 19, color: "#f97316", description: "Significant risk requiring action", actionRequired: "Develop response plan, escalate to management" },
  { id: "thresh-4", name: "Critical", minScore: 20, maxScore: 25, color: "#ef4444", description: "Unacceptable risk level", actionRequired: "Immediate action required, escalate to executives" },
];

// Risk Workflows
export const riskWorkflows: RiskWorkflow[] = [
  {
    id: "wf-1",
    name: "New Risk Approval Workflow",
    description: "Approval process for newly identified risks",
    trigger: "risk_created",
    enabled: true,
    approvalRequired: true,
    notifications: true,
    escalationEnabled: true,
    escalationDays: 5,
    steps: [
      { id: "step-1-1", order: 1, name: "Initial Review", type: "assignment", assigneeRole: "Risk Analyst", dueInDays: 2 },
      { id: "step-1-2", order: 2, name: "Validate Risk Details", type: "approval", assigneeRole: "Risk Manager", dueInDays: 3 },
      { id: "step-1-3", order: 3, name: "Notify Stakeholders", type: "notification" },
      { id: "step-1-4", order: 4, name: "Assign Risk Owner", type: "assignment", assigneeRole: "Department Head", dueInDays: 2 },
      { id: "step-1-5", order: 5, name: "Update Status to Open", type: "status_change" },
    ],
  },
  {
    id: "wf-2",
    name: "Critical Risk Escalation",
    description: "Automatic escalation for critical risks",
    trigger: "threshold_exceeded",
    enabled: true,
    approvalRequired: false,
    notifications: true,
    escalationEnabled: true,
    escalationDays: 1,
    steps: [
      { id: "step-2-1", order: 1, name: "Alert Risk Manager", type: "notification" },
      { id: "step-2-2", order: 2, name: "Escalate to CISO", type: "escalation", assigneeRole: "CISO", dueInDays: 1 },
      { id: "step-2-3", order: 3, name: "Executive Briefing", type: "notification", condition: "riskScore >= 20" },
      { id: "step-2-4", order: 4, name: "Require Response Plan", type: "automation" },
    ],
  },
  {
    id: "wf-3",
    name: "Assessment Due Reminder",
    description: "Automated reminders for upcoming risk assessments",
    trigger: "assessment_due",
    enabled: true,
    approvalRequired: false,
    notifications: true,
    escalationEnabled: true,
    escalationDays: 7,
    steps: [
      { id: "step-3-1", order: 1, name: "Send 14-Day Reminder", type: "notification", condition: "daysUntilDue == 14" },
      { id: "step-3-2", order: 2, name: "Send 7-Day Reminder", type: "notification", condition: "daysUntilDue == 7" },
      { id: "step-3-3", order: 3, name: "Send 3-Day Reminder", type: "notification", condition: "daysUntilDue == 3" },
      { id: "step-3-4", order: 4, name: "Escalate if Overdue", type: "escalation", assigneeRole: "Risk Manager", condition: "daysOverdue > 0" },
    ],
  },
  {
    id: "wf-4",
    name: "Response Plan Review",
    description: "Periodic review of active response plans",
    trigger: "periodic_review",
    enabled: true,
    approvalRequired: true,
    notifications: true,
    escalationEnabled: false,
    escalationDays: null,
    steps: [
      { id: "step-4-1", order: 1, name: "Generate Review List", type: "automation" },
      { id: "step-4-2", order: 2, name: "Assign Review Tasks", type: "assignment", assigneeRole: "Risk Owner", dueInDays: 14 },
      { id: "step-4-3", order: 3, name: "Update Progress", type: "status_change" },
      { id: "step-4-4", order: 4, name: "Manager Approval", type: "approval", assigneeRole: "Risk Manager", dueInDays: 5 },
      { id: "step-4-5", order: 5, name: "Close Review Cycle", type: "status_change" },
    ],
  },
  {
    id: "wf-5",
    name: "Risk Acceptance Workflow",
    description: "Formal approval process for risk acceptance decisions",
    trigger: "risk_updated",
    enabled: true,
    approvalRequired: true,
    notifications: true,
    escalationEnabled: true,
    escalationDays: 3,
    steps: [
      { id: "step-5-1", order: 1, name: "Document Justification", type: "assignment", assigneeRole: "Risk Owner", dueInDays: 5, condition: "responseType == 'Accept'" },
      { id: "step-5-2", order: 2, name: "Manager Review", type: "approval", assigneeRole: "Department Head", dueInDays: 3 },
      { id: "step-5-3", order: 3, name: "Director Approval", type: "approval", assigneeRole: "Director", dueInDays: 5, condition: "riskScore >= 12" },
      { id: "step-5-4", order: 4, name: "Executive Sign-Off", type: "approval", assigneeRole: "VP", dueInDays: 7, condition: "riskScore >= 16" },
      { id: "step-5-5", order: 5, name: "Record Acceptance", type: "automation" },
    ],
  },
];

// Risk Notification Rules
export const riskNotificationRules: RiskNotificationRule[] = [
  {
    id: "notif-1",
    name: "New Risk Alert",
    description: "Notify when a new risk is created",
    event: "risk_created",
    enabled: true,
    channels: ["email", "in_app"],
    recipientRoles: ["Risk Manager", "Risk Owner", "Department Head"],
    frequency: "immediate",
  },
  {
    id: "notif-2",
    name: "Critical Risk Alert",
    description: "Immediate notification for critical risks",
    event: "threshold_exceeded",
    enabled: true,
    channels: ["email", "in_app", "slack"],
    recipientRoles: ["CISO", "Risk Manager", "Executive Team"],
    frequency: "immediate",
    conditions: "riskScore >= 20",
  },
  {
    id: "notif-3",
    name: "Assessment Due Reminder",
    description: "Remind assessors of upcoming assessments",
    event: "assessment_due",
    enabled: true,
    channels: ["email", "in_app"],
    recipientRoles: ["Risk Assessor", "Risk Owner"],
    frequency: "daily",
  },
  {
    id: "notif-4",
    name: "Overdue Assessment Alert",
    description: "Alert when assessment is overdue",
    event: "assessment_overdue",
    enabled: true,
    channels: ["email", "in_app", "slack"],
    recipientRoles: ["Risk Manager", "Risk Owner", "Department Head"],
    frequency: "immediate",
  },
  {
    id: "notif-5",
    name: "Response Action Due",
    description: "Remind of upcoming response action deadlines",
    event: "response_due",
    enabled: true,
    channels: ["email", "in_app"],
    recipientRoles: ["Action Owner", "Risk Owner"],
    frequency: "daily",
  },
  {
    id: "notif-6",
    name: "Overdue Response Alert",
    description: "Alert when response actions are overdue",
    event: "response_overdue",
    enabled: true,
    channels: ["email", "in_app", "slack"],
    recipientRoles: ["Risk Manager", "Risk Owner", "Department Head"],
    frequency: "immediate",
  },
  {
    id: "notif-7",
    name: "Weekly Risk Digest",
    description: "Weekly summary of risk activities",
    event: "weekly_digest",
    enabled: true,
    channels: ["email"],
    recipientRoles: ["Risk Manager", "CISO", "Department Heads"],
    frequency: "weekly",
  },
  {
    id: "notif-8",
    name: "Monthly Risk Report",
    description: "Monthly executive risk report",
    event: "monthly_report",
    enabled: true,
    channels: ["email"],
    recipientRoles: ["Executive Team", "Board Members"],
    frequency: "weekly",
  },
];

// Risk Integrations
export const riskIntegrations: RiskIntegration[] = [
  {
    id: "int-1",
    name: "ServiceNow GRC",
    provider: "ServiceNow",
    type: "grc_platform",
    status: "connected",
    config: {
      endpoint: "https://company.service-now.com/api/now/grc",
      syncDirection: "bidirectional",
      apiKeyConfigured: true,
      mappingConfigured: true,
    },
    syncFrequency: "Every 15 minutes",
    lastSync: "2024-12-22T14:30:00",
    risksImported: 45,
    createdAt: "2024-06-01",
  },
  {
    id: "int-2",
    name: "Jira Service Management",
    provider: "Atlassian",
    type: "ticketing",
    status: "connected",
    config: {
      endpoint: "https://company.atlassian.net/rest/api/3",
      syncDirection: "export",
      apiKeyConfigured: true,
      mappingConfigured: true,
    },
    syncFrequency: "On demand",
    lastSync: "2024-12-22T12:00:00",
    risksImported: 0,
    createdAt: "2024-07-15",
  },
  {
    id: "int-3",
    name: "CrowdStrike Threat Intel",
    provider: "CrowdStrike",
    type: "threat_intel",
    status: "connected",
    config: {
      endpoint: "https://api.crowdstrike.com/intel/v2",
      syncDirection: "import",
      apiKeyConfigured: true,
      mappingConfigured: true,
    },
    syncFrequency: "Every hour",
    lastSync: "2024-12-22T15:00:00",
    risksImported: 12,
    createdAt: "2024-08-01",
  },
  {
    id: "int-4",
    name: "Qualys VMDR",
    provider: "Qualys",
    type: "vulnerability",
    status: "connected",
    config: {
      endpoint: "https://qualysapi.qualys.com/api/2.0",
      syncDirection: "import",
      apiKeyConfigured: true,
      mappingConfigured: true,
    },
    syncFrequency: "Daily",
    lastSync: "2024-12-22T06:00:00",
    risksImported: 28,
    createdAt: "2024-05-20",
  },
  {
    id: "int-5",
    name: "Splunk SIEM",
    provider: "Splunk",
    type: "siem",
    status: "error",
    config: {
      endpoint: "https://splunk.company.com:8089/services",
      syncDirection: "import",
      apiKeyConfigured: true,
      mappingConfigured: false,
    },
    syncFrequency: "Every 30 minutes",
    lastSync: "2024-12-20T18:45:00",
    risksImported: 8,
    createdAt: "2024-09-10",
  },
  {
    id: "int-6",
    name: "OneTrust Compliance",
    provider: "OneTrust",
    type: "compliance",
    status: "pending",
    config: {
      endpoint: "https://api.onetrust.com/v1",
      syncDirection: "bidirectional",
      apiKeyConfigured: false,
      mappingConfigured: false,
    },
    syncFrequency: "Not configured",
    lastSync: null,
    risksImported: 0,
    createdAt: "2024-12-01",
  },
];

// Risk Settings Stats Helper
export function getRiskSettingsStats() {
  const totalSettings = riskSettingsCategories.reduce((sum, cat) => sum + cat.settings.length, 0);
  const totalCategories = riskSettingsCategories.length;

  const enabledCategories = riskCategoryConfigs.filter(c => c.enabled).length;
  const totalRiskCategories = riskCategoryConfigs.length;
  const totalRisksInCategories = riskCategoryConfigs.reduce((sum, c) => sum + c.riskCount, 0);

  const enabledWorkflows = riskWorkflows.filter(w => w.enabled).length;
  const totalWorkflows = riskWorkflows.length;

  const enabledNotifications = riskNotificationRules.filter(n => n.enabled).length;
  const totalNotifications = riskNotificationRules.length;

  const connectedIntegrations = riskIntegrations.filter(i => i.status === "connected").length;
  const totalIntegrations = riskIntegrations.length;

  return {
    totalSettings,
    totalCategories,
    enabledCategories,
    totalRiskCategories,
    totalRisksInCategories,
    enabledWorkflows,
    totalWorkflows,
    enabledNotifications,
    totalNotifications,
    connectedIntegrations,
    totalIntegrations,
  };
}

// ============================================================================
// RISK REPORTS DATA
// ============================================================================

export interface RiskReportTemplate {
  id: string;
  name: string;
  description: string;
  category: "executive" | "operational" | "compliance" | "assessment" | "response" | "custom";
  type: "summary" | "detailed" | "trend" | "comparison" | "audit" | "heatmap";
  icon: string;
  formats: ("pdf" | "excel" | "csv" | "ppt")[];
  sections: string[];
  lastGenerated: string | null;
  generationCount: number;
  isFavorite: boolean;
  createdAt: string;
}

export interface RiskScheduledReport {
  id: string;
  templateId: string;
  templateName: string;
  frequency: "daily" | "weekly" | "monthly" | "quarterly";
  format: "pdf" | "excel" | "csv" | "ppt";
  recipients: string[];
  enabled: boolean;
  nextRun: string;
  lastRun: string | null;
  createdBy: string;
  createdAt: string;
}

export interface RiskGeneratedReport {
  id: string;
  templateId: string;
  templateName: string;
  generatedAt: string;
  generatedBy: string;
  format: "pdf" | "excel" | "csv" | "ppt";
  fileSize: string;
  status: "completed" | "processing" | "failed";
  downloadUrl: string | null;
  parameters: {
    dateRange: string;
    categories?: string[];
    severity?: string[];
  };
}

export interface RiskTrendSummary {
  month: string;
  totalRisks: number;
  newRisks: number;
  closedRisks: number;
  criticalRisks: number;
  highRisks: number;
  mediumRisks: number;
  lowRisks: number;
  avgRiskScore: number;
  mitigatedRisks: number;
}

export interface RiskExecutiveSummary {
  totalRisks: number;
  criticalRisks: number;
  highRisks: number;
  openRisks: number;
  mitigatedThisMonth: number;
  newThisMonth: number;
  overdueAssessments: number;
  overdueActions: number;
  avgResidualScore: number;
  riskReductionPercent: number;
  topRiskCategories: { name: string; count: number; percentage: number }[];
  topRiskDepartments: { name: string; count: number; riskScore: number }[];
}

// Risk Report Templates
export const riskReportTemplates: RiskReportTemplate[] = [
  {
    id: "rrt-1",
    name: "Executive Risk Summary",
    description: "High-level risk overview for executive leadership and board presentations",
    category: "executive",
    type: "summary",
    icon: "LayoutDashboard",
    formats: ["pdf", "ppt"],
    sections: ["Key Metrics", "Risk Heat Map", "Top 10 Risks", "Trend Analysis", "Recommendations"],
    lastGenerated: "2024-12-20T10:30:00",
    generationCount: 45,
    isFavorite: true,
    createdAt: "2024-01-15",
  },
  {
    id: "rrt-2",
    name: "Risk Register Export",
    description: "Complete export of all risks with detailed attributes and metadata",
    category: "operational",
    type: "detailed",
    icon: "FileText",
    formats: ["excel", "csv"],
    sections: ["All Risk Details", "Owners", "Controls", "Assessments", "Response Plans"],
    lastGenerated: "2024-12-21T14:00:00",
    generationCount: 128,
    isFavorite: true,
    createdAt: "2024-01-15",
  },
  {
    id: "rrt-3",
    name: "Risk Heat Map Report",
    description: "Visual risk matrix showing likelihood vs impact distribution",
    category: "executive",
    type: "heatmap",
    icon: "Grid3X3",
    formats: ["pdf", "ppt"],
    sections: ["5x5 Risk Matrix", "Category Distribution", "Severity Breakdown", "Movement Analysis"],
    lastGenerated: "2024-12-19T09:00:00",
    generationCount: 32,
    isFavorite: false,
    createdAt: "2024-02-01",
  },
  {
    id: "rrt-4",
    name: "Risk Trend Analysis",
    description: "Historical risk trends and patterns over time",
    category: "operational",
    type: "trend",
    icon: "TrendingUp",
    formats: ["pdf", "excel"],
    sections: ["Monthly Trends", "Category Trends", "Severity Changes", "Closure Rates", "Predictions"],
    lastGenerated: "2024-12-18T16:45:00",
    generationCount: 24,
    isFavorite: true,
    createdAt: "2024-03-01",
  },
  {
    id: "rrt-5",
    name: "Compliance Risk Report",
    description: "Risks mapped to regulatory frameworks and compliance requirements",
    category: "compliance",
    type: "detailed",
    icon: "Shield",
    formats: ["pdf", "excel"],
    sections: ["Framework Mapping", "Compliance Gaps", "Control Coverage", "Audit Findings", "Remediation Status"],
    lastGenerated: "2024-12-15T11:00:00",
    generationCount: 18,
    isFavorite: false,
    createdAt: "2024-02-15",
  },
  {
    id: "rrt-6",
    name: "Risk Assessment Summary",
    description: "Overview of all risk assessments with scoring details",
    category: "assessment",
    type: "summary",
    icon: "ClipboardCheck",
    formats: ["pdf", "excel"],
    sections: ["Assessment Overview", "Scoring Distribution", "Control Effectiveness", "Pending Assessments", "Overdue Items"],
    lastGenerated: "2024-12-20T08:30:00",
    generationCount: 36,
    isFavorite: false,
    createdAt: "2024-01-20",
  },
  {
    id: "rrt-7",
    name: "Response Plan Status",
    description: "Status and progress of all active risk response plans",
    category: "response",
    type: "summary",
    icon: "Target",
    formats: ["pdf", "excel"],
    sections: ["Active Plans", "Action Progress", "Budget Utilization", "Overdue Actions", "Completion Forecast"],
    lastGenerated: "2024-12-21T09:15:00",
    generationCount: 42,
    isFavorite: true,
    createdAt: "2024-01-25",
  },
  {
    id: "rrt-8",
    name: "Department Risk Report",
    description: "Risk breakdown by organizational department",
    category: "operational",
    type: "comparison",
    icon: "Users",
    formats: ["pdf", "excel", "ppt"],
    sections: ["Department Overview", "Risk Distribution", "Top Risks by Dept", "Cross-functional Risks", "Resource Allocation"],
    lastGenerated: "2024-12-17T14:30:00",
    generationCount: 21,
    isFavorite: false,
    createdAt: "2024-04-01",
  },
  {
    id: "rrt-9",
    name: "Quarterly Risk Review",
    description: "Comprehensive quarterly risk review for management",
    category: "executive",
    type: "detailed",
    icon: "Calendar",
    formats: ["pdf", "ppt"],
    sections: ["Executive Summary", "Quarterly Changes", "New Risks", "Closed Risks", "KRI Performance", "Next Quarter Outlook"],
    lastGenerated: "2024-12-01T10:00:00",
    generationCount: 8,
    isFavorite: true,
    createdAt: "2024-03-15",
  },
  {
    id: "rrt-10",
    name: "Risk Audit Trail",
    description: "Complete audit history of risk changes and activities",
    category: "compliance",
    type: "audit",
    icon: "History",
    formats: ["pdf", "excel", "csv"],
    sections: ["Change Log", "User Activities", "Approval History", "Status Changes", "Assessment History"],
    lastGenerated: "2024-12-19T15:00:00",
    generationCount: 15,
    isFavorite: false,
    createdAt: "2024-05-01",
  },
  {
    id: "rrt-11",
    name: "Third-Party Risk Report",
    description: "Risks associated with vendors and third-party relationships",
    category: "operational",
    type: "detailed",
    icon: "Link",
    formats: ["pdf", "excel"],
    sections: ["Vendor Risk Overview", "Critical Vendors", "Risk by Category", "Due Diligence Status", "Contract Risks"],
    lastGenerated: "2024-12-16T11:30:00",
    generationCount: 12,
    isFavorite: false,
    createdAt: "2024-06-01",
  },
  {
    id: "rrt-12",
    name: "Custom Risk Report",
    description: "Build your own report with customizable parameters",
    category: "custom",
    type: "detailed",
    icon: "Settings",
    formats: ["pdf", "excel", "csv"],
    sections: ["Customizable"],
    lastGenerated: "2024-12-18T13:00:00",
    generationCount: 56,
    isFavorite: false,
    createdAt: "2024-01-15",
  },
];

// Risk Scheduled Reports
export const riskScheduledReports: RiskScheduledReport[] = [
  {
    id: "rsr-1",
    templateId: "rrt-1",
    templateName: "Executive Risk Summary",
    frequency: "weekly",
    format: "pdf",
    recipients: ["ciso@company.com", "cro@company.com", "board@company.com"],
    enabled: true,
    nextRun: "2024-12-23T08:00:00",
    lastRun: "2024-12-16T08:00:00",
    createdBy: "Sarah Chen",
    createdAt: "2024-06-01",
  },
  {
    id: "rsr-2",
    templateId: "rrt-2",
    templateName: "Risk Register Export",
    frequency: "daily",
    format: "excel",
    recipients: ["risk-team@company.com"],
    enabled: true,
    nextRun: "2024-12-23T06:00:00",
    lastRun: "2024-12-22T06:00:00",
    createdBy: "Michael Park",
    createdAt: "2024-03-15",
  },
  {
    id: "rsr-3",
    templateId: "rrt-9",
    templateName: "Quarterly Risk Review",
    frequency: "quarterly",
    format: "ppt",
    recipients: ["executive-team@company.com", "board@company.com"],
    enabled: true,
    nextRun: "2025-01-01T09:00:00",
    lastRun: "2024-10-01T09:00:00",
    createdBy: "Sarah Chen",
    createdAt: "2024-04-01",
  },
  {
    id: "rsr-4",
    templateId: "rrt-7",
    templateName: "Response Plan Status",
    frequency: "weekly",
    format: "pdf",
    recipients: ["risk-managers@company.com", "dept-heads@company.com"],
    enabled: true,
    nextRun: "2024-12-23T07:00:00",
    lastRun: "2024-12-16T07:00:00",
    createdBy: "James Wilson",
    createdAt: "2024-05-15",
  },
  {
    id: "rsr-5",
    templateId: "rrt-5",
    templateName: "Compliance Risk Report",
    frequency: "monthly",
    format: "pdf",
    recipients: ["compliance@company.com", "legal@company.com", "audit@company.com"],
    enabled: true,
    nextRun: "2025-01-01T10:00:00",
    lastRun: "2024-12-01T10:00:00",
    createdBy: "Emily Watson",
    createdAt: "2024-02-20",
  },
  {
    id: "rsr-6",
    templateId: "rrt-4",
    templateName: "Risk Trend Analysis",
    frequency: "monthly",
    format: "excel",
    recipients: ["analytics@company.com", "risk-team@company.com"],
    enabled: false,
    nextRun: "2025-01-01T08:00:00",
    lastRun: "2024-11-01T08:00:00",
    createdBy: "David Kim",
    createdAt: "2024-07-01",
  },
];

// Risk Generated Reports
export const riskGeneratedReports: RiskGeneratedReport[] = [
  {
    id: "rgr-1",
    templateId: "rrt-1",
    templateName: "Executive Risk Summary",
    generatedAt: "2024-12-22T10:30:00",
    generatedBy: "Sarah Chen",
    format: "pdf",
    fileSize: "2.4 MB",
    status: "completed",
    downloadUrl: "/reports/executive-risk-summary-2024-12-22.pdf",
    parameters: { dateRange: "Last 30 days", severity: ["Critical", "High"] },
  },
  {
    id: "rgr-2",
    templateId: "rrt-2",
    templateName: "Risk Register Export",
    generatedAt: "2024-12-22T06:00:00",
    generatedBy: "System (Scheduled)",
    format: "excel",
    fileSize: "1.8 MB",
    status: "completed",
    downloadUrl: "/reports/risk-register-2024-12-22.xlsx",
    parameters: { dateRange: "Current", categories: ["All"] },
  },
  {
    id: "rgr-3",
    templateId: "rrt-3",
    templateName: "Risk Heat Map Report",
    generatedAt: "2024-12-21T14:15:00",
    generatedBy: "Michael Park",
    format: "pdf",
    fileSize: "3.1 MB",
    status: "completed",
    downloadUrl: "/reports/risk-heatmap-2024-12-21.pdf",
    parameters: { dateRange: "Current", categories: ["Cybersecurity", "Operational"] },
  },
  {
    id: "rgr-4",
    templateId: "rrt-7",
    templateName: "Response Plan Status",
    generatedAt: "2024-12-21T09:15:00",
    generatedBy: "System (Scheduled)",
    format: "pdf",
    fileSize: "1.5 MB",
    status: "completed",
    downloadUrl: "/reports/response-status-2024-12-21.pdf",
    parameters: { dateRange: "Active Plans" },
  },
  {
    id: "rgr-5",
    templateId: "rrt-4",
    templateName: "Risk Trend Analysis",
    generatedAt: "2024-12-20T16:45:00",
    generatedBy: "David Kim",
    format: "excel",
    fileSize: "890 KB",
    status: "completed",
    downloadUrl: "/reports/risk-trends-2024-12-20.xlsx",
    parameters: { dateRange: "Last 12 months" },
  },
  {
    id: "rgr-6",
    templateId: "rrt-12",
    templateName: "Custom Risk Report",
    generatedAt: "2024-12-22T11:00:00",
    generatedBy: "James Wilson",
    format: "pdf",
    fileSize: "0 KB",
    status: "processing",
    downloadUrl: null,
    parameters: { dateRange: "Last 90 days", categories: ["Technology", "Third Party"], severity: ["Critical", "High", "Medium"] },
  },
  {
    id: "rgr-7",
    templateId: "rrt-8",
    templateName: "Department Risk Report",
    generatedAt: "2024-12-20T10:00:00",
    generatedBy: "Emily Watson",
    format: "ppt",
    fileSize: "4.2 MB",
    status: "completed",
    downloadUrl: "/reports/dept-risk-2024-12-20.pptx",
    parameters: { dateRange: "Q4 2024" },
  },
  {
    id: "rgr-8",
    templateId: "rrt-5",
    templateName: "Compliance Risk Report",
    generatedAt: "2024-12-19T08:30:00",
    generatedBy: "Sarah Chen",
    format: "pdf",
    fileSize: "0 KB",
    status: "failed",
    downloadUrl: null,
    parameters: { dateRange: "Last 30 days" },
  },
  {
    id: "rgr-9",
    templateId: "rrt-6",
    templateName: "Risk Assessment Summary",
    generatedAt: "2024-12-20T08:30:00",
    generatedBy: "System (Scheduled)",
    format: "pdf",
    fileSize: "1.9 MB",
    status: "completed",
    downloadUrl: "/reports/assessment-summary-2024-12-20.pdf",
    parameters: { dateRange: "Last 30 days" },
  },
  {
    id: "rgr-10",
    templateId: "rrt-10",
    templateName: "Risk Audit Trail",
    generatedAt: "2024-12-19T15:00:00",
    generatedBy: "Compliance Bot",
    format: "csv",
    fileSize: "456 KB",
    status: "completed",
    downloadUrl: "/reports/audit-trail-2024-12-19.csv",
    parameters: { dateRange: "Last 7 days" },
  },
];

// Risk Trend Summary Data (12 months)
export const riskTrendSummaryData: RiskTrendSummary[] = [
  { month: "Jan 2024", totalRisks: 180, newRisks: 12, closedRisks: 8, criticalRisks: 8, highRisks: 25, mediumRisks: 62, lowRisks: 85, avgRiskScore: 11.2, mitigatedRisks: 5 },
  { month: "Feb 2024", totalRisks: 184, newRisks: 10, closedRisks: 6, criticalRisks: 9, highRisks: 27, mediumRisks: 60, lowRisks: 88, avgRiskScore: 11.5, mitigatedRisks: 4 },
  { month: "Mar 2024", totalRisks: 188, newRisks: 14, closedRisks: 10, criticalRisks: 10, highRisks: 28, mediumRisks: 58, lowRisks: 92, avgRiskScore: 11.8, mitigatedRisks: 7 },
  { month: "Apr 2024", totalRisks: 192, newRisks: 11, closedRisks: 7, criticalRisks: 9, highRisks: 30, mediumRisks: 61, lowRisks: 92, avgRiskScore: 11.6, mitigatedRisks: 6 },
  { month: "May 2024", totalRisks: 195, newRisks: 9, closedRisks: 6, criticalRisks: 8, highRisks: 29, mediumRisks: 63, lowRisks: 95, avgRiskScore: 11.3, mitigatedRisks: 5 },
  { month: "Jun 2024", totalRisks: 198, newRisks: 13, closedRisks: 10, criticalRisks: 7, highRisks: 28, mediumRisks: 65, lowRisks: 98, avgRiskScore: 10.9, mitigatedRisks: 8 },
  { month: "Jul 2024", totalRisks: 203, newRisks: 15, closedRisks: 10, criticalRisks: 8, highRisks: 31, mediumRisks: 64, lowRisks: 100, avgRiskScore: 11.1, mitigatedRisks: 6 },
  { month: "Aug 2024", totalRisks: 208, newRisks: 12, closedRisks: 7, criticalRisks: 9, highRisks: 32, mediumRisks: 66, lowRisks: 101, avgRiskScore: 11.4, mitigatedRisks: 5 },
  { month: "Sep 2024", totalRisks: 212, newRisks: 10, closedRisks: 6, criticalRisks: 8, highRisks: 30, mediumRisks: 68, lowRisks: 106, avgRiskScore: 10.8, mitigatedRisks: 7 },
  { month: "Oct 2024", totalRisks: 215, newRisks: 11, closedRisks: 8, criticalRisks: 7, highRisks: 29, mediumRisks: 70, lowRisks: 109, avgRiskScore: 10.5, mitigatedRisks: 9 },
  { month: "Nov 2024", totalRisks: 218, newRisks: 9, closedRisks: 6, criticalRisks: 6, highRisks: 28, mediumRisks: 72, lowRisks: 112, avgRiskScore: 10.2, mitigatedRisks: 8 },
  { month: "Dec 2024", totalRisks: 220, newRisks: 8, closedRisks: 6, criticalRisks: 5, highRisks: 27, mediumRisks: 74, lowRisks: 114, avgRiskScore: 9.8, mitigatedRisks: 10 },
];

// Risk Executive Summary
export const riskExecutiveSummary: RiskExecutiveSummary = {
  totalRisks: 220,
  criticalRisks: 5,
  highRisks: 27,
  openRisks: 145,
  mitigatedThisMonth: 10,
  newThisMonth: 8,
  overdueAssessments: 12,
  overdueActions: 8,
  avgResidualScore: 9.8,
  riskReductionPercent: 18,
  topRiskCategories: [
    { name: "Cybersecurity", percentage: 28, count: 62 },
    { name: "Operational", percentage: 22, count: 48 },
    { name: "Compliance", percentage: 16, count: 35 },
    { name: "Technology", percentage: 14, count: 31 },
    { name: "Third Party", percentage: 12, count: 26 },
    { name: "Other", percentage: 8, count: 18 },
  ],
  topRiskDepartments: [
    { name: "IT", count: 45, riskScore: 12.5 },
    { name: "Operations", count: 38, riskScore: 10.2 },
    { name: "Finance", count: 28, riskScore: 11.8 },
    { name: "HR", count: 22, riskScore: 8.5 },
    { name: "Legal", count: 18, riskScore: 9.2 },
  ],
};

// Risk Reports Stats Helper
export function getRiskReportsStats() {
  const totalTemplates = riskReportTemplates.length;
  const favoriteTemplates = riskReportTemplates.filter((t) => t.isFavorite).length;
  const totalGenerated = riskGeneratedReports.length;
  const completedReports = riskGeneratedReports.filter((r) => r.status === "completed").length;
  const failedReports = riskGeneratedReports.filter((r) => r.status === "failed").length;
  const processingReports = riskGeneratedReports.filter((r) => r.status === "processing").length;
  const scheduledReports = riskScheduledReports.length;
  const activeScheduled = riskScheduledReports.filter((r) => r.enabled).length;

  const totalGenerationCount = riskReportTemplates.reduce((sum, t) => sum + t.generationCount, 0);

  return {
    totalTemplates,
    favoriteTemplates,
    totalGenerated,
    completedReports,
    failedReports,
    processingReports,
    scheduledReports,
    activeScheduled,
    totalGenerationCount,
  };
}

// ==========================================
// Organization Context Data
// ==========================================

// Internal Context Factor
export interface InternalContextFactor {
  id: string;
  category: "governance" | "culture" | "capabilities" | "resources" | "information_systems" | "processes";
  name: string;
  description: string;
  details: string;
  status: "current" | "planned" | "under_review";
  impact: "positive" | "negative" | "neutral";
  impactLevel: "low" | "medium" | "high";
  lastReviewed: string;
  reviewedBy: string;
  relatedRisks: string[];
  createdAt: string;
  updatedAt: string;
}

// External Context Factor
export interface ExternalContextFactor {
  id: string;
  category: "regulatory" | "legal" | "economic" | "technological" | "social" | "competitive" | "environmental" | "political";
  name: string;
  description: string;
  details: string;
  status: "active" | "emerging" | "declining";
  trend: "increasing" | "stable" | "decreasing";
  impact: "positive" | "negative" | "neutral";
  impactLevel: "low" | "medium" | "high";
  timeframe: "immediate" | "short_term" | "medium_term" | "long_term";
  lastReviewed: string;
  reviewedBy: string;
  relatedRisks: string[];
  createdAt: string;
  updatedAt: string;
}

// Stakeholder
export interface Stakeholder {
  id: string;
  name: string;
  type: "internal" | "external";
  category: "executive" | "employee" | "customer" | "supplier" | "regulator" | "investor" | "partner" | "community";
  description: string;
  interests: string[];
  requirements: string[];
  influence: "low" | "medium" | "high";
  interest: "low" | "medium" | "high";
  engagementStrategy: string;
  primaryContact: string | null;
  contactEmail: string | null;
  lastEngagement: string | null;
  communicationFrequency: "weekly" | "monthly" | "quarterly" | "annually" | "as_needed";
  status: "active" | "inactive" | "prospective";
  createdAt: string;
  updatedAt: string;
}

// Strategic Objective
export interface StrategicObjective {
  id: string;
  name: string;
  description: string;
  category: "growth" | "financial" | "operational" | "customer" | "innovation" | "sustainability" | "compliance";
  priority: "low" | "medium" | "high" | "critical";
  status: "not_started" | "in_progress" | "on_track" | "at_risk" | "completed";
  progress: number;
  owner: string;
  targetDate: string;
  kpis: { name: string; target: string; current: string; unit: string }[];
  relatedRisks: string[];
  relatedInitiatives: string[];
  createdAt: string;
  updatedAt: string;
}

// Risk Appetite Statement
export interface RiskAppetiteStatement {
  id: string;
  category: string;
  statement: string;
  description: string;
  appetiteLevel: "averse" | "minimal" | "cautious" | "open" | "hungry";
  toleranceThreshold: string;
  currentExposure: "within" | "approaching" | "exceeding";
  metrics: { name: string; threshold: string; current: string }[];
  approvedBy: string;
  approvedDate: string;
  nextReviewDate: string;
  createdAt: string;
  updatedAt: string;
}

// SWOT Item
export interface SwotItem {
  id: string;
  type: "strength" | "weakness" | "opportunity" | "threat";
  title: string;
  description: string;
  impact: "low" | "medium" | "high";
  category: string;
  relatedObjectives: string[];
  actionItems: string[];
  status: "active" | "addressed" | "monitoring";
  createdAt: string;
  updatedAt: string;
}

// Internal Context Factors Data
export const internalContextFactors: InternalContextFactor[] = [
  {
    id: "icf-1",
    category: "governance",
    name: "Board Oversight Structure",
    description: "Corporate governance framework with independent board committees",
    details: "The organization maintains a robust governance structure with an independent Board of Directors, Audit Committee, Risk Committee, and Compensation Committee. Board meetings occur quarterly with risk updates presented monthly.",
    status: "current",
    impact: "positive",
    impactLevel: "high",
    lastReviewed: "2024-12-01",
    reviewedBy: "Sarah Chen",
    relatedRisks: ["RID0001", "RID0005"],
    createdAt: "2024-01-15",
    updatedAt: "2024-12-01",
  },
  {
    id: "icf-2",
    category: "governance",
    name: "Risk Management Framework",
    description: "Enterprise Risk Management program aligned with ISO 31000",
    details: "Comprehensive ERM framework covering risk identification, assessment, treatment, monitoring and reporting. Integrated with strategic planning and operational processes.",
    status: "current",
    impact: "positive",
    impactLevel: "high",
    lastReviewed: "2024-11-15",
    reviewedBy: "Michael Roberts",
    relatedRisks: ["RID0002", "RID0008"],
    createdAt: "2024-02-01",
    updatedAt: "2024-11-15",
  },
  {
    id: "icf-3",
    category: "culture",
    name: "Risk-Aware Culture",
    description: "Organizational culture promoting risk awareness and accountability",
    details: "Strong tone from the top with regular risk awareness training, clear escalation procedures, and incentive structures aligned with risk management objectives. Employee surveys indicate 85% understanding of risk responsibilities.",
    status: "current",
    impact: "positive",
    impactLevel: "medium",
    lastReviewed: "2024-10-20",
    reviewedBy: "Jennifer Walsh",
    relatedRisks: ["RID0012"],
    createdAt: "2024-03-10",
    updatedAt: "2024-10-20",
  },
  {
    id: "icf-4",
    category: "culture",
    name: "Change Management Capacity",
    description: "Organizational readiness for change and transformation",
    details: "Change fatigue observed following multiple recent initiatives. Change management framework in place but adoption varies across departments. Training backlog exists for new systems.",
    status: "under_review",
    impact: "negative",
    impactLevel: "medium",
    lastReviewed: "2024-11-30",
    reviewedBy: "David Park",
    relatedRisks: ["RID0015", "RID0018"],
    createdAt: "2024-04-05",
    updatedAt: "2024-11-30",
  },
  {
    id: "icf-5",
    category: "capabilities",
    name: "Technical Expertise",
    description: "Core technical competencies and skills within the organization",
    details: "Strong technical capabilities in cloud infrastructure, software development, and data analytics. Identified gaps in AI/ML expertise and cybersecurity specialists. Active recruitment and training programs underway.",
    status: "current",
    impact: "positive",
    impactLevel: "high",
    lastReviewed: "2024-12-10",
    reviewedBy: "Alex Thompson",
    relatedRisks: ["RID0003", "RID0007"],
    createdAt: "2024-01-20",
    updatedAt: "2024-12-10",
  },
  {
    id: "icf-6",
    category: "capabilities",
    name: "Vendor Management Capability",
    description: "Third-party risk management and vendor oversight capabilities",
    details: "Established vendor management program with due diligence processes, contract standards, and performance monitoring. 245 active vendors with tiered oversight based on criticality.",
    status: "current",
    impact: "positive",
    impactLevel: "medium",
    lastReviewed: "2024-11-25",
    reviewedBy: "Lisa Martinez",
    relatedRisks: ["RID0009", "RID0014"],
    createdAt: "2024-02-15",
    updatedAt: "2024-11-25",
  },
  {
    id: "icf-7",
    category: "resources",
    name: "Financial Resources",
    description: "Available capital and financial flexibility for risk mitigation",
    details: "Strong balance sheet with $50M available credit facility. Insurance coverage totaling $25M across cyber, D&O, and E&O policies. Budget allocation of $3.2M for risk management initiatives in FY2025.",
    status: "current",
    impact: "positive",
    impactLevel: "high",
    lastReviewed: "2024-12-05",
    reviewedBy: "Robert Kim",
    relatedRisks: ["RID0004", "RID0010"],
    createdAt: "2024-01-10",
    updatedAt: "2024-12-05",
  },
  {
    id: "icf-8",
    category: "resources",
    name: "Human Capital",
    description: "Workforce composition, skills, and capacity",
    details: "Total workforce of 847 employees across 12 locations. Current vacancy rate of 8% with key positions in security and compliance unfilled. Turnover rate of 12% annually.",
    status: "under_review",
    impact: "negative",
    impactLevel: "medium",
    lastReviewed: "2024-12-15",
    reviewedBy: "Patricia Brown",
    relatedRisks: ["RID0011", "RID0016"],
    createdAt: "2024-03-01",
    updatedAt: "2024-12-15",
  },
  {
    id: "icf-9",
    category: "information_systems",
    name: "IT Infrastructure",
    description: "Core technology infrastructure and systems architecture",
    details: "Hybrid cloud infrastructure with AWS and Azure deployments. 95% of applications cloud-hosted. Legacy ERP system scheduled for replacement in Q3 2025. Network segmentation and zero-trust architecture implemented.",
    status: "current",
    impact: "positive",
    impactLevel: "high",
    lastReviewed: "2024-12-12",
    reviewedBy: "James Wilson",
    relatedRisks: ["RID0006", "RID0013"],
    createdAt: "2024-02-10",
    updatedAt: "2024-12-12",
  },
  {
    id: "icf-10",
    category: "information_systems",
    name: "Data Management",
    description: "Data governance, quality, and protection capabilities",
    details: "Enterprise data governance program established with data stewards across business units. Data classification schema implemented. Data quality issues identified in customer and product data domains.",
    status: "under_review",
    impact: "neutral",
    impactLevel: "medium",
    lastReviewed: "2024-11-20",
    reviewedBy: "Emily Zhang",
    relatedRisks: ["RID0017", "RID0019"],
    createdAt: "2024-04-01",
    updatedAt: "2024-11-20",
  },
  {
    id: "icf-11",
    category: "processes",
    name: "Business Continuity Planning",
    description: "BCP and disaster recovery capabilities",
    details: "Comprehensive BCP covering critical business functions with RTOs ranging from 4-24 hours. Annual DR testing conducted. Identified gaps in supply chain continuity planning.",
    status: "current",
    impact: "positive",
    impactLevel: "high",
    lastReviewed: "2024-10-30",
    reviewedBy: "Mark Anderson",
    relatedRisks: ["RID0020", "RID0021"],
    createdAt: "2024-03-15",
    updatedAt: "2024-10-30",
  },
  {
    id: "icf-12",
    category: "processes",
    name: "Incident Response",
    description: "Security incident detection and response capabilities",
    details: "24/7 SOC with average detection time of 15 minutes and response time of 45 minutes. Incident response playbooks for 35 scenario types. Quarterly tabletop exercises conducted.",
    status: "current",
    impact: "positive",
    impactLevel: "high",
    lastReviewed: "2024-12-08",
    reviewedBy: "Chris Davis",
    relatedRisks: ["RID0022", "RID0023"],
    createdAt: "2024-02-20",
    updatedAt: "2024-12-08",
  },
];

// External Context Factors Data
export const externalContextFactors: ExternalContextFactor[] = [
  {
    id: "ecf-1",
    category: "regulatory",
    name: "GDPR Compliance Requirements",
    description: "EU General Data Protection Regulation requirements",
    details: "Ongoing compliance obligations for EU customer data including consent management, data subject rights, cross-border transfers, and breach notification. Recent guidance on AI and automated decision-making impacts planned features.",
    status: "active",
    trend: "stable",
    impact: "negative",
    impactLevel: "high",
    timeframe: "immediate",
    lastReviewed: "2024-12-10",
    reviewedBy: "Legal Team",
    relatedRisks: ["RID0001", "RID0017"],
    createdAt: "2024-01-15",
    updatedAt: "2024-12-10",
  },
  {
    id: "ecf-2",
    category: "regulatory",
    name: "SOX Compliance",
    description: "Sarbanes-Oxley Act requirements for financial reporting",
    details: "Annual SOX 404 compliance requirements for internal controls over financial reporting. IT general controls testing scope includes 45 applications. No material weaknesses identified in last audit.",
    status: "active",
    trend: "stable",
    impact: "neutral",
    impactLevel: "high",
    timeframe: "immediate",
    lastReviewed: "2024-11-30",
    reviewedBy: "Finance Team",
    relatedRisks: ["RID0004", "RID0010"],
    createdAt: "2024-02-01",
    updatedAt: "2024-11-30",
  },
  {
    id: "ecf-3",
    category: "regulatory",
    name: "Emerging AI Regulations",
    description: "Anticipated AI governance and transparency requirements",
    details: "EU AI Act implementation expected to impact AI-powered features. US state-level AI regulations emerging. Proactive assessment of algorithmic bias and transparency requirements underway.",
    status: "emerging",
    trend: "increasing",
    impact: "negative",
    impactLevel: "medium",
    timeframe: "medium_term",
    lastReviewed: "2024-12-15",
    reviewedBy: "Compliance Team",
    relatedRisks: ["RID0025", "RID0026"],
    createdAt: "2024-06-01",
    updatedAt: "2024-12-15",
  },
  {
    id: "ecf-4",
    category: "legal",
    name: "Intellectual Property Landscape",
    description: "Patent and IP litigation environment in software industry",
    details: "Active patent monitoring program covering 150+ competitor patents. Two pending patent disputes in discovery phase. IP insurance coverage of $10M.",
    status: "active",
    trend: "stable",
    impact: "negative",
    impactLevel: "medium",
    timeframe: "short_term",
    lastReviewed: "2024-11-20",
    reviewedBy: "Legal Team",
    relatedRisks: ["RID0027"],
    createdAt: "2024-03-10",
    updatedAt: "2024-11-20",
  },
  {
    id: "ecf-5",
    category: "legal",
    name: "Contract Liability Trends",
    description: "Evolving customer contract requirements and liability exposure",
    details: "Customers increasingly requiring unlimited liability for data breaches, expanded indemnification, and SLA guarantees. Contract negotiation cycles extending by 30% on average.",
    status: "active",
    trend: "increasing",
    impact: "negative",
    impactLevel: "medium",
    timeframe: "immediate",
    lastReviewed: "2024-12-05",
    reviewedBy: "Legal Team",
    relatedRisks: ["RID0028", "RID0029"],
    createdAt: "2024-04-15",
    updatedAt: "2024-12-05",
  },
  {
    id: "ecf-6",
    category: "economic",
    name: "Market Economic Conditions",
    description: "Macroeconomic environment and its impact on business",
    details: "Elevated interest rates impacting customer IT budgets. Enterprise software spending projected to grow 8% in 2025. Increased scrutiny on ROI and vendor consolidation trends.",
    status: "active",
    trend: "stable",
    impact: "negative",
    impactLevel: "medium",
    timeframe: "short_term",
    lastReviewed: "2024-12-12",
    reviewedBy: "Finance Team",
    relatedRisks: ["RID0030", "RID0031"],
    createdAt: "2024-01-20",
    updatedAt: "2024-12-12",
  },
  {
    id: "ecf-7",
    category: "economic",
    name: "Currency Exchange Volatility",
    description: "Foreign exchange rate fluctuations impacting international operations",
    details: "35% of revenue from international markets. EUR, GBP, and AUD exposure managed through natural hedging and forward contracts. 5% adverse rate movement would impact margins by $2.1M.",
    status: "active",
    trend: "increasing",
    impact: "negative",
    impactLevel: "medium",
    timeframe: "immediate",
    lastReviewed: "2024-12-08",
    reviewedBy: "Treasury Team",
    relatedRisks: ["RID0032"],
    createdAt: "2024-02-25",
    updatedAt: "2024-12-08",
  },
  {
    id: "ecf-8",
    category: "technological",
    name: "Cybersecurity Threat Landscape",
    description: "Evolving cyber threats targeting enterprise software",
    details: "Ransomware attacks on SaaS providers increased 150% YoY. Nation-state actors targeting supply chains. AI-powered attacks emerging as significant threat vector.",
    status: "active",
    trend: "increasing",
    impact: "negative",
    impactLevel: "high",
    timeframe: "immediate",
    lastReviewed: "2024-12-18",
    reviewedBy: "Security Team",
    relatedRisks: ["RID0006", "RID0022", "RID0023"],
    createdAt: "2024-01-10",
    updatedAt: "2024-12-18",
  },
  {
    id: "ecf-9",
    category: "technological",
    name: "AI/ML Technology Advancement",
    description: "Rapid advancement in AI and machine learning capabilities",
    details: "Generative AI capabilities creating new product opportunities and competitive pressures. Customer expectations for AI-powered features increasing. Internal AI adoption accelerating operational efficiency.",
    status: "active",
    trend: "increasing",
    impact: "positive",
    impactLevel: "high",
    timeframe: "immediate",
    lastReviewed: "2024-12-15",
    reviewedBy: "Product Team",
    relatedRisks: ["RID0025", "RID0033"],
    createdAt: "2024-03-05",
    updatedAt: "2024-12-15",
  },
  {
    id: "ecf-10",
    category: "technological",
    name: "Cloud Infrastructure Evolution",
    description: "Changes in cloud computing platforms and services",
    details: "Multi-cloud and edge computing trends requiring infrastructure adaptation. Cloud provider pricing changes impacting unit economics. New security and compliance certifications required for government sector expansion.",
    status: "active",
    trend: "stable",
    impact: "neutral",
    impactLevel: "medium",
    timeframe: "short_term",
    lastReviewed: "2024-11-28",
    reviewedBy: "Engineering Team",
    relatedRisks: ["RID0013", "RID0034"],
    createdAt: "2024-04-10",
    updatedAt: "2024-11-28",
  },
  {
    id: "ecf-11",
    category: "competitive",
    name: "GRC Market Competition",
    description: "Competitive dynamics in the GRC software market",
    details: "Market consolidation through M&A activity. Three major competitors launched AI-powered features. Price competition intensifying in mid-market segment. Differentiation through integrated risk intelligence.",
    status: "active",
    trend: "increasing",
    impact: "negative",
    impactLevel: "high",
    timeframe: "immediate",
    lastReviewed: "2024-12-10",
    reviewedBy: "Strategy Team",
    relatedRisks: ["RID0035", "RID0036"],
    createdAt: "2024-02-15",
    updatedAt: "2024-12-10",
  },
  {
    id: "ecf-12",
    category: "competitive",
    name: "Talent Competition",
    description: "Competition for skilled technology and compliance professionals",
    details: "Tight labor market for security, compliance, and AI/ML talent. Competitor compensation packages 15-20% higher in key roles. Remote work policies becoming competitive differentiator.",
    status: "active",
    trend: "stable",
    impact: "negative",
    impactLevel: "medium",
    timeframe: "immediate",
    lastReviewed: "2024-12-01",
    reviewedBy: "HR Team",
    relatedRisks: ["RID0011", "RID0016"],
    createdAt: "2024-03-20",
    updatedAt: "2024-12-01",
  },
  {
    id: "ecf-13",
    category: "social",
    name: "Data Privacy Expectations",
    description: "Evolving societal expectations around data privacy",
    details: "Increased consumer awareness of data privacy rights. ESG investors scrutinizing data practices. Trust and transparency becoming key brand differentiators.",
    status: "active",
    trend: "increasing",
    impact: "neutral",
    impactLevel: "medium",
    timeframe: "short_term",
    lastReviewed: "2024-11-25",
    reviewedBy: "Marketing Team",
    relatedRisks: ["RID0017", "RID0037"],
    createdAt: "2024-04-05",
    updatedAt: "2024-11-25",
  },
  {
    id: "ecf-14",
    category: "social",
    name: "Workforce Expectations",
    description: "Changing employee expectations and work patterns",
    details: "Hybrid work model expectations now standard. Emphasis on work-life balance and mental health support. DEI initiatives increasingly important for talent attraction.",
    status: "active",
    trend: "stable",
    impact: "neutral",
    impactLevel: "low",
    timeframe: "medium_term",
    lastReviewed: "2024-11-15",
    reviewedBy: "HR Team",
    relatedRisks: ["RID0016"],
    createdAt: "2024-05-01",
    updatedAt: "2024-11-15",
  },
  {
    id: "ecf-15",
    category: "environmental",
    name: "Climate Risk Considerations",
    description: "Climate change impacts on operations and stakeholder expectations",
    details: "Physical climate risks to data center operations assessed. Customer and investor expectations for carbon neutrality commitments. Sustainability reporting requirements emerging.",
    status: "emerging",
    trend: "increasing",
    impact: "negative",
    impactLevel: "low",
    timeframe: "long_term",
    lastReviewed: "2024-10-30",
    reviewedBy: "Operations Team",
    relatedRisks: ["RID0038"],
    createdAt: "2024-06-15",
    updatedAt: "2024-10-30",
  },
  {
    id: "ecf-16",
    category: "political",
    name: "Geopolitical Tensions",
    description: "International political dynamics affecting global operations",
    details: "Data localization requirements in certain jurisdictions. Export control considerations for encryption technologies. Supply chain restrictions impacting hardware procurement.",
    status: "active",
    trend: "increasing",
    impact: "negative",
    impactLevel: "medium",
    timeframe: "short_term",
    lastReviewed: "2024-12-05",
    reviewedBy: "Legal Team",
    relatedRisks: ["RID0039", "RID0040"],
    createdAt: "2024-03-25",
    updatedAt: "2024-12-05",
  },
];

// Stakeholders Data
export const stakeholders: Stakeholder[] = [
  {
    id: "sh-1",
    name: "Board of Directors",
    type: "internal",
    category: "executive",
    description: "Governing body responsible for strategic oversight and fiduciary duties",
    interests: ["Financial performance", "Risk oversight", "Regulatory compliance", "Strategic direction", "Shareholder value"],
    requirements: ["Quarterly risk reports", "Annual risk assessment", "Incident notifications", "Compliance attestations"],
    influence: "high",
    interest: "high",
    engagementStrategy: "Regular board presentations, risk committee meetings, and strategic planning sessions",
    primaryContact: "Sarah Chen",
    contactEmail: "sarah.chen@verifai.com",
    lastEngagement: "2024-12-15",
    communicationFrequency: "quarterly",
    status: "active",
    createdAt: "2024-01-10",
    updatedAt: "2024-12-15",
  },
  {
    id: "sh-2",
    name: "Executive Leadership Team",
    type: "internal",
    category: "executive",
    description: "C-suite executives responsible for organizational operations and strategy",
    interests: ["Operational efficiency", "Risk mitigation", "Growth objectives", "Talent management", "Market position"],
    requirements: ["Monthly risk dashboards", "Incident updates", "Resource allocation decisions", "Policy approvals"],
    influence: "high",
    interest: "high",
    engagementStrategy: "Weekly leadership meetings, monthly risk reviews, and strategic planning involvement",
    primaryContact: "Michael Roberts",
    contactEmail: "michael.roberts@verifai.com",
    lastEngagement: "2024-12-20",
    communicationFrequency: "weekly",
    status: "active",
    createdAt: "2024-01-10",
    updatedAt: "2024-12-20",
  },
  {
    id: "sh-3",
    name: "Employees",
    type: "internal",
    category: "employee",
    description: "All organizational staff members across departments and locations",
    interests: ["Job security", "Safe work environment", "Clear policies", "Career development", "Fair compensation"],
    requirements: ["Security awareness training", "Policy communication", "Incident reporting channels", "Compliance training"],
    influence: "medium",
    interest: "medium",
    engagementStrategy: "Regular communications, training programs, town halls, and feedback mechanisms",
    primaryContact: "Patricia Brown",
    contactEmail: "hr@verifai.com",
    lastEngagement: "2024-12-18",
    communicationFrequency: "monthly",
    status: "active",
    createdAt: "2024-01-15",
    updatedAt: "2024-12-18",
  },
  {
    id: "sh-4",
    name: "Enterprise Customers",
    type: "external",
    category: "customer",
    description: "Large enterprise clients using the GRC platform",
    interests: ["Platform reliability", "Data security", "Compliance support", "Feature development", "Support quality"],
    requirements: ["SOC 2 reports", "Security questionnaires", "SLA commitments", "Incident notifications", "Compliance certifications"],
    influence: "high",
    interest: "high",
    engagementStrategy: "Dedicated account management, quarterly business reviews, customer advisory board",
    primaryContact: "Customer Success Team",
    contactEmail: "enterprise@verifai.com",
    lastEngagement: "2024-12-19",
    communicationFrequency: "monthly",
    status: "active",
    createdAt: "2024-02-01",
    updatedAt: "2024-12-19",
  },
  {
    id: "sh-5",
    name: "Mid-Market Customers",
    type: "external",
    category: "customer",
    description: "Medium-sized business clients",
    interests: ["Ease of use", "Cost effectiveness", "Quick implementation", "Self-service support"],
    requirements: ["Security documentation", "Uptime guarantees", "Training resources", "Integration support"],
    influence: "medium",
    interest: "high",
    engagementStrategy: "Scaled customer success, webinars, self-service resources, and community forums",
    primaryContact: "Customer Success Team",
    contactEmail: "support@verifai.com",
    lastEngagement: "2024-12-17",
    communicationFrequency: "quarterly",
    status: "active",
    createdAt: "2024-02-15",
    updatedAt: "2024-12-17",
  },
  {
    id: "sh-6",
    name: "Regulatory Bodies",
    type: "external",
    category: "regulator",
    description: "Government agencies and regulatory authorities with oversight responsibilities",
    interests: ["Compliance adherence", "Consumer protection", "Data privacy", "Fair practices", "Transparency"],
    requirements: ["Regulatory filings", "Audit cooperation", "Incident reporting", "Compliance certifications"],
    influence: "high",
    interest: "medium",
    engagementStrategy: "Proactive compliance, regulatory monitoring, and cooperative relationships",
    primaryContact: "Legal Team",
    contactEmail: "legal@verifai.com",
    lastEngagement: "2024-11-30",
    communicationFrequency: "as_needed",
    status: "active",
    createdAt: "2024-01-20",
    updatedAt: "2024-11-30",
  },
  {
    id: "sh-7",
    name: "Investors & Shareholders",
    type: "external",
    category: "investor",
    description: "Equity investors and institutional shareholders",
    interests: ["Financial returns", "Risk management", "Growth strategy", "ESG performance", "Corporate governance"],
    requirements: ["Quarterly reports", "Annual reports", "Risk disclosures", "ESG reporting"],
    influence: "high",
    interest: "high",
    engagementStrategy: "Investor relations, earnings calls, annual meetings, and investor day presentations",
    primaryContact: "Robert Kim",
    contactEmail: "ir@verifai.com",
    lastEngagement: "2024-12-10",
    communicationFrequency: "quarterly",
    status: "active",
    createdAt: "2024-01-10",
    updatedAt: "2024-12-10",
  },
  {
    id: "sh-8",
    name: "Technology Partners",
    type: "external",
    category: "partner",
    description: "Strategic technology and integration partners",
    interests: ["Integration quality", "Joint go-to-market", "Technical collaboration", "Revenue sharing"],
    requirements: ["API documentation", "Partner certifications", "Security assessments", "SLA commitments"],
    influence: "medium",
    interest: "high",
    engagementStrategy: "Partner program, technical workshops, joint marketing, and regular business reviews",
    primaryContact: "Partnership Team",
    contactEmail: "partners@verifai.com",
    lastEngagement: "2024-12-12",
    communicationFrequency: "monthly",
    status: "active",
    createdAt: "2024-03-01",
    updatedAt: "2024-12-12",
  },
  {
    id: "sh-9",
    name: "Cloud Service Providers",
    type: "external",
    category: "supplier",
    description: "AWS, Azure, and other infrastructure providers",
    interests: ["Service consumption", "Partnership growth", "Technical adoption", "Contract value"],
    requirements: ["SLA guarantees", "Security certifications", "Compliance attestations", "Support commitments"],
    influence: "high",
    interest: "medium",
    engagementStrategy: "Strategic account management, technical architecture reviews, and partnership programs",
    primaryContact: "IT Operations",
    contactEmail: "cloudops@verifai.com",
    lastEngagement: "2024-12-08",
    communicationFrequency: "monthly",
    status: "active",
    createdAt: "2024-02-10",
    updatedAt: "2024-12-08",
  },
  {
    id: "sh-10",
    name: "Third-Party Vendors",
    type: "external",
    category: "supplier",
    description: "Software vendors and service providers",
    interests: ["Contract renewals", "Expansion opportunities", "Payment terms", "Reference customers"],
    requirements: ["Security assessments", "Contract compliance", "Performance SLAs", "Insurance requirements"],
    influence: "low",
    interest: "medium",
    engagementStrategy: "Vendor management program, periodic reviews, and performance monitoring",
    primaryContact: "Procurement Team",
    contactEmail: "procurement@verifai.com",
    lastEngagement: "2024-12-05",
    communicationFrequency: "quarterly",
    status: "active",
    createdAt: "2024-03-15",
    updatedAt: "2024-12-05",
  },
  {
    id: "sh-11",
    name: "Industry Analysts",
    type: "external",
    category: "community",
    description: "Gartner, Forrester, and other industry analysts covering GRC market",
    interests: ["Market insights", "Product innovation", "Customer feedback", "Competitive positioning"],
    requirements: ["Briefings", "Customer references", "Product demonstrations", "Market data"],
    influence: "medium",
    interest: "medium",
    engagementStrategy: "Analyst relations program, regular briefings, and inquiry support",
    primaryContact: "Marketing Team",
    contactEmail: "ar@verifai.com",
    lastEngagement: "2024-11-20",
    communicationFrequency: "quarterly",
    status: "active",
    createdAt: "2024-04-01",
    updatedAt: "2024-11-20",
  },
  {
    id: "sh-12",
    name: "External Auditors",
    type: "external",
    category: "regulator",
    description: "Independent auditors for financial and compliance audits",
    interests: ["Audit evidence", "Control effectiveness", "Timely cooperation", "Documentation quality"],
    requirements: ["Audit access", "Documentation", "Management representations", "Remediation tracking"],
    influence: "medium",
    interest: "high",
    engagementStrategy: "Audit coordination, evidence preparation, and remediation tracking",
    primaryContact: "Finance Team",
    contactEmail: "audit@verifai.com",
    lastEngagement: "2024-12-01",
    communicationFrequency: "quarterly",
    status: "active",
    createdAt: "2024-02-20",
    updatedAt: "2024-12-01",
  },
];

// Strategic Objectives Data
export const strategicObjectives: StrategicObjective[] = [
  {
    id: "so-1",
    name: "Market Leadership in AI-Powered GRC",
    description: "Establish market leadership position in AI-powered governance, risk, and compliance solutions",
    category: "growth",
    priority: "critical",
    status: "in_progress",
    progress: 45,
    owner: "Michael Roberts",
    targetDate: "2025-12-31",
    kpis: [
      { name: "Market Share", target: "15%", current: "11%", unit: "%" },
      { name: "AI Feature Adoption", target: "60%", current: "38%", unit: "%" },
      { name: "Analyst Recognition", target: "Leader Quadrant", current: "Challenger", unit: "position" },
    ],
    relatedRisks: ["RID0025", "RID0033", "RID0035"],
    relatedInitiatives: ["AI Roadmap", "Product Innovation", "Market Expansion"],
    createdAt: "2024-01-15",
    updatedAt: "2024-12-15",
  },
  {
    id: "so-2",
    name: "Enterprise Customer Growth",
    description: "Expand enterprise customer base and increase average contract value",
    category: "growth",
    priority: "high",
    status: "on_track",
    progress: 72,
    owner: "Jennifer Walsh",
    targetDate: "2025-06-30",
    kpis: [
      { name: "Enterprise Customers", target: "150", current: "128", unit: "customers" },
      { name: "Average Contract Value", target: "$250K", current: "$215K", unit: "USD" },
      { name: "Net Revenue Retention", target: "115%", current: "112%", unit: "%" },
    ],
    relatedRisks: ["RID0030", "RID0036"],
    relatedInitiatives: ["Enterprise Sales", "Customer Success", "Product Expansion"],
    createdAt: "2024-02-01",
    updatedAt: "2024-12-18",
  },
  {
    id: "so-3",
    name: "Operational Excellence",
    description: "Achieve operational excellence through process optimization and automation",
    category: "operational",
    priority: "high",
    status: "in_progress",
    progress: 58,
    owner: "David Park",
    targetDate: "2025-09-30",
    kpis: [
      { name: "Platform Uptime", target: "99.95%", current: "99.91%", unit: "%" },
      { name: "Support Resolution Time", target: "4 hours", current: "5.2 hours", unit: "hours" },
      { name: "Deployment Frequency", target: "Daily", current: "3x/week", unit: "frequency" },
    ],
    relatedRisks: ["RID0006", "RID0013"],
    relatedInitiatives: ["DevOps Transformation", "Support Automation", "Process Improvement"],
    createdAt: "2024-03-01",
    updatedAt: "2024-12-10",
  },
  {
    id: "so-4",
    name: "Financial Performance",
    description: "Achieve sustainable revenue growth while improving profitability",
    category: "financial",
    priority: "critical",
    status: "on_track",
    progress: 68,
    owner: "Robert Kim",
    targetDate: "2025-12-31",
    kpis: [
      { name: "Annual Revenue", target: "$85M", current: "$72M", unit: "USD" },
      { name: "Gross Margin", target: "78%", current: "75%", unit: "%" },
      { name: "Operating Margin", target: "15%", current: "11%", unit: "%" },
    ],
    relatedRisks: ["RID0004", "RID0030", "RID0032"],
    relatedInitiatives: ["Revenue Growth", "Cost Optimization", "Pricing Strategy"],
    createdAt: "2024-01-10",
    updatedAt: "2024-12-20",
  },
  {
    id: "so-5",
    name: "Customer Satisfaction Excellence",
    description: "Deliver exceptional customer experience and satisfaction",
    category: "customer",
    priority: "high",
    status: "at_risk",
    progress: 52,
    owner: "Lisa Martinez",
    targetDate: "2025-06-30",
    kpis: [
      { name: "NPS Score", target: "55", current: "42", unit: "score" },
      { name: "Customer Satisfaction", target: "90%", current: "84%", unit: "%" },
      { name: "Churn Rate", target: "< 5%", current: "7%", unit: "%" },
    ],
    relatedRisks: ["RID0015", "RID0028"],
    relatedInitiatives: ["Customer Experience", "Product Quality", "Support Excellence"],
    createdAt: "2024-02-15",
    updatedAt: "2024-12-15",
  },
  {
    id: "so-6",
    name: "Compliance & Security Leadership",
    description: "Maintain industry-leading security posture and compliance certifications",
    category: "compliance",
    priority: "critical",
    status: "on_track",
    progress: 85,
    owner: "Chris Davis",
    targetDate: "2025-03-31",
    kpis: [
      { name: "Security Certifications", target: "8", current: "7", unit: "certifications" },
      { name: "Compliance Score", target: "95%", current: "92%", unit: "%" },
      { name: "Security Incidents", target: "0 Critical", current: "0 Critical", unit: "incidents" },
    ],
    relatedRisks: ["RID0001", "RID0006", "RID0022"],
    relatedInitiatives: ["Security Program", "Compliance Automation", "Certification Expansion"],
    createdAt: "2024-01-20",
    updatedAt: "2024-12-18",
  },
  {
    id: "so-7",
    name: "Innovation & Product Development",
    description: "Drive continuous innovation and expand product capabilities",
    category: "innovation",
    priority: "high",
    status: "in_progress",
    progress: 62,
    owner: "Alex Thompson",
    targetDate: "2025-12-31",
    kpis: [
      { name: "New Features Delivered", target: "24", current: "16", unit: "features" },
      { name: "R&D Investment", target: "25%", current: "23%", unit: "% of revenue" },
      { name: "Patent Applications", target: "5", current: "3", unit: "patents" },
    ],
    relatedRisks: ["RID0003", "RID0033"],
    relatedInitiatives: ["AI Development", "Platform Evolution", "Integration Ecosystem"],
    createdAt: "2024-03-10",
    updatedAt: "2024-12-12",
  },
  {
    id: "so-8",
    name: "Talent & Culture Development",
    description: "Build world-class team and foster innovative culture",
    category: "operational",
    priority: "medium",
    status: "in_progress",
    progress: 55,
    owner: "Patricia Brown",
    targetDate: "2025-12-31",
    kpis: [
      { name: "Employee Engagement", target: "80%", current: "72%", unit: "%" },
      { name: "Voluntary Turnover", target: "< 10%", current: "12%", unit: "%" },
      { name: "Key Position Fill Rate", target: "95%", current: "88%", unit: "%" },
    ],
    relatedRisks: ["RID0011", "RID0016"],
    relatedInitiatives: ["Talent Acquisition", "Learning & Development", "Culture Program"],
    createdAt: "2024-02-20",
    updatedAt: "2024-12-08",
  },
];

// Risk Appetite Statements Data
export const riskAppetiteStatements: RiskAppetiteStatement[] = [
  {
    id: "ras-1",
    category: "Strategic Risk",
    statement: "We accept measured strategic risks to achieve market leadership",
    description: "The organization is open to strategic risks that support growth objectives, including market expansion, product innovation, and strategic partnerships, provided they are aligned with core competencies and supported by adequate due diligence.",
    appetiteLevel: "open",
    toleranceThreshold: "Annual strategic initiative failure rate below 30%",
    currentExposure: "within",
    metrics: [
      { name: "Strategic Initiative Success Rate", threshold: "> 70%", current: "75%" },
      { name: "Market Expansion ROI", threshold: "> 15%", current: "18%" },
      { name: "Innovation Investment Risk", threshold: "< $5M at risk", current: "$3.2M" },
    ],
    approvedBy: "Board of Directors",
    approvedDate: "2024-03-15",
    nextReviewDate: "2025-03-15",
    createdAt: "2024-03-15",
    updatedAt: "2024-12-01",
  },
  {
    id: "ras-2",
    category: "Cybersecurity Risk",
    statement: "We have minimal tolerance for cybersecurity risks that could compromise customer data",
    description: "The organization maintains a minimal appetite for cybersecurity risks, particularly those that could result in data breaches, system compromises, or service disruptions. Significant investment in security controls is prioritized.",
    appetiteLevel: "minimal",
    toleranceThreshold: "Zero critical security breaches; no customer data exposure",
    currentExposure: "within",
    metrics: [
      { name: "Critical Vulnerabilities", threshold: "0 unpatched > 72h", current: "0" },
      { name: "Security Incident Severity", threshold: "No P1 incidents", current: "0 P1" },
      { name: "Penetration Test Findings", threshold: "No critical findings", current: "0 critical" },
    ],
    approvedBy: "Board Risk Committee",
    approvedDate: "2024-01-20",
    nextReviewDate: "2025-01-20",
    createdAt: "2024-01-20",
    updatedAt: "2024-12-15",
  },
  {
    id: "ras-3",
    category: "Compliance Risk",
    statement: "We are averse to compliance violations and regulatory penalties",
    description: "The organization has no appetite for intentional compliance violations or material regulatory breaches. Proactive compliance management and regulatory engagement are prioritized to maintain trust and avoid penalties.",
    appetiteLevel: "averse",
    toleranceThreshold: "Zero material compliance violations or regulatory penalties",
    currentExposure: "within",
    metrics: [
      { name: "Regulatory Findings", threshold: "0 material findings", current: "0" },
      { name: "Compliance Audit Results", threshold: "No significant deficiencies", current: "Clean" },
      { name: "Regulatory Penalties", threshold: "$0", current: "$0" },
    ],
    approvedBy: "Board Audit Committee",
    approvedDate: "2024-02-10",
    nextReviewDate: "2025-02-10",
    createdAt: "2024-02-10",
    updatedAt: "2024-11-30",
  },
  {
    id: "ras-4",
    category: "Operational Risk",
    statement: "We maintain cautious appetite for operational disruptions while pursuing efficiency",
    description: "The organization accepts limited operational risks in pursuit of efficiency and innovation, but maintains strong controls around critical business processes. Service reliability and customer impact are key considerations.",
    appetiteLevel: "cautious",
    toleranceThreshold: "Platform availability > 99.9%; no critical process failures",
    currentExposure: "within",
    metrics: [
      { name: "Platform Availability", threshold: "> 99.9%", current: "99.91%" },
      { name: "Critical Process Failures", threshold: "0 per quarter", current: "0" },
      { name: "Service Degradation Events", threshold: "< 4 per quarter", current: "2" },
    ],
    approvedBy: "Executive Leadership Team",
    approvedDate: "2024-03-01",
    nextReviewDate: "2025-03-01",
    createdAt: "2024-03-01",
    updatedAt: "2024-12-10",
  },
  {
    id: "ras-5",
    category: "Financial Risk",
    statement: "We take cautious approach to financial risks while maintaining growth trajectory",
    description: "The organization maintains a balanced approach to financial risks, accepting measured exposure to support growth objectives while maintaining adequate liquidity and financial controls.",
    appetiteLevel: "cautious",
    toleranceThreshold: "Maintain minimum 6 months operating runway; debt-to-equity < 0.5",
    currentExposure: "within",
    metrics: [
      { name: "Cash Runway", threshold: "> 6 months", current: "9 months" },
      { name: "Revenue Concentration", threshold: "< 10% single customer", current: "7%" },
      { name: "Credit Exposure", threshold: "< $2M total", current: "$1.2M" },
    ],
    approvedBy: "Board Finance Committee",
    approvedDate: "2024-01-15",
    nextReviewDate: "2025-01-15",
    createdAt: "2024-01-15",
    updatedAt: "2024-12-05",
  },
  {
    id: "ras-6",
    category: "Reputation Risk",
    statement: "We have minimal tolerance for actions that could damage organizational reputation",
    description: "The organization prioritizes protecting its reputation and brand value. Decisions that could negatively impact stakeholder trust or public perception require careful evaluation and risk mitigation.",
    appetiteLevel: "minimal",
    toleranceThreshold: "Maintain positive brand sentiment; no significant negative media coverage",
    currentExposure: "within",
    metrics: [
      { name: "Brand Sentiment Score", threshold: "> 70%", current: "76%" },
      { name: "Negative Media Mentions", threshold: "< 5 per quarter", current: "2" },
      { name: "Customer Complaints (Escalated)", threshold: "< 10 per month", current: "6" },
    ],
    approvedBy: "Executive Leadership Team",
    approvedDate: "2024-02-20",
    nextReviewDate: "2025-02-20",
    createdAt: "2024-02-20",
    updatedAt: "2024-11-25",
  },
  {
    id: "ras-7",
    category: "Third-Party Risk",
    statement: "We maintain cautious appetite for third-party dependencies and vendor risks",
    description: "The organization accepts necessary third-party dependencies while maintaining robust vendor management and contingency planning. Critical vendor concentration is actively managed.",
    appetiteLevel: "cautious",
    toleranceThreshold: "No single critical vendor without alternative; all critical vendors assessed annually",
    currentExposure: "approaching",
    metrics: [
      { name: "Critical Vendor Dependency", threshold: "< 3 without alternative", current: "2" },
      { name: "Vendor Assessment Coverage", threshold: "100% critical vendors", current: "95%" },
      { name: "Vendor Security Incidents", threshold: "0 impacting operations", current: "0" },
    ],
    approvedBy: "Executive Leadership Team",
    approvedDate: "2024-04-01",
    nextReviewDate: "2025-04-01",
    createdAt: "2024-04-01",
    updatedAt: "2024-12-08",
  },
  {
    id: "ras-8",
    category: "Technology Risk",
    statement: "We are open to technology risks that drive innovation and competitive advantage",
    description: "The organization embraces technology risks associated with innovation and digital transformation, while ensuring appropriate testing, security, and rollback capabilities are in place.",
    appetiteLevel: "open",
    toleranceThreshold: "Technology initiatives within approved budget; rollback capability for all changes",
    currentExposure: "within",
    metrics: [
      { name: "Technology Initiative Success", threshold: "> 75%", current: "80%" },
      { name: "Technical Debt Ratio", threshold: "< 20%", current: "18%" },
      { name: "Failed Deployments", threshold: "< 5%", current: "3%" },
    ],
    approvedBy: "Executive Leadership Team",
    approvedDate: "2024-03-15",
    nextReviewDate: "2025-03-15",
    createdAt: "2024-03-15",
    updatedAt: "2024-12-12",
  },
];

// SWOT Items Data
export const swotItems: SwotItem[] = [
  // Strengths
  {
    id: "swot-1",
    type: "strength",
    title: "Strong Technology Foundation",
    description: "Modern cloud-native architecture with high scalability and reliability",
    impact: "high",
    category: "Technology",
    relatedObjectives: ["so-3", "so-6"],
    actionItems: ["Continue cloud optimization", "Expand infrastructure capacity"],
    status: "active",
    createdAt: "2024-01-20",
    updatedAt: "2024-12-01",
  },
  {
    id: "swot-2",
    type: "strength",
    title: "Comprehensive GRC Platform",
    description: "Integrated solution covering governance, risk, compliance, and audit",
    impact: "high",
    category: "Product",
    relatedObjectives: ["so-1", "so-2"],
    actionItems: ["Enhance integration capabilities", "Expand module coverage"],
    status: "active",
    createdAt: "2024-01-20",
    updatedAt: "2024-12-01",
  },
  {
    id: "swot-3",
    type: "strength",
    title: "Established Enterprise Customer Base",
    description: "Strong relationships with 128 enterprise customers across industries",
    impact: "high",
    category: "Market",
    relatedObjectives: ["so-2", "so-4"],
    actionItems: ["Deepen customer relationships", "Expand within accounts"],
    status: "active",
    createdAt: "2024-02-01",
    updatedAt: "2024-12-10",
  },
  {
    id: "swot-4",
    type: "strength",
    title: "Security & Compliance Certifications",
    description: "SOC 2 Type II, ISO 27001, GDPR compliance demonstrated",
    impact: "high",
    category: "Compliance",
    relatedObjectives: ["so-6"],
    actionItems: ["Maintain certifications", "Pursue additional certifications"],
    status: "active",
    createdAt: "2024-02-15",
    updatedAt: "2024-11-30",
  },
  {
    id: "swot-5",
    type: "strength",
    title: "Experienced Leadership Team",
    description: "Executive team with deep GRC industry and technology expertise",
    impact: "medium",
    category: "People",
    relatedObjectives: ["so-8"],
    actionItems: ["Succession planning", "Leadership development"],
    status: "active",
    createdAt: "2024-03-01",
    updatedAt: "2024-12-05",
  },
  // Weaknesses
  {
    id: "swot-6",
    type: "weakness",
    title: "AI/ML Capability Gap",
    description: "Limited AI/ML expertise compared to well-funded competitors",
    impact: "high",
    category: "Technology",
    relatedObjectives: ["so-1", "so-7"],
    actionItems: ["Accelerate AI hiring", "Partner with AI specialists", "Invest in AI training"],
    status: "active",
    createdAt: "2024-01-25",
    updatedAt: "2024-12-15",
  },
  {
    id: "swot-7",
    type: "weakness",
    title: "Customer Support Scalability",
    description: "Support capacity struggling to match customer growth",
    impact: "medium",
    category: "Operations",
    relatedObjectives: ["so-3", "so-5"],
    actionItems: ["Implement support automation", "Expand support team", "Enhance self-service"],
    status: "active",
    createdAt: "2024-02-10",
    updatedAt: "2024-12-10",
  },
  {
    id: "swot-8",
    type: "weakness",
    title: "Legacy ERP System",
    description: "Aging ERP system creating operational inefficiencies",
    impact: "medium",
    category: "Technology",
    relatedObjectives: ["so-3"],
    actionItems: ["ERP replacement project", "Process optimization"],
    status: "active",
    createdAt: "2024-03-10",
    updatedAt: "2024-11-20",
  },
  {
    id: "swot-9",
    type: "weakness",
    title: "Brand Recognition",
    description: "Lower brand awareness compared to established competitors",
    impact: "medium",
    category: "Market",
    relatedObjectives: ["so-1", "so-2"],
    actionItems: ["Increase marketing investment", "Analyst relations", "Content marketing"],
    status: "active",
    createdAt: "2024-04-01",
    updatedAt: "2024-12-01",
  },
  // Opportunities
  {
    id: "swot-10",
    type: "opportunity",
    title: "AI-Powered GRC Market Growth",
    description: "Rapidly growing demand for AI-powered risk and compliance solutions",
    impact: "high",
    category: "Market",
    relatedObjectives: ["so-1", "so-7"],
    actionItems: ["Accelerate AI roadmap", "Develop AI partnerships", "Launch AI marketing"],
    status: "active",
    createdAt: "2024-01-20",
    updatedAt: "2024-12-18",
  },
  {
    id: "swot-11",
    type: "opportunity",
    title: "Regulatory Complexity Increase",
    description: "Increasing regulatory requirements driving GRC software adoption",
    impact: "high",
    category: "Market",
    relatedObjectives: ["so-2", "so-4"],
    actionItems: ["Expand compliance coverage", "Develop regulatory content", "Target regulated industries"],
    status: "active",
    createdAt: "2024-02-01",
    updatedAt: "2024-12-10",
  },
  {
    id: "swot-12",
    type: "opportunity",
    title: "International Expansion",
    description: "Growing GRC market in EMEA and APAC regions",
    impact: "medium",
    category: "Market",
    relatedObjectives: ["so-2", "so-4"],
    actionItems: ["Establish regional presence", "Localize product", "Build partner network"],
    status: "monitoring",
    createdAt: "2024-03-15",
    updatedAt: "2024-11-25",
  },
  {
    id: "swot-13",
    type: "opportunity",
    title: "Partner Ecosystem Development",
    description: "Opportunity to build robust integration and reseller partner ecosystem",
    impact: "medium",
    category: "Business",
    relatedObjectives: ["so-2", "so-7"],
    actionItems: ["Launch partner program", "Build marketplace", "Develop APIs"],
    status: "active",
    createdAt: "2024-04-10",
    updatedAt: "2024-12-05",
  },
  // Threats
  {
    id: "swot-14",
    type: "threat",
    title: "Well-Funded Competitors",
    description: "Large competitors with significant R&D and marketing budgets",
    impact: "high",
    category: "Competition",
    relatedObjectives: ["so-1", "so-4"],
    actionItems: ["Focus on differentiation", "Accelerate innovation", "Target underserved segments"],
    status: "active",
    createdAt: "2024-01-25",
    updatedAt: "2024-12-15",
  },
  {
    id: "swot-15",
    type: "threat",
    title: "Cybersecurity Threats",
    description: "Increasing sophistication of cyber attacks targeting SaaS providers",
    impact: "high",
    category: "Security",
    relatedObjectives: ["so-6"],
    actionItems: ["Enhance security posture", "Increase security investment", "Implement zero trust"],
    status: "active",
    createdAt: "2024-02-05",
    updatedAt: "2024-12-18",
  },
  {
    id: "swot-16",
    type: "threat",
    title: "Economic Uncertainty",
    description: "Economic conditions potentially impacting customer IT budgets",
    impact: "medium",
    category: "Economic",
    relatedObjectives: ["so-2", "so-4"],
    actionItems: ["Demonstrate ROI", "Flexible pricing", "Focus on retention"],
    status: "active",
    createdAt: "2024-03-01",
    updatedAt: "2024-12-08",
  },
  {
    id: "swot-17",
    type: "threat",
    title: "Talent Competition",
    description: "Intense competition for technology and security talent",
    impact: "medium",
    category: "People",
    relatedObjectives: ["so-8"],
    actionItems: ["Enhance employer brand", "Competitive compensation", "Remote work flexibility"],
    status: "active",
    createdAt: "2024-04-15",
    updatedAt: "2024-12-01",
  },
  {
    id: "swot-18",
    type: "threat",
    title: "Regulatory Changes",
    description: "Unpredictable regulatory changes requiring rapid adaptation",
    impact: "medium",
    category: "Compliance",
    relatedObjectives: ["so-6"],
    actionItems: ["Regulatory monitoring", "Agile compliance processes", "Regulatory engagement"],
    status: "monitoring",
    createdAt: "2024-05-01",
    updatedAt: "2024-11-20",
  },
];

// Organization Context Stats Helper
export function getOrganizationContextStats() {
  const internalFactors = internalContextFactors.length;
  const externalFactors = externalContextFactors.length;
  const totalStakeholders = stakeholders.length;
  const internalStakeholders = stakeholders.filter((s) => s.type === "internal").length;
  const externalStakeholders = stakeholders.filter((s) => s.type === "external").length;
  const totalObjectives = strategicObjectives.length;
  const objectivesOnTrack = strategicObjectives.filter((o) => o.status === "on_track" || o.status === "completed").length;
  const objectivesAtRisk = strategicObjectives.filter((o) => o.status === "at_risk").length;
  const riskAppetiteCount = riskAppetiteStatements.length;
  const appetiteWithinTolerance = riskAppetiteStatements.filter((r) => r.currentExposure === "within").length;
  const appetiteApproaching = riskAppetiteStatements.filter((r) => r.currentExposure === "approaching").length;
  const swotStrengths = swotItems.filter((s) => s.type === "strength").length;
  const swotWeaknesses = swotItems.filter((s) => s.type === "weakness").length;
  const swotOpportunities = swotItems.filter((s) => s.type === "opportunity").length;
  const swotThreats = swotItems.filter((s) => s.type === "threat").length;

  return {
    internalFactors,
    externalFactors,
    totalStakeholders,
    internalStakeholders,
    externalStakeholders,
    totalObjectives,
    objectivesOnTrack,
    objectivesAtRisk,
    riskAppetiteCount,
    appetiteWithinTolerance,
    appetiteApproaching,
    swotStrengths,
    swotWeaknesses,
    swotOpportunities,
    swotThreats,
  };
}

// ==========================================
// Organization Users Data
// ==========================================

// User Role
export interface UserRole {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  isSystem: boolean;
  createdAt: string;
  updatedAt: string;
}

// Organization User
export interface OrganizationUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  displayName: string;
  avatar: string | null;
  roleId: string;
  roleName: string;
  department: string;
  jobTitle: string;
  phone: string | null;
  location: string;
  timezone: string;
  status: "active" | "inactive" | "pending" | "suspended" | "locked";
  lastLogin: string | null;
  lastActivity: string | null;
  mfaEnabled: boolean;
  ssoEnabled: boolean;
  createdAt: string;
  updatedAt: string;
  invitedBy: string | null;
  manager: string | null;
  teams: string[];
  permissions: string[];
}

// User Activity Log
export interface UserActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  actionType: "login" | "logout" | "create" | "update" | "delete" | "view" | "export" | "import" | "approve" | "reject";
  resource: string;
  resourceId: string | null;
  details: string;
  ipAddress: string;
  userAgent: string;
  timestamp: string;
  status: "success" | "failure" | "warning";
}

// User Team/Group
export interface UserTeam {
  id: string;
  name: string;
  description: string;
  type: "department" | "project" | "functional" | "cross-functional";
  leaderId: string;
  leaderName: string;
  memberCount: number;
  members: string[];
  permissions: string[];
  createdAt: string;
  updatedAt: string;
}

// User Invitation
export interface UserInvitation {
  id: string;
  email: string;
  roleId: string;
  roleName: string;
  department: string;
  invitedBy: string;
  invitedByName: string;
  status: "pending" | "accepted" | "expired" | "cancelled";
  expiresAt: string;
  createdAt: string;
  acceptedAt: string | null;
}

// User Roles Data
export const userRoles: UserRole[] = [
  {
    id: "role-1",
    name: "Administrator",
    description: "Full system access with all administrative privileges",
    permissions: ["admin.*", "users.*", "roles.*", "settings.*", "audit.*", "risk.*", "compliance.*", "assets.*"],
    userCount: 3,
    isSystem: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-12-01",
  },
  {
    id: "role-2",
    name: "Risk Manager",
    description: "Manage risks, assessments, and risk responses",
    permissions: ["risk.*", "risk.register.*", "risk.assessment.*", "risk.response.*", "risk.reports.view", "compliance.view"],
    userCount: 8,
    isSystem: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-11-15",
  },
  {
    id: "role-3",
    name: "Compliance Officer",
    description: "Manage compliance frameworks, controls, and evidence",
    permissions: ["compliance.*", "compliance.framework.*", "compliance.control.*", "compliance.evidence.*", "risk.view", "audit.view"],
    userCount: 5,
    isSystem: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-11-20",
  },
  {
    id: "role-4",
    name: "Auditor",
    description: "Conduct audits and review compliance status",
    permissions: ["audit.*", "audit.register.*", "audit.findings.*", "compliance.view", "risk.view", "assets.view"],
    userCount: 6,
    isSystem: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-10-30",
  },
  {
    id: "role-5",
    name: "Asset Manager",
    description: "Manage asset inventory and classifications",
    permissions: ["assets.*", "assets.inventory.*", "assets.classification.*", "risk.view"],
    userCount: 4,
    isSystem: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-11-10",
  },
  {
    id: "role-6",
    name: "Department Head",
    description: "View and approve items within their department",
    permissions: ["risk.view", "risk.approve", "compliance.view", "assets.view", "reports.view"],
    userCount: 12,
    isSystem: false,
    createdAt: "2024-02-15",
    updatedAt: "2024-12-05",
  },
  {
    id: "role-7",
    name: "Analyst",
    description: "View reports and perform analysis",
    permissions: ["risk.view", "compliance.view", "assets.view", "reports.*", "dashboard.view"],
    userCount: 15,
    isSystem: false,
    createdAt: "2024-03-01",
    updatedAt: "2024-11-25",
  },
  {
    id: "role-8",
    name: "Viewer",
    description: "Read-only access to assigned areas",
    permissions: ["dashboard.view", "reports.view"],
    userCount: 22,
    isSystem: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-10-15",
  },
];

// Organization Users Data
export const organizationUsers: OrganizationUser[] = [
  {
    id: "user-1",
    email: "sarah.chen@verifai.com",
    firstName: "Sarah",
    lastName: "Chen",
    displayName: "Sarah Chen",
    avatar: null,
    roleId: "role-1",
    roleName: "Administrator",
    department: "IT",
    jobTitle: "Chief Information Security Officer",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    timezone: "America/Los_Angeles",
    status: "active",
    lastLogin: "2024-12-22T08:30:00Z",
    lastActivity: "2024-12-22T10:45:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-01-15",
    updatedAt: "2024-12-22",
    invitedBy: null,
    manager: null,
    teams: ["team-1", "team-2"],
    permissions: ["admin.*"],
  },
  {
    id: "user-2",
    email: "michael.roberts@verifai.com",
    firstName: "Michael",
    lastName: "Roberts",
    displayName: "Michael Roberts",
    avatar: null,
    roleId: "role-1",
    roleName: "Administrator",
    department: "Executive",
    jobTitle: "Chief Risk Officer",
    phone: "+1 (555) 234-5678",
    location: "New York, NY",
    timezone: "America/New_York",
    status: "active",
    lastLogin: "2024-12-22T09:15:00Z",
    lastActivity: "2024-12-22T11:30:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-01-15",
    updatedAt: "2024-12-22",
    invitedBy: null,
    manager: null,
    teams: ["team-1"],
    permissions: ["admin.*"],
  },
  {
    id: "user-3",
    email: "jennifer.walsh@verifai.com",
    firstName: "Jennifer",
    lastName: "Walsh",
    displayName: "Jennifer Walsh",
    avatar: null,
    roleId: "role-2",
    roleName: "Risk Manager",
    department: "Risk Management",
    jobTitle: "Senior Risk Manager",
    phone: "+1 (555) 345-6789",
    location: "Chicago, IL",
    timezone: "America/Chicago",
    status: "active",
    lastLogin: "2024-12-21T14:20:00Z",
    lastActivity: "2024-12-21T17:45:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-02-01",
    updatedAt: "2024-12-21",
    invitedBy: "user-1",
    manager: "user-2",
    teams: ["team-2", "team-3"],
    permissions: ["risk.*"],
  },
  {
    id: "user-4",
    email: "david.park@verifai.com",
    firstName: "David",
    lastName: "Park",
    displayName: "David Park",
    avatar: null,
    roleId: "role-2",
    roleName: "Risk Manager",
    department: "Risk Management",
    jobTitle: "Risk Analyst",
    phone: "+1 (555) 456-7890",
    location: "Austin, TX",
    timezone: "America/Chicago",
    status: "active",
    lastLogin: "2024-12-22T07:00:00Z",
    lastActivity: "2024-12-22T09:30:00Z",
    mfaEnabled: true,
    ssoEnabled: false,
    createdAt: "2024-03-10",
    updatedAt: "2024-12-22",
    invitedBy: "user-3",
    manager: "user-3",
    teams: ["team-3"],
    permissions: ["risk.*"],
  },
  {
    id: "user-5",
    email: "lisa.martinez@verifai.com",
    firstName: "Lisa",
    lastName: "Martinez",
    displayName: "Lisa Martinez",
    avatar: null,
    roleId: "role-3",
    roleName: "Compliance Officer",
    department: "Compliance",
    jobTitle: "Chief Compliance Officer",
    phone: "+1 (555) 567-8901",
    location: "Boston, MA",
    timezone: "America/New_York",
    status: "active",
    lastLogin: "2024-12-22T08:00:00Z",
    lastActivity: "2024-12-22T10:15:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-01-20",
    updatedAt: "2024-12-22",
    invitedBy: null,
    manager: "user-2",
    teams: ["team-1", "team-4"],
    permissions: ["compliance.*"],
  },
  {
    id: "user-6",
    email: "chris.davis@verifai.com",
    firstName: "Chris",
    lastName: "Davis",
    displayName: "Chris Davis",
    avatar: null,
    roleId: "role-3",
    roleName: "Compliance Officer",
    department: "Compliance",
    jobTitle: "Senior Compliance Analyst",
    phone: "+1 (555) 678-9012",
    location: "Seattle, WA",
    timezone: "America/Los_Angeles",
    status: "active",
    lastLogin: "2024-12-20T16:30:00Z",
    lastActivity: "2024-12-20T18:00:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-02-15",
    updatedAt: "2024-12-20",
    invitedBy: "user-5",
    manager: "user-5",
    teams: ["team-4"],
    permissions: ["compliance.*"],
  },
  {
    id: "user-7",
    email: "alex.thompson@verifai.com",
    firstName: "Alex",
    lastName: "Thompson",
    displayName: "Alex Thompson",
    avatar: null,
    roleId: "role-4",
    roleName: "Auditor",
    department: "Internal Audit",
    jobTitle: "Internal Audit Director",
    phone: "+1 (555) 789-0123",
    location: "Denver, CO",
    timezone: "America/Denver",
    status: "active",
    lastLogin: "2024-12-21T10:00:00Z",
    lastActivity: "2024-12-21T15:30:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-01-25",
    updatedAt: "2024-12-21",
    invitedBy: null,
    manager: "user-2",
    teams: ["team-5"],
    permissions: ["audit.*"],
  },
  {
    id: "user-8",
    email: "patricia.brown@verifai.com",
    firstName: "Patricia",
    lastName: "Brown",
    displayName: "Patricia Brown",
    avatar: null,
    roleId: "role-6",
    roleName: "Department Head",
    department: "Human Resources",
    jobTitle: "VP of Human Resources",
    phone: "+1 (555) 890-1234",
    location: "San Francisco, CA",
    timezone: "America/Los_Angeles",
    status: "active",
    lastLogin: "2024-12-22T09:00:00Z",
    lastActivity: "2024-12-22T11:00:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-02-01",
    updatedAt: "2024-12-22",
    invitedBy: "user-1",
    manager: null,
    teams: ["team-6"],
    permissions: ["risk.view", "risk.approve"],
  },
  {
    id: "user-9",
    email: "robert.kim@verifai.com",
    firstName: "Robert",
    lastName: "Kim",
    displayName: "Robert Kim",
    avatar: null,
    roleId: "role-6",
    roleName: "Department Head",
    department: "Finance",
    jobTitle: "Chief Financial Officer",
    phone: "+1 (555) 901-2345",
    location: "New York, NY",
    timezone: "America/New_York",
    status: "active",
    lastLogin: "2024-12-22T07:30:00Z",
    lastActivity: "2024-12-22T10:00:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-01-15",
    updatedAt: "2024-12-22",
    invitedBy: null,
    manager: null,
    teams: ["team-1", "team-7"],
    permissions: ["risk.view", "risk.approve", "reports.view"],
  },
  {
    id: "user-10",
    email: "emily.zhang@verifai.com",
    firstName: "Emily",
    lastName: "Zhang",
    displayName: "Emily Zhang",
    avatar: null,
    roleId: "role-5",
    roleName: "Asset Manager",
    department: "IT",
    jobTitle: "IT Asset Manager",
    phone: "+1 (555) 012-3456",
    location: "San Francisco, CA",
    timezone: "America/Los_Angeles",
    status: "active",
    lastLogin: "2024-12-21T11:00:00Z",
    lastActivity: "2024-12-21T16:45:00Z",
    mfaEnabled: true,
    ssoEnabled: false,
    createdAt: "2024-03-15",
    updatedAt: "2024-12-21",
    invitedBy: "user-1",
    manager: "user-1",
    teams: ["team-8"],
    permissions: ["assets.*"],
  },
  {
    id: "user-11",
    email: "james.wilson@verifai.com",
    firstName: "James",
    lastName: "Wilson",
    displayName: "James Wilson",
    avatar: null,
    roleId: "role-7",
    roleName: "Analyst",
    department: "IT",
    jobTitle: "Security Analyst",
    phone: "+1 (555) 111-2222",
    location: "Austin, TX",
    timezone: "America/Chicago",
    status: "active",
    lastLogin: "2024-12-22T08:45:00Z",
    lastActivity: "2024-12-22T11:15:00Z",
    mfaEnabled: true,
    ssoEnabled: false,
    createdAt: "2024-04-01",
    updatedAt: "2024-12-22",
    invitedBy: "user-1",
    manager: "user-1",
    teams: ["team-2", "team-8"],
    permissions: ["risk.view", "compliance.view"],
  },
  {
    id: "user-12",
    email: "maria.garcia@verifai.com",
    firstName: "Maria",
    lastName: "Garcia",
    displayName: "Maria Garcia",
    avatar: null,
    roleId: "role-7",
    roleName: "Analyst",
    department: "Risk Management",
    jobTitle: "Risk Analyst",
    phone: "+1 (555) 222-3333",
    location: "Miami, FL",
    timezone: "America/New_York",
    status: "active",
    lastLogin: "2024-12-20T09:00:00Z",
    lastActivity: "2024-12-20T17:30:00Z",
    mfaEnabled: false,
    ssoEnabled: true,
    createdAt: "2024-05-15",
    updatedAt: "2024-12-20",
    invitedBy: "user-3",
    manager: "user-3",
    teams: ["team-3"],
    permissions: ["risk.view", "reports.view"],
  },
  {
    id: "user-13",
    email: "kevin.lee@verifai.com",
    firstName: "Kevin",
    lastName: "Lee",
    displayName: "Kevin Lee",
    avatar: null,
    roleId: "role-4",
    roleName: "Auditor",
    department: "Internal Audit",
    jobTitle: "Senior Auditor",
    phone: "+1 (555) 333-4444",
    location: "Chicago, IL",
    timezone: "America/Chicago",
    status: "active",
    lastLogin: "2024-12-21T13:00:00Z",
    lastActivity: "2024-12-21T18:00:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-04-20",
    updatedAt: "2024-12-21",
    invitedBy: "user-7",
    manager: "user-7",
    teams: ["team-5"],
    permissions: ["audit.*"],
  },
  {
    id: "user-14",
    email: "amanda.jones@verifai.com",
    firstName: "Amanda",
    lastName: "Jones",
    displayName: "Amanda Jones",
    avatar: null,
    roleId: "role-8",
    roleName: "Viewer",
    department: "Operations",
    jobTitle: "Operations Manager",
    phone: "+1 (555) 444-5555",
    location: "Phoenix, AZ",
    timezone: "America/Phoenix",
    status: "active",
    lastLogin: "2024-12-19T14:00:00Z",
    lastActivity: "2024-12-19T16:30:00Z",
    mfaEnabled: false,
    ssoEnabled: true,
    createdAt: "2024-06-01",
    updatedAt: "2024-12-19",
    invitedBy: "user-8",
    manager: null,
    teams: ["team-9"],
    permissions: ["dashboard.view", "reports.view"],
  },
  {
    id: "user-15",
    email: "daniel.smith@verifai.com",
    firstName: "Daniel",
    lastName: "Smith",
    displayName: "Daniel Smith",
    avatar: null,
    roleId: "role-2",
    roleName: "Risk Manager",
    department: "Risk Management",
    jobTitle: "Risk Manager",
    phone: "+1 (555) 555-6666",
    location: "Portland, OR",
    timezone: "America/Los_Angeles",
    status: "inactive",
    lastLogin: "2024-11-15T10:00:00Z",
    lastActivity: "2024-11-15T12:30:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-03-01",
    updatedAt: "2024-11-20",
    invitedBy: "user-3",
    manager: "user-3",
    teams: ["team-3"],
    permissions: ["risk.*"],
  },
  {
    id: "user-16",
    email: "susan.taylor@verifai.com",
    firstName: "Susan",
    lastName: "Taylor",
    displayName: "Susan Taylor",
    avatar: null,
    roleId: "role-3",
    roleName: "Compliance Officer",
    department: "Compliance",
    jobTitle: "Compliance Analyst",
    phone: "+1 (555) 666-7777",
    location: "Atlanta, GA",
    timezone: "America/New_York",
    status: "pending",
    lastLogin: null,
    lastActivity: null,
    mfaEnabled: false,
    ssoEnabled: false,
    createdAt: "2024-12-18",
    updatedAt: "2024-12-18",
    invitedBy: "user-5",
    manager: "user-5",
    teams: [],
    permissions: ["compliance.*"],
  },
  {
    id: "user-17",
    email: "richard.wang@verifai.com",
    firstName: "Richard",
    lastName: "Wang",
    displayName: "Richard Wang",
    avatar: null,
    roleId: "role-7",
    roleName: "Analyst",
    department: "IT",
    jobTitle: "Data Analyst",
    phone: "+1 (555) 777-8888",
    location: "San Jose, CA",
    timezone: "America/Los_Angeles",
    status: "suspended",
    lastLogin: "2024-12-01T09:00:00Z",
    lastActivity: "2024-12-01T11:00:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-07-15",
    updatedAt: "2024-12-10",
    invitedBy: "user-1",
    manager: "user-1",
    teams: ["team-8"],
    permissions: [],
  },
  {
    id: "user-18",
    email: "michelle.johnson@verifai.com",
    firstName: "Michelle",
    lastName: "Johnson",
    displayName: "Michelle Johnson",
    avatar: null,
    roleId: "role-1",
    roleName: "Administrator",
    department: "IT",
    jobTitle: "IT Director",
    phone: "+1 (555) 888-9999",
    location: "Dallas, TX",
    timezone: "America/Chicago",
    status: "active",
    lastLogin: "2024-12-22T06:00:00Z",
    lastActivity: "2024-12-22T10:30:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-02-10",
    updatedAt: "2024-12-22",
    invitedBy: "user-1",
    manager: "user-1",
    teams: ["team-1", "team-8"],
    permissions: ["admin.*"],
  },
  {
    id: "user-19",
    email: "brian.anderson@verifai.com",
    firstName: "Brian",
    lastName: "Anderson",
    displayName: "Brian Anderson",
    avatar: null,
    roleId: "role-4",
    roleName: "Auditor",
    department: "Internal Audit",
    jobTitle: "IT Auditor",
    phone: "+1 (555) 999-0000",
    location: "Minneapolis, MN",
    timezone: "America/Chicago",
    status: "locked",
    lastLogin: "2024-12-15T08:00:00Z",
    lastActivity: "2024-12-15T08:15:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-05-01",
    updatedAt: "2024-12-15",
    invitedBy: "user-7",
    manager: "user-7",
    teams: ["team-5"],
    permissions: ["audit.*"],
  },
  {
    id: "user-20",
    email: "stephanie.miller@verifai.com",
    firstName: "Stephanie",
    lastName: "Miller",
    displayName: "Stephanie Miller",
    avatar: null,
    roleId: "role-6",
    roleName: "Department Head",
    department: "Legal",
    jobTitle: "General Counsel",
    phone: "+1 (555) 100-2000",
    location: "New York, NY",
    timezone: "America/New_York",
    status: "active",
    lastLogin: "2024-12-22T07:00:00Z",
    lastActivity: "2024-12-22T09:45:00Z",
    mfaEnabled: true,
    ssoEnabled: true,
    createdAt: "2024-01-20",
    updatedAt: "2024-12-22",
    invitedBy: null,
    manager: null,
    teams: ["team-1", "team-10"],
    permissions: ["risk.view", "risk.approve", "compliance.view"],
  },
];

// User Teams Data
export const userTeams: UserTeam[] = [
  {
    id: "team-1",
    name: "Executive Leadership",
    description: "Senior executive team responsible for strategic decisions",
    type: "functional",
    leaderId: "user-2",
    leaderName: "Michael Roberts",
    memberCount: 6,
    members: ["user-1", "user-2", "user-5", "user-9", "user-18", "user-20"],
    permissions: ["admin.*", "reports.*"],
    createdAt: "2024-01-15",
    updatedAt: "2024-12-01",
  },
  {
    id: "team-2",
    name: "Security Operations",
    description: "Team responsible for security monitoring and incident response",
    type: "functional",
    leaderId: "user-1",
    leaderName: "Sarah Chen",
    memberCount: 4,
    members: ["user-1", "user-3", "user-11"],
    permissions: ["risk.*", "assets.*"],
    createdAt: "2024-02-01",
    updatedAt: "2024-11-15",
  },
  {
    id: "team-3",
    name: "Risk Management Team",
    description: "Enterprise risk management team",
    type: "functional",
    leaderId: "user-3",
    leaderName: "Jennifer Walsh",
    memberCount: 5,
    members: ["user-3", "user-4", "user-12", "user-15"],
    permissions: ["risk.*"],
    createdAt: "2024-02-15",
    updatedAt: "2024-12-10",
  },
  {
    id: "team-4",
    name: "Compliance Team",
    description: "Regulatory compliance and policy management",
    type: "functional",
    leaderId: "user-5",
    leaderName: "Lisa Martinez",
    memberCount: 3,
    members: ["user-5", "user-6", "user-16"],
    permissions: ["compliance.*"],
    createdAt: "2024-02-01",
    updatedAt: "2024-12-05",
  },
  {
    id: "team-5",
    name: "Internal Audit",
    description: "Internal audit and assurance team",
    type: "functional",
    leaderId: "user-7",
    leaderName: "Alex Thompson",
    memberCount: 4,
    members: ["user-7", "user-13", "user-19"],
    permissions: ["audit.*"],
    createdAt: "2024-01-25",
    updatedAt: "2024-11-20",
  },
  {
    id: "team-6",
    name: "Human Resources",
    description: "HR operations and people management",
    type: "department",
    leaderId: "user-8",
    leaderName: "Patricia Brown",
    memberCount: 8,
    members: ["user-8"],
    permissions: ["risk.view"],
    createdAt: "2024-02-01",
    updatedAt: "2024-12-01",
  },
  {
    id: "team-7",
    name: "Finance Team",
    description: "Financial operations and reporting",
    type: "department",
    leaderId: "user-9",
    leaderName: "Robert Kim",
    memberCount: 12,
    members: ["user-9"],
    permissions: ["risk.view", "reports.view"],
    createdAt: "2024-01-15",
    updatedAt: "2024-11-30",
  },
  {
    id: "team-8",
    name: "IT Operations",
    description: "IT infrastructure and operations",
    type: "department",
    leaderId: "user-1",
    leaderName: "Sarah Chen",
    memberCount: 15,
    members: ["user-1", "user-10", "user-11", "user-17", "user-18"],
    permissions: ["assets.*", "risk.view"],
    createdAt: "2024-01-20",
    updatedAt: "2024-12-15",
  },
  {
    id: "team-9",
    name: "Operations",
    description: "Business operations team",
    type: "department",
    leaderId: "user-14",
    leaderName: "Amanda Jones",
    memberCount: 20,
    members: ["user-14"],
    permissions: ["dashboard.view"],
    createdAt: "2024-03-01",
    updatedAt: "2024-11-25",
  },
  {
    id: "team-10",
    name: "Legal Team",
    description: "Legal and regulatory affairs",
    type: "department",
    leaderId: "user-20",
    leaderName: "Stephanie Miller",
    memberCount: 6,
    members: ["user-20"],
    permissions: ["compliance.view", "risk.view"],
    createdAt: "2024-01-20",
    updatedAt: "2024-12-10",
  },
];

// User Activity Logs Data
export const userActivityLogs: UserActivityLog[] = [
  {
    id: "log-1",
    userId: "user-1",
    userName: "Sarah Chen",
    action: "User logged in",
    actionType: "login",
    resource: "Authentication",
    resourceId: null,
    details: "Successful login via SSO",
    ipAddress: "192.168.1.100",
    userAgent: "Chrome/120.0 (Windows NT 10.0)",
    timestamp: "2024-12-22T08:30:00Z",
    status: "success",
  },
  {
    id: "log-2",
    userId: "user-3",
    userName: "Jennifer Walsh",
    action: "Created risk assessment",
    actionType: "create",
    resource: "Risk Assessment",
    resourceId: "RA-2024-045",
    details: "Created new risk assessment for RID0025",
    ipAddress: "192.168.1.105",
    userAgent: "Firefox/121.0 (MacOS)",
    timestamp: "2024-12-22T09:15:00Z",
    status: "success",
  },
  {
    id: "log-3",
    userId: "user-5",
    userName: "Lisa Martinez",
    action: "Updated control status",
    actionType: "update",
    resource: "Control",
    resourceId: "CTL-001",
    details: "Changed status from Partially Implemented to Fully Implemented",
    ipAddress: "192.168.1.110",
    userAgent: "Safari/17.2 (MacOS)",
    timestamp: "2024-12-22T09:45:00Z",
    status: "success",
  },
  {
    id: "log-4",
    userId: "user-7",
    userName: "Alex Thompson",
    action: "Exported audit report",
    actionType: "export",
    resource: "Audit Report",
    resourceId: "AUD-2024-012",
    details: "Exported Q4 2024 Audit Report to PDF",
    ipAddress: "192.168.1.115",
    userAgent: "Chrome/120.0 (MacOS)",
    timestamp: "2024-12-22T10:00:00Z",
    status: "success",
  },
  {
    id: "log-5",
    userId: "user-19",
    userName: "Brian Anderson",
    action: "Failed login attempt",
    actionType: "login",
    resource: "Authentication",
    resourceId: null,
    details: "Account locked after 5 failed attempts",
    ipAddress: "203.0.113.50",
    userAgent: "Chrome/120.0 (Windows NT 10.0)",
    timestamp: "2024-12-15T08:15:00Z",
    status: "failure",
  },
  {
    id: "log-6",
    userId: "user-2",
    userName: "Michael Roberts",
    action: "Approved risk response",
    actionType: "approve",
    resource: "Risk Response",
    resourceId: "RR-2024-078",
    details: "Approved mitigation plan for critical infrastructure risk",
    ipAddress: "192.168.1.102",
    userAgent: "Edge/120.0 (Windows NT 10.0)",
    timestamp: "2024-12-22T10:30:00Z",
    status: "success",
  },
  {
    id: "log-7",
    userId: "user-10",
    userName: "Emily Zhang",
    action: "Added new asset",
    actionType: "create",
    resource: "Asset",
    resourceId: "AST-2024-156",
    details: "Registered new server: PROD-DB-007",
    ipAddress: "192.168.1.120",
    userAgent: "Chrome/120.0 (MacOS)",
    timestamp: "2024-12-21T14:30:00Z",
    status: "success",
  },
  {
    id: "log-8",
    userId: "user-6",
    userName: "Chris Davis",
    action: "Uploaded evidence",
    actionType: "create",
    resource: "Evidence",
    resourceId: "EV-2024-234",
    details: "Uploaded SOC 2 audit certificate",
    ipAddress: "192.168.1.125",
    userAgent: "Firefox/121.0 (Windows NT 10.0)",
    timestamp: "2024-12-21T15:00:00Z",
    status: "success",
  },
  {
    id: "log-9",
    userId: "user-4",
    userName: "David Park",
    action: "Deleted risk record",
    actionType: "delete",
    resource: "Risk",
    resourceId: "RID0042",
    details: "Deleted duplicate risk entry",
    ipAddress: "192.168.1.108",
    userAgent: "Chrome/120.0 (Windows NT 10.0)",
    timestamp: "2024-12-21T16:00:00Z",
    status: "success",
  },
  {
    id: "log-10",
    userId: "user-18",
    userName: "Michelle Johnson",
    action: "Modified user role",
    actionType: "update",
    resource: "User",
    resourceId: "user-17",
    details: "Changed role from Analyst to Viewer due to policy violation",
    ipAddress: "192.168.1.130",
    userAgent: "Chrome/120.0 (Windows NT 10.0)",
    timestamp: "2024-12-10T11:00:00Z",
    status: "warning",
  },
  {
    id: "log-11",
    userId: "user-9",
    userName: "Robert Kim",
    action: "Viewed financial risk report",
    actionType: "view",
    resource: "Report",
    resourceId: "RPT-FIN-2024-Q4",
    details: "Accessed Q4 Financial Risk Summary",
    ipAddress: "192.168.1.135",
    userAgent: "Safari/17.2 (MacOS)",
    timestamp: "2024-12-22T08:00:00Z",
    status: "success",
  },
  {
    id: "log-12",
    userId: "user-13",
    userName: "Kevin Lee",
    action: "Started audit",
    actionType: "create",
    resource: "Audit",
    resourceId: "AUD-2024-015",
    details: "Initiated IT Security Controls Audit",
    ipAddress: "192.168.1.140",
    userAgent: "Chrome/120.0 (MacOS)",
    timestamp: "2024-12-21T09:00:00Z",
    status: "success",
  },
];

// User Invitations Data
export const userInvitations: UserInvitation[] = [
  {
    id: "inv-1",
    email: "susan.taylor@verifai.com",
    roleId: "role-3",
    roleName: "Compliance Officer",
    department: "Compliance",
    invitedBy: "user-5",
    invitedByName: "Lisa Martinez",
    status: "pending",
    expiresAt: "2024-12-25T23:59:59Z",
    createdAt: "2024-12-18T10:00:00Z",
    acceptedAt: null,
  },
  {
    id: "inv-2",
    email: "john.doe@verifai.com",
    roleId: "role-7",
    roleName: "Analyst",
    department: "Risk Management",
    invitedBy: "user-3",
    invitedByName: "Jennifer Walsh",
    status: "pending",
    expiresAt: "2024-12-28T23:59:59Z",
    createdAt: "2024-12-21T14:00:00Z",
    acceptedAt: null,
  },
  {
    id: "inv-3",
    email: "jane.smith@verifai.com",
    roleId: "role-8",
    roleName: "Viewer",
    department: "Operations",
    invitedBy: "user-14",
    invitedByName: "Amanda Jones",
    status: "expired",
    expiresAt: "2024-12-15T23:59:59Z",
    createdAt: "2024-12-08T09:00:00Z",
    acceptedAt: null,
  },
  {
    id: "inv-4",
    email: "mark.wilson@verifai.com",
    roleId: "role-4",
    roleName: "Auditor",
    department: "Internal Audit",
    invitedBy: "user-7",
    invitedByName: "Alex Thompson",
    status: "cancelled",
    expiresAt: "2024-12-20T23:59:59Z",
    createdAt: "2024-12-13T11:00:00Z",
    acceptedAt: null,
  },
  {
    id: "inv-5",
    email: "amy.chen@verifai.com",
    roleId: "role-5",
    roleName: "Asset Manager",
    department: "IT",
    invitedBy: "user-10",
    invitedByName: "Emily Zhang",
    status: "accepted",
    expiresAt: "2024-12-20T23:59:59Z",
    createdAt: "2024-12-10T15:00:00Z",
    acceptedAt: "2024-12-12T09:30:00Z",
  },
];

// Organization Users Stats Helper
export function getOrganizationUsersStats() {
  const totalUsers = organizationUsers.length;
  const activeUsers = organizationUsers.filter((u) => u.status === "active").length;
  const inactiveUsers = organizationUsers.filter((u) => u.status === "inactive").length;
  const pendingUsers = organizationUsers.filter((u) => u.status === "pending").length;
  const suspendedUsers = organizationUsers.filter((u) => u.status === "suspended").length;
  const lockedUsers = organizationUsers.filter((u) => u.status === "locked").length;
  const mfaEnabledUsers = organizationUsers.filter((u) => u.mfaEnabled).length;
  const ssoEnabledUsers = organizationUsers.filter((u) => u.ssoEnabled).length;
  const totalRoles = userRoles.length;
  const totalTeams = userTeams.length;
  const pendingInvitations = userInvitations.filter((i) => i.status === "pending").length;
  const recentLogins = organizationUsers.filter((u) => {
    if (!u.lastLogin) return false;
    const loginDate = new Date(u.lastLogin);
    const dayAgo = new Date();
    dayAgo.setDate(dayAgo.getDate() - 1);
    return loginDate >= dayAgo;
  }).length;

  // Users by department
  const usersByDepartment = organizationUsers.reduce((acc, user) => {
    acc[user.department] = (acc[user.department] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Users by role
  const usersByRole = organizationUsers.reduce((acc, user) => {
    acc[user.roleName] = (acc[user.roleName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    totalUsers,
    activeUsers,
    inactiveUsers,
    pendingUsers,
    suspendedUsers,
    lockedUsers,
    mfaEnabledUsers,
    ssoEnabledUsers,
    totalRoles,
    totalTeams,
    pendingInvitations,
    recentLogins,
    usersByDepartment,
    usersByRole,
  };
}

// ==================== Organization Process Data ====================

export interface ProcessCategory {
  id: string;
  name: string;
  description: string;
  color: string;
  processCount: number;
}

export interface BusinessProcess {
  id: string;
  processId: string;
  name: string;
  description: string;
  categoryId: string;
  categoryName: string;
  department: string;
  owner: string;
  ownerId: string;
  status: "active" | "draft" | "under_review" | "deprecated" | "archived";
  criticality: "low" | "medium" | "high" | "critical";
  type: "core" | "support" | "management";
  version: string;
  effectiveDate: string;
  reviewDate: string;
  lastReviewedBy: string | null;
  frequency: "continuous" | "daily" | "weekly" | "monthly" | "quarterly" | "annually" | "on_demand";
  automationLevel: "manual" | "semi_automated" | "fully_automated";
  inputs: string[];
  outputs: string[];
  systems: string[];
  relatedControls: string[];
  relatedRisks: string[];
  kpis: string[];
  documentUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProcessStep {
  id: string;
  processId: string;
  stepNumber: number;
  name: string;
  description: string;
  responsible: string;
  accountable: string;
  consulted: string[];
  informed: string[];
  duration: string;
  inputs: string[];
  outputs: string[];
  systems: string[];
  controls: string[];
  isDecisionPoint: boolean;
  decisionOptions: string[] | null;
}

export interface ProcessRisk {
  id: string;
  processId: string;
  riskId: string;
  riskName: string;
  riskCategory: string;
  likelihood: number;
  impact: number;
  riskScore: number;
  riskLevel: "low" | "medium" | "high" | "critical";
  mitigationStatus: "not_started" | "in_progress" | "completed";
  controlIds: string[];
}

export interface ProcessControl {
  id: string;
  processId: string;
  controlId: string;
  controlName: string;
  controlType: "preventive" | "detective" | "corrective";
  frequency: "continuous" | "daily" | "weekly" | "monthly" | "quarterly" | "annually";
  automationLevel: "manual" | "semi_automated" | "fully_automated";
  effectiveness: "effective" | "partially_effective" | "ineffective" | "not_tested";
  lastTestedDate: string | null;
  owner: string;
}

export interface ProcessDocument {
  id: string;
  processId: string;
  name: string;
  type: "procedure" | "policy" | "work_instruction" | "form" | "template" | "flowchart" | "sop";
  version: string;
  status: "draft" | "approved" | "archived";
  fileUrl: string;
  uploadedBy: string;
  uploadedAt: string;
  approvedBy: string | null;
  approvedAt: string | null;
}

export interface ProcessMetric {
  id: string;
  processId: string;
  name: string;
  description: string;
  target: number;
  actual: number;
  unit: string;
  trend: "up" | "down" | "stable";
  status: "on_track" | "at_risk" | "off_track";
  measurementFrequency: "daily" | "weekly" | "monthly" | "quarterly";
  lastMeasured: string;
}

export interface ProcessChangeLog {
  id: string;
  processId: string;
  changeType: "created" | "updated" | "reviewed" | "approved" | "deprecated" | "archived";
  description: string;
  changedBy: string;
  changedAt: string;
  previousVersion: string | null;
  newVersion: string | null;
}

// Process Categories
export const processCategories: ProcessCategory[] = [
  {
    id: "cat-1",
    name: "Core Business",
    description: "Primary value-creating processes that directly serve customers",
    color: "blue",
    processCount: 8,
  },
  {
    id: "cat-2",
    name: "Information Technology",
    description: "IT service management and technology operations",
    color: "purple",
    processCount: 10,
  },
  {
    id: "cat-3",
    name: "Human Resources",
    description: "Employee lifecycle and talent management processes",
    color: "green",
    processCount: 6,
  },
  {
    id: "cat-4",
    name: "Finance & Accounting",
    description: "Financial operations and reporting processes",
    color: "yellow",
    processCount: 7,
  },
  {
    id: "cat-5",
    name: "Risk & Compliance",
    description: "Risk management and regulatory compliance processes",
    color: "red",
    processCount: 5,
  },
  {
    id: "cat-6",
    name: "Operations",
    description: "Day-to-day operational and administrative processes",
    color: "orange",
    processCount: 6,
  },
  {
    id: "cat-7",
    name: "Security",
    description: "Information security and physical security processes",
    color: "slate",
    processCount: 5,
  },
  {
    id: "cat-8",
    name: "Vendor Management",
    description: "Third-party and supplier management processes",
    color: "teal",
    processCount: 4,
  },
];

// Business Processes
export const businessProcesses: BusinessProcess[] = [
  // Core Business Processes
  {
    id: "proc-1",
    processId: "PRO-001",
    name: "Customer Onboarding",
    description: "End-to-end process for onboarding new customers including identity verification, account setup, and initial configuration",
    categoryId: "cat-1",
    categoryName: "Core Business",
    department: "Sales",
    owner: "Amanda Jones",
    ownerId: "user-4",
    status: "active",
    criticality: "critical",
    type: "core",
    version: "3.2",
    effectiveDate: "2024-01-15",
    reviewDate: "2025-01-15",
    lastReviewedBy: "John Smith",
    frequency: "on_demand",
    automationLevel: "semi_automated",
    inputs: ["Customer application", "Identity documents", "Business requirements"],
    outputs: ["Customer account", "Access credentials", "Welcome package"],
    systems: ["CRM", "Identity Management", "Billing System"],
    relatedControls: ["CTRL-001", "CTRL-002", "CTRL-015"],
    relatedRisks: ["RSK-001", "RSK-005", "RSK-012"],
    kpis: ["Onboarding time", "Customer satisfaction", "First-time resolution"],
    documentUrl: "/docs/pro-001-customer-onboarding.pdf",
    createdAt: "2023-06-15",
    updatedAt: "2024-11-20",
  },
  {
    id: "proc-2",
    processId: "PRO-002",
    name: "Order Processing",
    description: "Process for receiving, validating, fulfilling, and tracking customer orders",
    categoryId: "cat-1",
    categoryName: "Core Business",
    department: "Operations",
    owner: "Michael Brown",
    ownerId: "user-3",
    status: "active",
    criticality: "critical",
    type: "core",
    version: "4.1",
    effectiveDate: "2024-03-01",
    reviewDate: "2025-03-01",
    lastReviewedBy: "Sarah Wilson",
    frequency: "continuous",
    automationLevel: "fully_automated",
    inputs: ["Customer orders", "Inventory data", "Shipping information"],
    outputs: ["Fulfilled orders", "Invoices", "Shipping confirmations"],
    systems: ["ERP", "Warehouse Management", "Shipping Platform"],
    relatedControls: ["CTRL-003", "CTRL-004", "CTRL-016"],
    relatedRisks: ["RSK-002", "RSK-008"],
    kpis: ["Order accuracy", "Fulfillment time", "Order error rate"],
    documentUrl: "/docs/pro-002-order-processing.pdf",
    createdAt: "2023-04-10",
    updatedAt: "2024-10-15",
  },
  {
    id: "proc-3",
    processId: "PRO-003",
    name: "Product Development",
    description: "Process for ideation, development, testing, and launch of new products and features",
    categoryId: "cat-1",
    categoryName: "Core Business",
    department: "Engineering",
    owner: "David Lee",
    ownerId: "user-9",
    status: "active",
    criticality: "high",
    type: "core",
    version: "2.5",
    effectiveDate: "2024-02-01",
    reviewDate: "2025-02-01",
    lastReviewedBy: "Emily Zhang",
    frequency: "continuous",
    automationLevel: "semi_automated",
    inputs: ["Market research", "Customer feedback", "Technical requirements"],
    outputs: ["Product specifications", "Release notes", "User documentation"],
    systems: ["Jira", "GitHub", "CI/CD Pipeline"],
    relatedControls: ["CTRL-005", "CTRL-006"],
    relatedRisks: ["RSK-003", "RSK-009"],
    kpis: ["Time to market", "Defect rate", "Feature adoption"],
    documentUrl: "/docs/pro-003-product-development.pdf",
    createdAt: "2023-08-20",
    updatedAt: "2024-09-30",
  },
  // IT Processes
  {
    id: "proc-4",
    processId: "PRO-004",
    name: "Incident Management",
    description: "Process for detecting, recording, categorizing, and resolving IT incidents to restore normal service operation",
    categoryId: "cat-2",
    categoryName: "Information Technology",
    department: "IT",
    owner: "Alex Thompson",
    ownerId: "user-7",
    status: "active",
    criticality: "critical",
    type: "support",
    version: "5.0",
    effectiveDate: "2024-01-01",
    reviewDate: "2025-01-01",
    lastReviewedBy: "Chris Martinez",
    frequency: "continuous",
    automationLevel: "semi_automated",
    inputs: ["Incident tickets", "Monitoring alerts", "User reports"],
    outputs: ["Resolved incidents", "Incident reports", "Knowledge articles"],
    systems: ["ServiceNow", "PagerDuty", "Monitoring Tools"],
    relatedControls: ["CTRL-007", "CTRL-008", "CTRL-017"],
    relatedRisks: ["RSK-004", "RSK-010"],
    kpis: ["Mean time to resolve", "First call resolution", "Incident backlog"],
    documentUrl: "/docs/pro-004-incident-management.pdf",
    createdAt: "2022-11-15",
    updatedAt: "2024-12-01",
  },
  {
    id: "proc-5",
    processId: "PRO-005",
    name: "Change Management",
    description: "Process for requesting, evaluating, approving, and implementing changes to IT systems and infrastructure",
    categoryId: "cat-2",
    categoryName: "Information Technology",
    department: "IT",
    owner: "Chris Martinez",
    ownerId: "user-8",
    status: "active",
    criticality: "high",
    type: "support",
    version: "3.3",
    effectiveDate: "2024-04-01",
    reviewDate: "2025-04-01",
    lastReviewedBy: "Alex Thompson",
    frequency: "on_demand",
    automationLevel: "semi_automated",
    inputs: ["Change requests", "Impact assessments", "Approval workflows"],
    outputs: ["Implemented changes", "Change records", "Post-implementation reviews"],
    systems: ["ServiceNow", "GitHub", "Terraform"],
    relatedControls: ["CTRL-009", "CTRL-010"],
    relatedRisks: ["RSK-006", "RSK-011"],
    kpis: ["Change success rate", "Emergency change ratio", "Change lead time"],
    documentUrl: "/docs/pro-005-change-management.pdf",
    createdAt: "2023-01-20",
    updatedAt: "2024-11-10",
  },
  {
    id: "proc-6",
    processId: "PRO-006",
    name: "Access Management",
    description: "Process for provisioning, modifying, and revoking user access to systems and applications",
    categoryId: "cat-2",
    categoryName: "Information Technology",
    department: "IT",
    owner: "Rachel Kim",
    ownerId: "user-11",
    status: "active",
    criticality: "critical",
    type: "support",
    version: "4.2",
    effectiveDate: "2024-02-15",
    reviewDate: "2025-02-15",
    lastReviewedBy: "John Smith",
    frequency: "on_demand",
    automationLevel: "semi_automated",
    inputs: ["Access requests", "Role definitions", "Approval workflows"],
    outputs: ["Provisioned accounts", "Access logs", "Audit reports"],
    systems: ["Okta", "Active Directory", "SailPoint"],
    relatedControls: ["CTRL-011", "CTRL-012", "CTRL-018"],
    relatedRisks: ["RSK-007", "RSK-013"],
    kpis: ["Provisioning time", "Access review completion", "Orphan account count"],
    documentUrl: "/docs/pro-006-access-management.pdf",
    createdAt: "2023-03-10",
    updatedAt: "2024-12-05",
  },
  {
    id: "proc-7",
    processId: "PRO-007",
    name: "Backup and Recovery",
    description: "Process for backing up critical data and systems and recovering them in case of data loss or disaster",
    categoryId: "cat-2",
    categoryName: "Information Technology",
    department: "IT",
    owner: "Tom Wilson",
    ownerId: "user-15",
    status: "active",
    criticality: "critical",
    type: "support",
    version: "2.8",
    effectiveDate: "2024-05-01",
    reviewDate: "2025-05-01",
    lastReviewedBy: "Alex Thompson",
    frequency: "daily",
    automationLevel: "fully_automated",
    inputs: ["Backup schedules", "Data classifications", "Recovery requirements"],
    outputs: ["Backup logs", "Recovery test reports", "Restore confirmations"],
    systems: ["Veeam", "AWS Backup", "Azure Recovery"],
    relatedControls: ["CTRL-013", "CTRL-014"],
    relatedRisks: ["RSK-014", "RSK-015"],
    kpis: ["Backup success rate", "Recovery time objective", "Recovery point objective"],
    documentUrl: "/docs/pro-007-backup-recovery.pdf",
    createdAt: "2023-05-25",
    updatedAt: "2024-10-20",
  },
  // HR Processes
  {
    id: "proc-8",
    processId: "PRO-008",
    name: "Employee Onboarding",
    description: "Process for onboarding new employees including orientation, training, and provisioning of resources",
    categoryId: "cat-3",
    categoryName: "Human Resources",
    department: "Human Resources",
    owner: "Lisa Anderson",
    ownerId: "user-12",
    status: "active",
    criticality: "high",
    type: "support",
    version: "3.0",
    effectiveDate: "2024-01-01",
    reviewDate: "2025-01-01",
    lastReviewedBy: "Jessica Taylor",
    frequency: "on_demand",
    automationLevel: "semi_automated",
    inputs: ["Offer acceptance", "Employee information", "Role requirements"],
    outputs: ["Onboarded employee", "Training completion", "System access"],
    systems: ["Workday", "BambooHR", "Learning Management System"],
    relatedControls: ["CTRL-019", "CTRL-020"],
    relatedRisks: ["RSK-016"],
    kpis: ["Time to productivity", "Onboarding satisfaction", "Training completion rate"],
    documentUrl: "/docs/pro-008-employee-onboarding.pdf",
    createdAt: "2023-07-15",
    updatedAt: "2024-08-30",
  },
  {
    id: "proc-9",
    processId: "PRO-009",
    name: "Performance Management",
    description: "Process for setting goals, conducting reviews, and managing employee performance",
    categoryId: "cat-3",
    categoryName: "Human Resources",
    department: "Human Resources",
    owner: "Jessica Taylor",
    ownerId: "user-13",
    status: "active",
    criticality: "medium",
    type: "management",
    version: "2.1",
    effectiveDate: "2024-03-01",
    reviewDate: "2025-03-01",
    lastReviewedBy: "Lisa Anderson",
    frequency: "quarterly",
    automationLevel: "semi_automated",
    inputs: ["Goal definitions", "Performance data", "Feedback"],
    outputs: ["Performance reviews", "Development plans", "Compensation recommendations"],
    systems: ["Workday", "15Five", "Culture Amp"],
    relatedControls: ["CTRL-021"],
    relatedRisks: ["RSK-017"],
    kpis: ["Review completion rate", "Goal achievement rate", "Employee satisfaction"],
    documentUrl: "/docs/pro-009-performance-management.pdf",
    createdAt: "2023-09-01",
    updatedAt: "2024-07-15",
  },
  {
    id: "proc-10",
    processId: "PRO-010",
    name: "Employee Offboarding",
    description: "Process for offboarding departing employees including exit interviews, knowledge transfer, and access revocation",
    categoryId: "cat-3",
    categoryName: "Human Resources",
    department: "Human Resources",
    owner: "Lisa Anderson",
    ownerId: "user-12",
    status: "active",
    criticality: "high",
    type: "support",
    version: "2.5",
    effectiveDate: "2024-02-01",
    reviewDate: "2025-02-01",
    lastReviewedBy: "John Smith",
    frequency: "on_demand",
    automationLevel: "semi_automated",
    inputs: ["Resignation notice", "Termination notice", "Checklist items"],
    outputs: ["Exit interview", "Knowledge transfer documents", "Final paycheck"],
    systems: ["Workday", "ServiceNow", "Okta"],
    relatedControls: ["CTRL-022", "CTRL-023"],
    relatedRisks: ["RSK-018", "RSK-019"],
    kpis: ["Offboarding completion rate", "Access revocation time", "Exit interview completion"],
    documentUrl: "/docs/pro-010-employee-offboarding.pdf",
    createdAt: "2023-06-20",
    updatedAt: "2024-11-05",
  },
  // Finance Processes
  {
    id: "proc-11",
    processId: "PRO-011",
    name: "Accounts Payable",
    description: "Process for receiving, verifying, and paying vendor invoices",
    categoryId: "cat-4",
    categoryName: "Finance & Accounting",
    department: "Finance",
    owner: "Robert Chen",
    ownerId: "user-14",
    status: "active",
    criticality: "high",
    type: "support",
    version: "3.4",
    effectiveDate: "2024-01-15",
    reviewDate: "2025-01-15",
    lastReviewedBy: "Amanda Jones",
    frequency: "continuous",
    automationLevel: "semi_automated",
    inputs: ["Vendor invoices", "Purchase orders", "Receipts"],
    outputs: ["Payments", "Payment confirmations", "Aging reports"],
    systems: ["SAP", "Coupa", "Banking Portal"],
    relatedControls: ["CTRL-024", "CTRL-025"],
    relatedRisks: ["RSK-020", "RSK-021"],
    kpis: ["Invoice processing time", "Payment accuracy", "Early payment discounts"],
    documentUrl: "/docs/pro-011-accounts-payable.pdf",
    createdAt: "2023-02-10",
    updatedAt: "2024-09-25",
  },
  {
    id: "proc-12",
    processId: "PRO-012",
    name: "Financial Reporting",
    description: "Process for preparing and publishing financial statements and regulatory reports",
    categoryId: "cat-4",
    categoryName: "Finance & Accounting",
    department: "Finance",
    owner: "Robert Chen",
    ownerId: "user-14",
    status: "active",
    criticality: "critical",
    type: "management",
    version: "4.0",
    effectiveDate: "2024-04-01",
    reviewDate: "2025-04-01",
    lastReviewedBy: "Sarah Wilson",
    frequency: "monthly",
    automationLevel: "semi_automated",
    inputs: ["General ledger data", "Subsidiary data", "Adjustments"],
    outputs: ["Financial statements", "Regulatory filings", "Management reports"],
    systems: ["SAP", "Workiva", "Power BI"],
    relatedControls: ["CTRL-026", "CTRL-027", "CTRL-028"],
    relatedRisks: ["RSK-022", "RSK-023"],
    kpis: ["Close cycle time", "Report accuracy", "Regulatory compliance"],
    documentUrl: "/docs/pro-012-financial-reporting.pdf",
    createdAt: "2023-01-05",
    updatedAt: "2024-12-10",
  },
  // Risk & Compliance Processes
  {
    id: "proc-13",
    processId: "PRO-013",
    name: "Risk Assessment",
    description: "Process for identifying, analyzing, and evaluating organizational risks",
    categoryId: "cat-5",
    categoryName: "Risk & Compliance",
    department: "Risk Management",
    owner: "Jane Doe",
    ownerId: "user-2",
    status: "active",
    criticality: "critical",
    type: "management",
    version: "3.1",
    effectiveDate: "2024-01-01",
    reviewDate: "2025-01-01",
    lastReviewedBy: "John Smith",
    frequency: "quarterly",
    automationLevel: "semi_automated",
    inputs: ["Risk register", "Control assessments", "External intelligence"],
    outputs: ["Risk assessments", "Heat maps", "Mitigation plans"],
    systems: ["ServiceNow GRC", "Archer", "Power BI"],
    relatedControls: ["CTRL-029", "CTRL-030"],
    relatedRisks: ["RSK-024"],
    kpis: ["Risk coverage", "Assessment completion", "Risk reduction rate"],
    documentUrl: "/docs/pro-013-risk-assessment.pdf",
    createdAt: "2023-03-15",
    updatedAt: "2024-10-30",
  },
  {
    id: "proc-14",
    processId: "PRO-014",
    name: "Compliance Monitoring",
    description: "Process for monitoring and ensuring compliance with regulatory requirements and internal policies",
    categoryId: "cat-5",
    categoryName: "Risk & Compliance",
    department: "Compliance",
    owner: "Sarah Wilson",
    ownerId: "user-5",
    status: "active",
    criticality: "high",
    type: "management",
    version: "2.7",
    effectiveDate: "2024-02-01",
    reviewDate: "2025-02-01",
    lastReviewedBy: "Jane Doe",
    frequency: "continuous",
    automationLevel: "semi_automated",
    inputs: ["Regulatory requirements", "Policy documents", "Control evidence"],
    outputs: ["Compliance reports", "Gap analyses", "Remediation plans"],
    systems: ["ServiceNow GRC", "OneTrust", "Compliance Management"],
    relatedControls: ["CTRL-031", "CTRL-032"],
    relatedRisks: ["RSK-025", "RSK-026"],
    kpis: ["Compliance rate", "Finding closure time", "Audit readiness"],
    documentUrl: "/docs/pro-014-compliance-monitoring.pdf",
    createdAt: "2023-04-20",
    updatedAt: "2024-11-15",
  },
  // Security Processes
  {
    id: "proc-15",
    processId: "PRO-015",
    name: "Vulnerability Management",
    description: "Process for identifying, assessing, and remediating security vulnerabilities",
    categoryId: "cat-7",
    categoryName: "Security",
    department: "Information Security",
    owner: "Mike Johnson",
    ownerId: "user-6",
    status: "active",
    criticality: "critical",
    type: "support",
    version: "4.5",
    effectiveDate: "2024-03-01",
    reviewDate: "2025-03-01",
    lastReviewedBy: "Chris Martinez",
    frequency: "continuous",
    automationLevel: "fully_automated",
    inputs: ["Vulnerability scans", "Threat intelligence", "Asset inventory"],
    outputs: ["Vulnerability reports", "Remediation tickets", "Risk scores"],
    systems: ["Qualys", "Tenable", "Jira"],
    relatedControls: ["CTRL-033", "CTRL-034", "CTRL-035"],
    relatedRisks: ["RSK-027", "RSK-028"],
    kpis: ["Mean time to remediate", "Critical vulnerability count", "Scan coverage"],
    documentUrl: "/docs/pro-015-vulnerability-management.pdf",
    createdAt: "2023-02-25",
    updatedAt: "2024-12-15",
  },
  {
    id: "proc-16",
    processId: "PRO-016",
    name: "Security Incident Response",
    description: "Process for detecting, containing, and recovering from security incidents",
    categoryId: "cat-7",
    categoryName: "Security",
    department: "Information Security",
    owner: "Mike Johnson",
    ownerId: "user-6",
    status: "active",
    criticality: "critical",
    type: "support",
    version: "3.8",
    effectiveDate: "2024-01-15",
    reviewDate: "2025-01-15",
    lastReviewedBy: "Alex Thompson",
    frequency: "on_demand",
    automationLevel: "semi_automated",
    inputs: ["Security alerts", "Threat intelligence", "Forensic data"],
    outputs: ["Incident reports", "Remediation actions", "Lessons learned"],
    systems: ["SIEM", "SOAR", "EDR"],
    relatedControls: ["CTRL-036", "CTRL-037"],
    relatedRisks: ["RSK-029", "RSK-030"],
    kpis: ["Mean time to detect", "Mean time to contain", "Incident recurrence"],
    documentUrl: "/docs/pro-016-security-incident-response.pdf",
    createdAt: "2023-01-10",
    updatedAt: "2024-11-25",
  },
  // Vendor Management Processes
  {
    id: "proc-17",
    processId: "PRO-017",
    name: "Vendor Onboarding",
    description: "Process for evaluating, approving, and onboarding new vendors",
    categoryId: "cat-8",
    categoryName: "Vendor Management",
    department: "Procurement",
    owner: "Nancy White",
    ownerId: "user-16",
    status: "active",
    criticality: "high",
    type: "support",
    version: "2.3",
    effectiveDate: "2024-04-01",
    reviewDate: "2025-04-01",
    lastReviewedBy: "Sarah Wilson",
    frequency: "on_demand",
    automationLevel: "semi_automated",
    inputs: ["Vendor applications", "Due diligence questionnaires", "Contracts"],
    outputs: ["Approved vendors", "Vendor records", "Contracts"],
    systems: ["SAP Ariba", "OneTrust", "DocuSign"],
    relatedControls: ["CTRL-038", "CTRL-039"],
    relatedRisks: ["RSK-031", "RSK-032"],
    kpis: ["Onboarding time", "Due diligence completion", "Contract compliance"],
    documentUrl: "/docs/pro-017-vendor-onboarding.pdf",
    createdAt: "2023-05-10",
    updatedAt: "2024-10-05",
  },
  {
    id: "proc-18",
    processId: "PRO-018",
    name: "Vendor Risk Assessment",
    description: "Process for assessing and monitoring vendor-related risks",
    categoryId: "cat-8",
    categoryName: "Vendor Management",
    department: "Procurement",
    owner: "Nancy White",
    ownerId: "user-16",
    status: "active",
    criticality: "high",
    type: "management",
    version: "2.0",
    effectiveDate: "2024-05-01",
    reviewDate: "2025-05-01",
    lastReviewedBy: "Jane Doe",
    frequency: "annually",
    automationLevel: "semi_automated",
    inputs: ["Vendor questionnaires", "Security assessments", "Financial data"],
    outputs: ["Risk ratings", "Remediation requirements", "Risk reports"],
    systems: ["OneTrust", "BitSight", "ServiceNow"],
    relatedControls: ["CTRL-040", "CTRL-041"],
    relatedRisks: ["RSK-033", "RSK-034"],
    kpis: ["Assessment completion rate", "High-risk vendor count", "Remediation closure"],
    documentUrl: "/docs/pro-018-vendor-risk-assessment.pdf",
    createdAt: "2023-06-05",
    updatedAt: "2024-09-15",
  },
  // Operations Processes
  {
    id: "proc-19",
    processId: "PRO-019",
    name: "Procurement",
    description: "Process for requisitioning, purchasing, and receiving goods and services",
    categoryId: "cat-6",
    categoryName: "Operations",
    department: "Procurement",
    owner: "Nancy White",
    ownerId: "user-16",
    status: "active",
    criticality: "medium",
    type: "support",
    version: "3.2",
    effectiveDate: "2024-02-15",
    reviewDate: "2025-02-15",
    lastReviewedBy: "Robert Chen",
    frequency: "on_demand",
    automationLevel: "semi_automated",
    inputs: ["Purchase requisitions", "Budget approvals", "Vendor information"],
    outputs: ["Purchase orders", "Receipts", "Payment requests"],
    systems: ["SAP", "Coupa", "ServiceNow"],
    relatedControls: ["CTRL-042", "CTRL-043"],
    relatedRisks: ["RSK-035"],
    kpis: ["Purchase cycle time", "Cost savings", "Contract compliance"],
    documentUrl: "/docs/pro-019-procurement.pdf",
    createdAt: "2023-03-25",
    updatedAt: "2024-08-20",
  },
  {
    id: "proc-20",
    processId: "PRO-020",
    name: "Business Continuity",
    description: "Process for maintaining and testing business continuity plans",
    categoryId: "cat-6",
    categoryName: "Operations",
    department: "Operations",
    owner: "Michael Brown",
    ownerId: "user-3",
    status: "active",
    criticality: "critical",
    type: "management",
    version: "2.6",
    effectiveDate: "2024-06-01",
    reviewDate: "2025-06-01",
    lastReviewedBy: "John Smith",
    frequency: "annually",
    automationLevel: "manual",
    inputs: ["Business impact analysis", "Recovery strategies", "Contact lists"],
    outputs: ["BCP documents", "Test results", "Improvement plans"],
    systems: ["Fusion Risk Management", "SharePoint", "Teams"],
    relatedControls: ["CTRL-044", "CTRL-045"],
    relatedRisks: ["RSK-036", "RSK-037"],
    kpis: ["Test completion rate", "Recovery time achieved", "Plan currency"],
    documentUrl: "/docs/pro-020-business-continuity.pdf",
    createdAt: "2023-07-30",
    updatedAt: "2024-07-01",
  },
  // Draft/Under Review Processes
  {
    id: "proc-21",
    processId: "PRO-021",
    name: "Data Classification",
    description: "Process for classifying and handling organizational data based on sensitivity",
    categoryId: "cat-7",
    categoryName: "Security",
    department: "Information Security",
    owner: "Mike Johnson",
    ownerId: "user-6",
    status: "under_review",
    criticality: "high",
    type: "management",
    version: "1.5",
    effectiveDate: "2024-08-01",
    reviewDate: "2025-02-01",
    lastReviewedBy: null,
    frequency: "on_demand",
    automationLevel: "semi_automated",
    inputs: ["Data inventory", "Classification criteria", "Regulatory requirements"],
    outputs: ["Classified data", "Handling guidelines", "Labels"],
    systems: ["Microsoft Purview", "Varonis", "SharePoint"],
    relatedControls: ["CTRL-046"],
    relatedRisks: ["RSK-038"],
    kpis: ["Classification coverage", "Misclassification rate", "Handling compliance"],
    documentUrl: null,
    createdAt: "2024-06-15",
    updatedAt: "2024-12-10",
  },
  {
    id: "proc-22",
    processId: "PRO-022",
    name: "AI Model Governance",
    description: "Process for governing the development, deployment, and monitoring of AI/ML models",
    categoryId: "cat-5",
    categoryName: "Risk & Compliance",
    department: "Data Science",
    owner: "Emily Zhang",
    ownerId: "user-10",
    status: "draft",
    criticality: "high",
    type: "management",
    version: "0.9",
    effectiveDate: "2025-01-01",
    reviewDate: "2025-07-01",
    lastReviewedBy: null,
    frequency: "continuous",
    automationLevel: "semi_automated",
    inputs: ["Model documentation", "Training data", "Performance metrics"],
    outputs: ["Model registry entries", "Bias assessments", "Monitoring reports"],
    systems: ["MLflow", "Weights & Biases", "Databricks"],
    relatedControls: [],
    relatedRisks: ["RSK-039", "RSK-040"],
    kpis: ["Model accuracy", "Bias metrics", "Drift detection"],
    documentUrl: null,
    createdAt: "2024-09-01",
    updatedAt: "2024-12-18",
  },
  // Deprecated Process
  {
    id: "proc-23",
    processId: "PRO-023",
    name: "Manual Invoice Processing",
    description: "Legacy process for manually processing vendor invoices (deprecated - use PRO-011)",
    categoryId: "cat-4",
    categoryName: "Finance & Accounting",
    department: "Finance",
    owner: "Robert Chen",
    ownerId: "user-14",
    status: "deprecated",
    criticality: "low",
    type: "support",
    version: "2.0",
    effectiveDate: "2022-01-01",
    reviewDate: "2024-01-01",
    lastReviewedBy: "Amanda Jones",
    frequency: "continuous",
    automationLevel: "manual",
    inputs: ["Paper invoices", "Email invoices"],
    outputs: ["Payments", "Payment records"],
    systems: ["Excel", "Banking Portal"],
    relatedControls: [],
    relatedRisks: [],
    kpis: [],
    documentUrl: "/docs/pro-023-manual-invoice-processing.pdf",
    createdAt: "2022-01-01",
    updatedAt: "2024-06-01",
  },
];

// Process Steps for a sample process (Incident Management - PRO-004)
export const processSteps: ProcessStep[] = [
  {
    id: "step-1",
    processId: "proc-4",
    stepNumber: 1,
    name: "Incident Detection",
    description: "Detect and capture incidents from monitoring tools, user reports, or automated alerts",
    responsible: "Service Desk",
    accountable: "IT Operations Manager",
    consulted: ["Security Team", "Application Owners"],
    informed: ["IT Management"],
    duration: "5 minutes",
    inputs: ["Monitoring alerts", "User reports", "Automated tickets"],
    outputs: ["Incident ticket created"],
    systems: ["ServiceNow", "PagerDuty"],
    controls: ["CTRL-007"],
    isDecisionPoint: false,
    decisionOptions: null,
  },
  {
    id: "step-2",
    processId: "proc-4",
    stepNumber: 2,
    name: "Incident Logging",
    description: "Record incident details including description, affected systems, and initial categorization",
    responsible: "Service Desk Analyst",
    accountable: "Service Desk Lead",
    consulted: ["Reporting User"],
    informed: ["IT Management"],
    duration: "10 minutes",
    inputs: ["Incident details", "User information"],
    outputs: ["Logged incident ticket"],
    systems: ["ServiceNow"],
    controls: ["CTRL-008"],
    isDecisionPoint: false,
    decisionOptions: null,
  },
  {
    id: "step-3",
    processId: "proc-4",
    stepNumber: 3,
    name: "Incident Categorization",
    description: "Categorize incident by type, priority, and impact level",
    responsible: "Service Desk Analyst",
    accountable: "Service Desk Lead",
    consulted: ["Technical Teams"],
    informed: ["Assignment Groups"],
    duration: "5 minutes",
    inputs: ["Incident ticket", "Categorization matrix"],
    outputs: ["Categorized incident"],
    systems: ["ServiceNow"],
    controls: [],
    isDecisionPoint: true,
    decisionOptions: ["Critical - P1", "High - P2", "Medium - P3", "Low - P4"],
  },
  {
    id: "step-4",
    processId: "proc-4",
    stepNumber: 4,
    name: "Initial Diagnosis",
    description: "Perform initial diagnosis to understand the incident and identify potential solutions",
    responsible: "Technical Support",
    accountable: "Technical Lead",
    consulted: ["Subject Matter Experts"],
    informed: ["Service Desk"],
    duration: "30 minutes",
    inputs: ["Categorized incident", "Knowledge base"],
    outputs: ["Diagnosis report", "Potential solutions"],
    systems: ["ServiceNow", "Knowledge Base"],
    controls: [],
    isDecisionPoint: true,
    decisionOptions: ["Known Issue", "New Issue", "Escalate to L2"],
  },
  {
    id: "step-5",
    processId: "proc-4",
    stepNumber: 5,
    name: "Escalation (if required)",
    description: "Escalate to appropriate team or management if resolution is not possible at current level",
    responsible: "Technical Support",
    accountable: "IT Operations Manager",
    consulted: ["L2/L3 Support", "Management"],
    informed: ["Affected Users", "Stakeholders"],
    duration: "15 minutes",
    inputs: ["Unresolved incident", "Escalation criteria"],
    outputs: ["Escalated incident", "Management notification"],
    systems: ["ServiceNow", "PagerDuty"],
    controls: ["CTRL-017"],
    isDecisionPoint: false,
    decisionOptions: null,
  },
  {
    id: "step-6",
    processId: "proc-4",
    stepNumber: 6,
    name: "Resolution Implementation",
    description: "Implement the identified solution to resolve the incident",
    responsible: "Technical Support",
    accountable: "Technical Lead",
    consulted: ["Change Management", "Security"],
    informed: ["Affected Users"],
    duration: "Variable",
    inputs: ["Solution plan", "Required resources"],
    outputs: ["Implemented resolution"],
    systems: ["Various technical systems"],
    controls: ["CTRL-009"],
    isDecisionPoint: false,
    decisionOptions: null,
  },
  {
    id: "step-7",
    processId: "proc-4",
    stepNumber: 7,
    name: "Resolution Verification",
    description: "Verify that the incident has been resolved and service is restored",
    responsible: "Technical Support",
    accountable: "Service Desk Lead",
    consulted: ["Reporting User", "Application Owners"],
    informed: ["IT Management"],
    duration: "15 minutes",
    inputs: ["Implemented resolution"],
    outputs: ["Verification confirmation"],
    systems: ["Monitoring Tools", "ServiceNow"],
    controls: [],
    isDecisionPoint: true,
    decisionOptions: ["Resolved", "Not Resolved - Reopen"],
  },
  {
    id: "step-8",
    processId: "proc-4",
    stepNumber: 8,
    name: "Incident Closure",
    description: "Close the incident ticket and document the resolution for future reference",
    responsible: "Service Desk Analyst",
    accountable: "Service Desk Lead",
    consulted: ["Reporting User"],
    informed: ["IT Management", "Knowledge Team"],
    duration: "10 minutes",
    inputs: ["Verified resolution"],
    outputs: ["Closed incident", "Knowledge article (if applicable)"],
    systems: ["ServiceNow", "Knowledge Base"],
    controls: ["CTRL-008"],
    isDecisionPoint: false,
    decisionOptions: null,
  },
];

// Process Risks
export const processRisks: ProcessRisk[] = [
  {
    id: "prisk-1",
    processId: "proc-1",
    riskId: "RSK-001",
    riskName: "Customer Identity Fraud",
    riskCategory: "Operational Risk",
    likelihood: 3,
    impact: 4,
    riskScore: 12,
    riskLevel: "high",
    mitigationStatus: "in_progress",
    controlIds: ["CTRL-001", "CTRL-002"],
  },
  {
    id: "prisk-2",
    processId: "proc-1",
    riskId: "RSK-005",
    riskName: "Data Entry Errors",
    riskCategory: "Operational Risk",
    likelihood: 4,
    impact: 2,
    riskScore: 8,
    riskLevel: "medium",
    mitigationStatus: "completed",
    controlIds: ["CTRL-015"],
  },
  {
    id: "prisk-3",
    processId: "proc-4",
    riskId: "RSK-004",
    riskName: "Service Outage",
    riskCategory: "Technology Risk",
    likelihood: 3,
    impact: 5,
    riskScore: 15,
    riskLevel: "critical",
    mitigationStatus: "in_progress",
    controlIds: ["CTRL-007", "CTRL-008"],
  },
  {
    id: "prisk-4",
    processId: "proc-6",
    riskId: "RSK-007",
    riskName: "Unauthorized Access",
    riskCategory: "Security Risk",
    likelihood: 2,
    impact: 5,
    riskScore: 10,
    riskLevel: "high",
    mitigationStatus: "completed",
    controlIds: ["CTRL-011", "CTRL-012"],
  },
  {
    id: "prisk-5",
    processId: "proc-15",
    riskId: "RSK-027",
    riskName: "Unpatched Vulnerabilities",
    riskCategory: "Security Risk",
    likelihood: 4,
    impact: 4,
    riskScore: 16,
    riskLevel: "critical",
    mitigationStatus: "in_progress",
    controlIds: ["CTRL-033", "CTRL-034"],
  },
];

// Process Controls
export const processControls: ProcessControl[] = [
  {
    id: "pctrl-1",
    processId: "proc-1",
    controlId: "CTRL-001",
    controlName: "Identity Verification",
    controlType: "preventive",
    frequency: "continuous",
    automationLevel: "semi_automated",
    effectiveness: "effective",
    lastTestedDate: "2024-11-15",
    owner: "Amanda Jones",
  },
  {
    id: "pctrl-2",
    processId: "proc-1",
    controlId: "CTRL-002",
    controlName: "Document Validation",
    controlType: "preventive",
    frequency: "continuous",
    automationLevel: "semi_automated",
    effectiveness: "effective",
    lastTestedDate: "2024-11-15",
    owner: "Amanda Jones",
  },
  {
    id: "pctrl-3",
    processId: "proc-4",
    controlId: "CTRL-007",
    controlName: "Incident Monitoring",
    controlType: "detective",
    frequency: "continuous",
    automationLevel: "fully_automated",
    effectiveness: "effective",
    lastTestedDate: "2024-12-01",
    owner: "Alex Thompson",
  },
  {
    id: "pctrl-4",
    processId: "proc-6",
    controlId: "CTRL-011",
    controlName: "Access Request Approval",
    controlType: "preventive",
    frequency: "continuous",
    automationLevel: "semi_automated",
    effectiveness: "effective",
    lastTestedDate: "2024-10-20",
    owner: "Rachel Kim",
  },
  {
    id: "pctrl-5",
    processId: "proc-15",
    controlId: "CTRL-033",
    controlName: "Vulnerability Scanning",
    controlType: "detective",
    frequency: "weekly",
    automationLevel: "fully_automated",
    effectiveness: "effective",
    lastTestedDate: "2024-12-15",
    owner: "Mike Johnson",
  },
];

// Process Documents
export const processDocuments: ProcessDocument[] = [
  {
    id: "doc-1",
    processId: "proc-1",
    name: "Customer Onboarding Procedure",
    type: "procedure",
    version: "3.2",
    status: "approved",
    fileUrl: "/docs/pro-001-procedure.pdf",
    uploadedBy: "Amanda Jones",
    uploadedAt: "2024-11-01",
    approvedBy: "John Smith",
    approvedAt: "2024-11-15",
  },
  {
    id: "doc-2",
    processId: "proc-1",
    name: "Customer Onboarding Flowchart",
    type: "flowchart",
    version: "3.2",
    status: "approved",
    fileUrl: "/docs/pro-001-flowchart.pdf",
    uploadedBy: "Amanda Jones",
    uploadedAt: "2024-11-01",
    approvedBy: "John Smith",
    approvedAt: "2024-11-15",
  },
  {
    id: "doc-3",
    processId: "proc-4",
    name: "Incident Management SOP",
    type: "sop",
    version: "5.0",
    status: "approved",
    fileUrl: "/docs/pro-004-sop.pdf",
    uploadedBy: "Alex Thompson",
    uploadedAt: "2024-12-01",
    approvedBy: "Chris Martinez",
    approvedAt: "2024-12-05",
  },
  {
    id: "doc-4",
    processId: "proc-4",
    name: "Incident Escalation Matrix",
    type: "work_instruction",
    version: "5.0",
    status: "approved",
    fileUrl: "/docs/pro-004-escalation.pdf",
    uploadedBy: "Alex Thompson",
    uploadedAt: "2024-12-01",
    approvedBy: "Chris Martinez",
    approvedAt: "2024-12-05",
  },
  {
    id: "doc-5",
    processId: "proc-22",
    name: "AI Model Governance Policy",
    type: "policy",
    version: "0.9",
    status: "draft",
    fileUrl: "/docs/pro-022-policy-draft.pdf",
    uploadedBy: "Emily Zhang",
    uploadedAt: "2024-12-10",
    approvedBy: null,
    approvedAt: null,
  },
];

// Process Metrics
export const processMetrics: ProcessMetric[] = [
  {
    id: "metric-1",
    processId: "proc-1",
    name: "Customer Onboarding Time",
    description: "Average time to complete customer onboarding",
    target: 24,
    actual: 18,
    unit: "hours",
    trend: "down",
    status: "on_track",
    measurementFrequency: "weekly",
    lastMeasured: "2024-12-20",
  },
  {
    id: "metric-2",
    processId: "proc-1",
    name: "Onboarding Error Rate",
    description: "Percentage of onboarding applications with errors",
    target: 5,
    actual: 3.2,
    unit: "%",
    trend: "down",
    status: "on_track",
    measurementFrequency: "weekly",
    lastMeasured: "2024-12-20",
  },
  {
    id: "metric-3",
    processId: "proc-4",
    name: "Mean Time to Resolve",
    description: "Average time to resolve incidents",
    target: 4,
    actual: 3.5,
    unit: "hours",
    trend: "down",
    status: "on_track",
    measurementFrequency: "daily",
    lastMeasured: "2024-12-22",
  },
  {
    id: "metric-4",
    processId: "proc-4",
    name: "First Call Resolution Rate",
    description: "Percentage of incidents resolved on first contact",
    target: 70,
    actual: 68,
    unit: "%",
    trend: "up",
    status: "at_risk",
    measurementFrequency: "weekly",
    lastMeasured: "2024-12-20",
  },
  {
    id: "metric-5",
    processId: "proc-15",
    name: "Critical Vulnerability Count",
    description: "Number of unresolved critical vulnerabilities",
    target: 0,
    actual: 3,
    unit: "count",
    trend: "down",
    status: "off_track",
    measurementFrequency: "daily",
    lastMeasured: "2024-12-22",
  },
  {
    id: "metric-6",
    processId: "proc-6",
    name: "Access Provisioning Time",
    description: "Average time to provision user access",
    target: 4,
    actual: 2.5,
    unit: "hours",
    trend: "stable",
    status: "on_track",
    measurementFrequency: "weekly",
    lastMeasured: "2024-12-20",
  },
];

// Process Change Log
export const processChangeLogs: ProcessChangeLog[] = [
  {
    id: "change-1",
    processId: "proc-4",
    changeType: "updated",
    description: "Updated incident categorization matrix to include AI-related incidents",
    changedBy: "Alex Thompson",
    changedAt: "2024-12-01",
    previousVersion: "4.9",
    newVersion: "5.0",
  },
  {
    id: "change-2",
    processId: "proc-1",
    changeType: "reviewed",
    description: "Annual process review completed - no changes required",
    changedBy: "John Smith",
    changedAt: "2024-11-20",
    previousVersion: "3.2",
    newVersion: "3.2",
  },
  {
    id: "change-3",
    processId: "proc-22",
    changeType: "created",
    description: "Initial draft of AI Model Governance process",
    changedBy: "Emily Zhang",
    changedAt: "2024-09-01",
    previousVersion: null,
    newVersion: "0.9",
  },
  {
    id: "change-4",
    processId: "proc-15",
    changeType: "updated",
    description: "Added automated remediation workflows for low-risk vulnerabilities",
    changedBy: "Mike Johnson",
    changedAt: "2024-12-15",
    previousVersion: "4.4",
    newVersion: "4.5",
  },
  {
    id: "change-5",
    processId: "proc-23",
    changeType: "deprecated",
    description: "Process deprecated in favor of automated AP process (PRO-011)",
    changedBy: "Robert Chen",
    changedAt: "2024-06-01",
    previousVersion: "2.0",
    newVersion: "2.0",
  },
];

// Organization Process Stats Helper
export function getOrganizationProcessStats() {
  const totalProcesses = businessProcesses.length;
  const activeProcesses = businessProcesses.filter((p) => p.status === "active").length;
  const draftProcesses = businessProcesses.filter((p) => p.status === "draft").length;
  const underReviewProcesses = businessProcesses.filter((p) => p.status === "under_review").length;
  const deprecatedProcesses = businessProcesses.filter((p) => p.status === "deprecated").length;

  const criticalProcesses = businessProcesses.filter((p) => p.criticality === "critical").length;
  const highCriticalityProcesses = businessProcesses.filter((p) => p.criticality === "high").length;

  const coreProcesses = businessProcesses.filter((p) => p.type === "core").length;
  const supportProcesses = businessProcesses.filter((p) => p.type === "support").length;
  const managementProcesses = businessProcesses.filter((p) => p.type === "management").length;

  const fullyAutomatedProcesses = businessProcesses.filter((p) => p.automationLevel === "fully_automated").length;
  const semiAutomatedProcesses = businessProcesses.filter((p) => p.automationLevel === "semi_automated").length;
  const manualProcesses = businessProcesses.filter((p) => p.automationLevel === "manual").length;

  const totalCategories = processCategories.length;

  // Processes by category
  const processesByCategory = businessProcesses.reduce((acc, process) => {
    acc[process.categoryName] = (acc[process.categoryName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Processes by department
  const processesByDepartment = businessProcesses.reduce((acc, process) => {
    acc[process.department] = (acc[process.department] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Processes due for review (within next 30 days)
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
  const processesDueForReview = businessProcesses.filter((p) => {
    const reviewDate = new Date(p.reviewDate);
    return reviewDate <= thirtyDaysFromNow && p.status === "active";
  }).length;

  return {
    totalProcesses,
    activeProcesses,
    draftProcesses,
    underReviewProcesses,
    deprecatedProcesses,
    criticalProcesses,
    highCriticalityProcesses,
    coreProcesses,
    supportProcesses,
    managementProcesses,
    fullyAutomatedProcesses,
    semiAutomatedProcesses,
    manualProcesses,
    totalCategories,
    processesByCategory,
    processesByDepartment,
    processesDueForReview,
  };
}

// ==================== Organization Settings Data ====================

export interface OrganizationInfo {
  name: string;
  legalName: string;
  industry: string;
  size: string;
  website: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  taxId: string;
  registrationNumber: string;
  foundedYear: number;
  fiscalYearEnd: string;
  timezone: string;
  currency: string;
  language: string;
  logo: string | null;
}

export interface SecuritySettings {
  passwordPolicy: {
    minLength: number;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSpecialChars: boolean;
    expirationDays: number;
    preventReuse: number;
    lockoutAttempts: number;
    lockoutDuration: number;
  };
  sessionSettings: {
    sessionTimeout: number;
    maxConcurrentSessions: number;
    requireReauthForSensitive: boolean;
    rememberMeDuration: number;
  };
  mfaSettings: {
    enabled: boolean;
    required: boolean;
    methods: string[];
    gracePeriodDays: number;
  };
  ipRestrictions: {
    enabled: boolean;
    allowedIps: string[];
    blockedIps: string[];
  };
  auditSettings: {
    logAllActions: boolean;
    retentionDays: number;
    alertOnSuspicious: boolean;
  };
}

export interface NotificationSettings {
  emailNotifications: {
    enabled: boolean;
    digestFrequency: "realtime" | "hourly" | "daily" | "weekly";
    categories: {
      security: boolean;
      compliance: boolean;
      risks: boolean;
      tasks: boolean;
      reports: boolean;
      system: boolean;
    };
  };
  inAppNotifications: {
    enabled: boolean;
    showBadge: boolean;
    playSound: boolean;
    categories: {
      security: boolean;
      compliance: boolean;
      risks: boolean;
      tasks: boolean;
      reports: boolean;
      system: boolean;
    };
  };
  alertSettings: {
    criticalRiskAlerts: boolean;
    complianceDeadlines: boolean;
    auditReminders: boolean;
    systemAlerts: boolean;
    escalationAlerts: boolean;
  };
  recipients: {
    adminAlerts: string[];
    securityAlerts: string[];
    complianceAlerts: string[];
  };
}

export interface IntegrationSettings {
  sso: {
    enabled: boolean;
    provider: string;
    entityId: string;
    ssoUrl: string;
    certificate: string | null;
    enforceForAllUsers: boolean;
  };
  apiKeys: {
    id: string;
    name: string;
    key: string;
    permissions: string[];
    createdAt: string;
    lastUsed: string | null;
    expiresAt: string | null;
    status: "active" | "expired" | "revoked";
  }[];
  webhooks: {
    id: string;
    name: string;
    url: string;
    events: string[];
    secret: string;
    status: "active" | "inactive" | "failed";
    lastTriggered: string | null;
    failureCount: number;
  }[];
  connectedApps: {
    id: string;
    name: string;
    type: string;
    status: "connected" | "disconnected" | "error";
    lastSync: string | null;
    config: Record<string, string>;
  }[];
}

export interface WorkflowSettings {
  approvalWorkflows: {
    riskApproval: {
      enabled: boolean;
      requiredApprovers: number;
      approverRoles: string[];
      escalationDays: number;
    };
    controlApproval: {
      enabled: boolean;
      requiredApprovers: number;
      approverRoles: string[];
      escalationDays: number;
    };
    exceptionApproval: {
      enabled: boolean;
      requiredApprovers: number;
      approverRoles: string[];
      escalationDays: number;
    };
    policyApproval: {
      enabled: boolean;
      requiredApprovers: number;
      approverRoles: string[];
      escalationDays: number;
    };
  };
  automationRules: {
    id: string;
    name: string;
    trigger: string;
    conditions: string[];
    actions: string[];
    enabled: boolean;
    lastTriggered: string | null;
  }[];
  escalationRules: {
    id: string;
    name: string;
    condition: string;
    escalateTo: string;
    afterDays: number;
    enabled: boolean;
  }[];
}

export interface DataManagementSettings {
  backup: {
    enabled: boolean;
    frequency: "daily" | "weekly" | "monthly";
    retentionDays: number;
    lastBackup: string | null;
    nextScheduled: string;
    location: string;
    encryption: boolean;
  };
  dataRetention: {
    auditLogs: number;
    riskAssessments: number;
    complianceRecords: number;
    archivedData: number;
    deletedRecords: number;
  };
  export: {
    allowedFormats: string[];
    maxRecords: number;
    includeAttachments: boolean;
    requireApproval: boolean;
  };
  import: {
    allowedFormats: string[];
    maxFileSize: number;
    validateBeforeImport: boolean;
    duplicateHandling: "skip" | "update" | "create_new";
  };
}

export interface BrandingSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logo: string | null;
  favicon: string | null;
  loginBackground: string | null;
  customCss: string | null;
  emailTemplate: {
    headerColor: string;
    footerText: string;
    logoPosition: "left" | "center" | "right";
  };
}

// Organization Info
export const organizationInfo: OrganizationInfo = {
  name: "VerifAI Technologies",
  legalName: "VerifAI Technologies, Inc.",
  industry: "Technology",
  size: "201-500 employees",
  website: "https://verifai.com",
  email: "contact@verifai.com",
  phone: "+1 (555) 123-4567",
  address: {
    street: "100 Innovation Drive, Suite 500",
    city: "San Francisco",
    state: "California",
    postalCode: "94105",
    country: "United States",
  },
  taxId: "XX-XXXXXXX",
  registrationNumber: "C1234567",
  foundedYear: 2019,
  fiscalYearEnd: "December",
  timezone: "America/Los_Angeles",
  currency: "USD",
  language: "en-US",
  logo: null,
};

// Security Settings
export const securitySettings: SecuritySettings = {
  passwordPolicy: {
    minLength: 12,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
    expirationDays: 90,
    preventReuse: 5,
    lockoutAttempts: 5,
    lockoutDuration: 30,
  },
  sessionSettings: {
    sessionTimeout: 30,
    maxConcurrentSessions: 3,
    requireReauthForSensitive: true,
    rememberMeDuration: 14,
  },
  mfaSettings: {
    enabled: true,
    required: true,
    methods: ["authenticator", "sms", "email"],
    gracePeriodDays: 7,
  },
  ipRestrictions: {
    enabled: false,
    allowedIps: ["192.168.1.0/24", "10.0.0.0/8"],
    blockedIps: [],
  },
  auditSettings: {
    logAllActions: true,
    retentionDays: 365,
    alertOnSuspicious: true,
  },
};

// Notification Settings
export const notificationSettings: NotificationSettings = {
  emailNotifications: {
    enabled: true,
    digestFrequency: "daily",
    categories: {
      security: true,
      compliance: true,
      risks: true,
      tasks: true,
      reports: true,
      system: true,
    },
  },
  inAppNotifications: {
    enabled: true,
    showBadge: true,
    playSound: false,
    categories: {
      security: true,
      compliance: true,
      risks: true,
      tasks: true,
      reports: true,
      system: true,
    },
  },
  alertSettings: {
    criticalRiskAlerts: true,
    complianceDeadlines: true,
    auditReminders: true,
    systemAlerts: true,
    escalationAlerts: true,
  },
  recipients: {
    adminAlerts: ["admin@verifai.com", "security@verifai.com"],
    securityAlerts: ["security@verifai.com", "ciso@verifai.com"],
    complianceAlerts: ["compliance@verifai.com", "legal@verifai.com"],
  },
};

// Integration Settings
export const integrationSettings: IntegrationSettings = {
  sso: {
    enabled: true,
    provider: "Okta",
    entityId: "https://verifai.okta.com",
    ssoUrl: "https://verifai.okta.com/sso/saml",
    certificate: "-----BEGIN CERTIFICATE-----\nMIIC...\n-----END CERTIFICATE-----",
    enforceForAllUsers: false,
  },
  apiKeys: [
    {
      id: "key-1",
      name: "Production API Key",
      key: "vfai_prod_xxxxxxxxxxxxx",
      permissions: ["read:risks", "write:risks", "read:controls", "read:reports"],
      createdAt: "2024-06-15",
      lastUsed: "2024-12-22",
      expiresAt: "2025-06-15",
      status: "active",
    },
    {
      id: "key-2",
      name: "Integration Service",
      key: "vfai_int_xxxxxxxxxxxxx",
      permissions: ["read:all", "write:all"],
      createdAt: "2024-09-01",
      lastUsed: "2024-12-21",
      expiresAt: null,
      status: "active",
    },
    {
      id: "key-3",
      name: "Legacy System Key",
      key: "vfai_leg_xxxxxxxxxxxxx",
      permissions: ["read:risks"],
      createdAt: "2024-01-10",
      lastUsed: "2024-10-15",
      expiresAt: "2024-12-01",
      status: "expired",
    },
  ],
  webhooks: [
    {
      id: "hook-1",
      name: "Slack Notifications",
      url: "https://hooks.slack.com/services/xxx/yyy/zzz",
      events: ["risk.created", "risk.updated", "control.failed"],
      secret: "whsec_xxxxxxxxxxxxx",
      status: "active",
      lastTriggered: "2024-12-22T10:30:00Z",
      failureCount: 0,
    },
    {
      id: "hook-2",
      name: "ServiceNow Integration",
      url: "https://instance.service-now.com/api/webhook",
      events: ["incident.created", "risk.critical"],
      secret: "whsec_yyyyyyyyyyyyy",
      status: "active",
      lastTriggered: "2024-12-21T15:45:00Z",
      failureCount: 0,
    },
    {
      id: "hook-3",
      name: "Legacy Alert System",
      url: "https://legacy.internal/alerts",
      events: ["all"],
      secret: "whsec_zzzzzzzzzzzzz",
      status: "failed",
      lastTriggered: "2024-12-18T09:00:00Z",
      failureCount: 5,
    },
  ],
  connectedApps: [
    {
      id: "app-1",
      name: "Jira",
      type: "Issue Tracking",
      status: "connected",
      lastSync: "2024-12-22T08:00:00Z",
      config: { projectKey: "GRC", syncInterval: "15m" },
    },
    {
      id: "app-2",
      name: "ServiceNow",
      type: "ITSM",
      status: "connected",
      lastSync: "2024-12-22T07:30:00Z",
      config: { instance: "verifai", syncInterval: "30m" },
    },
    {
      id: "app-3",
      name: "Qualys",
      type: "Vulnerability Scanner",
      status: "connected",
      lastSync: "2024-12-21T23:00:00Z",
      config: { scanFrequency: "daily" },
    },
    {
      id: "app-4",
      name: "AWS SecurityHub",
      type: "Cloud Security",
      status: "error",
      lastSync: "2024-12-20T12:00:00Z",
      config: { region: "us-west-2", accountId: "123456789012" },
    },
  ],
};

// Workflow Settings
export const workflowSettings: WorkflowSettings = {
  approvalWorkflows: {
    riskApproval: {
      enabled: true,
      requiredApprovers: 2,
      approverRoles: ["Risk Manager", "Department Head"],
      escalationDays: 5,
    },
    controlApproval: {
      enabled: true,
      requiredApprovers: 1,
      approverRoles: ["Compliance Officer", "Control Owner"],
      escalationDays: 3,
    },
    exceptionApproval: {
      enabled: true,
      requiredApprovers: 2,
      approverRoles: ["Risk Manager", "CISO", "Compliance Officer"],
      escalationDays: 2,
    },
    policyApproval: {
      enabled: true,
      requiredApprovers: 3,
      approverRoles: ["Policy Owner", "Legal", "Executive"],
      escalationDays: 7,
    },
  },
  automationRules: [
    {
      id: "rule-1",
      name: "Auto-assign Critical Risks",
      trigger: "risk.created",
      conditions: ["risk.rating == 'critical'"],
      actions: ["assign_to_risk_manager", "send_alert", "create_task"],
      enabled: true,
      lastTriggered: "2024-12-20T14:30:00Z",
    },
    {
      id: "rule-2",
      name: "Compliance Deadline Reminder",
      trigger: "schedule.daily",
      conditions: ["control.due_date < 7_days"],
      actions: ["send_reminder", "update_status"],
      enabled: true,
      lastTriggered: "2024-12-22T06:00:00Z",
    },
    {
      id: "rule-3",
      name: "Escalate Overdue Tasks",
      trigger: "schedule.daily",
      conditions: ["task.overdue > 3_days"],
      actions: ["escalate_to_manager", "send_alert"],
      enabled: true,
      lastTriggered: "2024-12-22T06:00:00Z",
    },
    {
      id: "rule-4",
      name: "Archive Completed Assessments",
      trigger: "assessment.completed",
      conditions: ["assessment.age > 30_days"],
      actions: ["archive_record", "generate_report"],
      enabled: false,
      lastTriggered: null,
    },
  ],
  escalationRules: [
    {
      id: "esc-1",
      name: "Risk Approval Escalation",
      condition: "Pending approval > 5 days",
      escalateTo: "Department Head",
      afterDays: 5,
      enabled: true,
    },
    {
      id: "esc-2",
      name: "Critical Risk Escalation",
      condition: "Critical risk unaddressed",
      escalateTo: "CISO",
      afterDays: 2,
      enabled: true,
    },
    {
      id: "esc-3",
      name: "Compliance Deadline Escalation",
      condition: "Control past due date",
      escalateTo: "Compliance Officer",
      afterDays: 1,
      enabled: true,
    },
  ],
};

// Data Management Settings
export const dataManagementSettings: DataManagementSettings = {
  backup: {
    enabled: true,
    frequency: "daily",
    retentionDays: 90,
    lastBackup: "2024-12-22T02:00:00Z",
    nextScheduled: "2024-12-23T02:00:00Z",
    location: "AWS S3 (us-west-2)",
    encryption: true,
  },
  dataRetention: {
    auditLogs: 365,
    riskAssessments: 730,
    complianceRecords: 2555,
    archivedData: 1825,
    deletedRecords: 90,
  },
  export: {
    allowedFormats: ["csv", "xlsx", "pdf", "json"],
    maxRecords: 50000,
    includeAttachments: true,
    requireApproval: false,
  },
  import: {
    allowedFormats: ["csv", "xlsx", "json"],
    maxFileSize: 50,
    validateBeforeImport: true,
    duplicateHandling: "update",
  },
};

// Branding Settings
export const brandingSettings: BrandingSettings = {
  primaryColor: "#0066FF",
  secondaryColor: "#1a1a2e",
  accentColor: "#00D4AA",
  logo: null,
  favicon: null,
  loginBackground: null,
  customCss: null,
  emailTemplate: {
    headerColor: "#0066FF",
    footerText: "© 2024 VerifAI Technologies. All rights reserved.",
    logoPosition: "center",
  },
};

// Available Timezones
export const timezones = [
  { value: "America/Los_Angeles", label: "Pacific Time (US & Canada)" },
  { value: "America/Denver", label: "Mountain Time (US & Canada)" },
  { value: "America/Chicago", label: "Central Time (US & Canada)" },
  { value: "America/New_York", label: "Eastern Time (US & Canada)" },
  { value: "Europe/London", label: "London (GMT)" },
  { value: "Europe/Paris", label: "Paris (CET)" },
  { value: "Europe/Berlin", label: "Berlin (CET)" },
  { value: "Asia/Tokyo", label: "Tokyo (JST)" },
  { value: "Asia/Singapore", label: "Singapore (SGT)" },
  { value: "Australia/Sydney", label: "Sydney (AEDT)" },
];

// Available Currencies
export const currencies = [
  { value: "USD", label: "US Dollar ($)", symbol: "$" },
  { value: "EUR", label: "Euro (€)", symbol: "€" },
  { value: "GBP", label: "British Pound (£)", symbol: "£" },
  { value: "JPY", label: "Japanese Yen (¥)", symbol: "¥" },
  { value: "AUD", label: "Australian Dollar (A$)", symbol: "A$" },
  { value: "CAD", label: "Canadian Dollar (C$)", symbol: "C$" },
  { value: "CHF", label: "Swiss Franc (CHF)", symbol: "CHF" },
  { value: "SGD", label: "Singapore Dollar (S$)", symbol: "S$" },
];

// Available Languages
export const languages = [
  { value: "en-US", label: "English (US)" },
  { value: "en-GB", label: "English (UK)" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "ja", label: "Japanese" },
  { value: "zh-CN", label: "Chinese (Simplified)" },
  { value: "pt-BR", label: "Portuguese (Brazil)" },
];

// Industries
export const industries = [
  "Technology",
  "Financial Services",
  "Healthcare",
  "Manufacturing",
  "Retail",
  "Energy",
  "Telecommunications",
  "Government",
  "Education",
  "Professional Services",
  "Transportation",
  "Real Estate",
  "Media & Entertainment",
  "Non-Profit",
  "Other",
];

// Company Sizes
export const companySizes = [
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "501-1000 employees",
  "1001-5000 employees",
  "5001-10000 employees",
  "10001+ employees",
];

// ==========================================
// INTERNAL AUDIT MODULE DATA
// ==========================================

// Audit Types
export type AuditType = "Internal" | "External" | "Regulatory" | "SOX" | "IT" | "Operational" | "Financial" | "Compliance";
export type AuditStatus = "Planned" | "In Progress" | "Fieldwork" | "Draft Report" | "Final Report" | "Completed" | "Cancelled";
export type FindingSeverity = "Critical" | "High" | "Medium" | "Low" | "Observation";
export type FindingStatus = "Open" | "In Progress" | "Remediation Pending" | "Closed" | "Accepted" | "Overdue";
export type AuditRiskLevel = "Critical" | "High" | "Medium" | "Low";

// Audit Engagement Interface
export interface AuditEngagement {
  id: string;
  auditId: string;
  name: string;
  type: AuditType;
  status: AuditStatus;
  department: string;
  scope: string;
  objectives: string[];
  leadAuditor: string;
  auditTeam: string[];
  plannedStartDate: string;
  plannedEndDate: string;
  actualStartDate: string | null;
  actualEndDate: string | null;
  budget: number;
  actualCost: number | null;
  riskRating: AuditRiskLevel;
  findingsCount: { critical: number; high: number; medium: number; low: number; observations: number };
  progress: number;
  createdAt: string;
  updatedAt: string;
}

// Audit Finding Interface
export interface AuditFinding {
  id: string;
  findingId: string;
  auditId: string;
  auditName: string;
  title: string;
  description: string;
  severity: FindingSeverity;
  status: FindingStatus;
  category: string;
  rootCause: string;
  impact: string;
  recommendation: string;
  managementResponse: string | null;
  responsibleOwner: string;
  dueDate: string;
  closedDate: string | null;
  evidence: string[];
  controlsAffected: string[];
  createdAt: string;
  updatedAt: string;
}

// Audit Risk Interface
export interface AuditRisk {
  id: string;
  riskId: string;
  name: string;
  description: string;
  category: string;
  inherentRisk: AuditRiskLevel;
  residualRisk: AuditRiskLevel;
  likelihood: number;
  impact: number;
  riskScore: number;
  department: string;
  owner: string;
  relatedAudits: string[];
  mitigatingControls: string[];
  lastAssessed: string;
  nextReview: string;
  status: "Active" | "Under Review" | "Mitigated" | "Accepted";
  createdAt: string;
}

// Audit Schedule Interface
export interface AuditSchedule {
  id: string;
  auditId: string;
  name: string;
  type: AuditType;
  department: string;
  frequency: "Annual" | "Semi-Annual" | "Quarterly" | "Monthly" | "Ad-hoc";
  lastAuditDate: string | null;
  nextAuditDate: string;
  riskRating: AuditRiskLevel;
  priority: "High" | "Medium" | "Low";
  assignedTeam: string;
  status: "Scheduled" | "Pending Approval" | "Approved" | "Deferred";
}

// System Audit Log Interface
export interface SystemAuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userEmail: string;
  action: string;
  category: "Authentication" | "Data" | "Configuration" | "User Management" | "Compliance" | "Risk" | "Audit" | "System";
  resource: string;
  resourceId: string | null;
  details: string;
  ipAddress: string;
  userAgent: string;
  status: "Success" | "Failed" | "Warning";
  metadata: Record<string, unknown> | null;
}

// Audit Engagements Data
export const auditEngagements: AuditEngagement[] = [
  {
    id: "ae-1",
    auditId: "AUD-2024-001",
    name: "IT General Controls Audit",
    type: "IT",
    status: "In Progress",
    department: "Information Technology",
    scope: "Review of IT general controls including access management, change management, and IT operations",
    objectives: [
      "Evaluate access control effectiveness",
      "Review change management procedures",
      "Assess IT operations and monitoring",
      "Test backup and recovery controls"
    ],
    leadAuditor: "Sandra Martinez",
    auditTeam: ["Sandra Martinez", "James Wilson", "Emily Chen"],
    plannedStartDate: "2024-12-01",
    plannedEndDate: "2025-01-15",
    actualStartDate: "2024-12-02",
    actualEndDate: null,
    budget: 45000,
    actualCost: 28000,
    riskRating: "High",
    findingsCount: { critical: 0, high: 2, medium: 4, low: 3, observations: 2 },
    progress: 65,
    createdAt: "2024-11-01",
    updatedAt: "2024-12-22"
  },
  {
    id: "ae-2",
    auditId: "AUD-2024-002",
    name: "SOX 404 Compliance Audit",
    type: "SOX",
    status: "Fieldwork",
    department: "Finance",
    scope: "Annual SOX 404 compliance audit for internal controls over financial reporting",
    objectives: [
      "Test design and operating effectiveness of key controls",
      "Evaluate management review controls",
      "Assess IT dependent controls",
      "Review segregation of duties"
    ],
    leadAuditor: "Sandra Martinez",
    auditTeam: ["Sandra Martinez", "Robert Taylor", "Lisa Anderson"],
    plannedStartDate: "2024-11-15",
    plannedEndDate: "2025-02-28",
    actualStartDate: "2024-11-18",
    actualEndDate: null,
    budget: 85000,
    actualCost: 45000,
    riskRating: "Critical",
    findingsCount: { critical: 1, high: 3, medium: 5, low: 2, observations: 4 },
    progress: 50,
    createdAt: "2024-10-15",
    updatedAt: "2024-12-21"
  },
  {
    id: "ae-3",
    auditId: "AUD-2024-003",
    name: "Vendor Management Audit",
    type: "Operational",
    status: "Draft Report",
    department: "Procurement",
    scope: "Review of third-party vendor management processes and controls",
    objectives: [
      "Evaluate vendor selection process",
      "Review vendor risk assessments",
      "Assess contract management",
      "Test vendor performance monitoring"
    ],
    leadAuditor: "James Wilson",
    auditTeam: ["James Wilson", "Emily Chen"],
    plannedStartDate: "2024-10-01",
    plannedEndDate: "2024-12-15",
    actualStartDate: "2024-10-03",
    actualEndDate: null,
    budget: 32000,
    actualCost: 29500,
    riskRating: "Medium",
    findingsCount: { critical: 0, high: 1, medium: 3, low: 4, observations: 2 },
    progress: 90,
    createdAt: "2024-09-15",
    updatedAt: "2024-12-18"
  },
  {
    id: "ae-4",
    auditId: "AUD-2024-004",
    name: "Data Privacy Compliance Audit",
    type: "Compliance",
    status: "Completed",
    department: "Legal",
    scope: "Assessment of GDPR and CCPA compliance across data processing activities",
    objectives: [
      "Review data inventory and classification",
      "Evaluate consent management",
      "Assess data subject rights processes",
      "Test data retention and deletion"
    ],
    leadAuditor: "Emily Chen",
    auditTeam: ["Emily Chen", "Michael Brown"],
    plannedStartDate: "2024-08-01",
    plannedEndDate: "2024-10-31",
    actualStartDate: "2024-08-05",
    actualEndDate: "2024-11-02",
    budget: 38000,
    actualCost: 36500,
    riskRating: "High",
    findingsCount: { critical: 0, high: 2, medium: 4, low: 3, observations: 1 },
    progress: 100,
    createdAt: "2024-07-15",
    updatedAt: "2024-11-02"
  },
  {
    id: "ae-5",
    auditId: "AUD-2024-005",
    name: "HR Compliance Audit",
    type: "Operational",
    status: "Completed",
    department: "Human Resources",
    scope: "Review of HR policies, procedures, and regulatory compliance",
    objectives: [
      "Evaluate hiring and onboarding processes",
      "Review compensation and benefits compliance",
      "Assess training and development programs",
      "Test employee data protection"
    ],
    leadAuditor: "Robert Taylor",
    auditTeam: ["Robert Taylor", "Lisa Anderson"],
    plannedStartDate: "2024-06-01",
    plannedEndDate: "2024-08-31",
    actualStartDate: "2024-06-03",
    actualEndDate: "2024-09-05",
    budget: 28000,
    actualCost: 27000,
    riskRating: "Medium",
    findingsCount: { critical: 0, high: 0, medium: 2, low: 5, observations: 3 },
    progress: 100,
    createdAt: "2024-05-15",
    updatedAt: "2024-09-05"
  },
  {
    id: "ae-6",
    auditId: "AUD-2024-006",
    name: "Cybersecurity Assessment",
    type: "IT",
    status: "Planned",
    department: "Information Security",
    scope: "Comprehensive cybersecurity posture assessment including vulnerability testing",
    objectives: [
      "Conduct vulnerability assessment",
      "Review security incident response",
      "Evaluate security awareness program",
      "Test network security controls"
    ],
    leadAuditor: "Sandra Martinez",
    auditTeam: ["Sandra Martinez", "James Wilson", "External Consultant"],
    plannedStartDate: "2025-01-15",
    plannedEndDate: "2025-03-15",
    actualStartDate: null,
    actualEndDate: null,
    budget: 55000,
    actualCost: null,
    riskRating: "Critical",
    findingsCount: { critical: 0, high: 0, medium: 0, low: 0, observations: 0 },
    progress: 0,
    createdAt: "2024-12-01",
    updatedAt: "2024-12-20"
  },
  {
    id: "ae-7",
    auditId: "AUD-2024-007",
    name: "Business Continuity Audit",
    type: "Operational",
    status: "Planned",
    department: "Operations",
    scope: "Review of business continuity and disaster recovery planning",
    objectives: [
      "Evaluate BCP documentation",
      "Review DR testing results",
      "Assess crisis communication plans",
      "Test backup and recovery procedures"
    ],
    leadAuditor: "James Wilson",
    auditTeam: ["James Wilson", "Emily Chen"],
    plannedStartDate: "2025-02-01",
    plannedEndDate: "2025-03-31",
    actualStartDate: null,
    actualEndDate: null,
    budget: 35000,
    actualCost: null,
    riskRating: "High",
    findingsCount: { critical: 0, high: 0, medium: 0, low: 0, observations: 0 },
    progress: 0,
    createdAt: "2024-12-10",
    updatedAt: "2024-12-15"
  },
  {
    id: "ae-8",
    auditId: "AUD-2024-008",
    name: "Financial Controls Review",
    type: "Financial",
    status: "Completed",
    department: "Finance",
    scope: "Review of key financial controls and segregation of duties",
    objectives: [
      "Test journal entry controls",
      "Review reconciliation processes",
      "Evaluate approval workflows",
      "Assess financial reporting controls"
    ],
    leadAuditor: "Robert Taylor",
    auditTeam: ["Robert Taylor", "Lisa Anderson", "Michael Brown"],
    plannedStartDate: "2024-04-01",
    plannedEndDate: "2024-06-30",
    actualStartDate: "2024-04-02",
    actualEndDate: "2024-07-05",
    budget: 42000,
    actualCost: 41000,
    riskRating: "High",
    findingsCount: { critical: 0, high: 1, medium: 3, low: 4, observations: 2 },
    progress: 100,
    createdAt: "2024-03-15",
    updatedAt: "2024-07-05"
  }
];

// Audit Findings Data
export const auditFindings: AuditFinding[] = [
  {
    id: "af-1",
    findingId: "FND-2024-001",
    auditId: "AUD-2024-001",
    auditName: "IT General Controls Audit",
    title: "Inadequate Password Complexity Requirements",
    description: "Password policy does not meet industry best practices. Current requirements allow 8-character passwords without complexity requirements.",
    severity: "High",
    status: "In Progress",
    category: "Access Control",
    rootCause: "Legacy system constraints and lack of policy enforcement",
    impact: "Increased risk of unauthorized access through password compromise",
    recommendation: "Implement minimum 12-character passwords with complexity requirements including uppercase, lowercase, numbers, and special characters",
    managementResponse: "Agreed. IT will implement enhanced password policy by Q1 2025",
    responsibleOwner: "IT Security Manager",
    dueDate: "2025-01-31",
    closedDate: null,
    evidence: ["Password policy document", "System configuration screenshots"],
    controlsAffected: ["AC-001", "AC-002"],
    createdAt: "2024-12-10",
    updatedAt: "2024-12-20"
  },
  {
    id: "af-2",
    findingId: "FND-2024-002",
    auditId: "AUD-2024-001",
    auditName: "IT General Controls Audit",
    title: "Missing Multi-Factor Authentication for VPN Access",
    description: "VPN access for remote employees does not require multi-factor authentication, relying solely on username and password.",
    severity: "High",
    status: "Remediation Pending",
    category: "Access Control",
    rootCause: "MFA implementation was delayed due to budget constraints",
    impact: "Elevated risk of unauthorized remote access if credentials are compromised",
    recommendation: "Implement MFA for all VPN connections using hardware tokens or authenticator apps",
    managementResponse: "MFA solution procurement in progress. Target implementation Q1 2025",
    responsibleOwner: "Network Security Lead",
    dueDate: "2025-02-15",
    closedDate: null,
    evidence: ["VPN configuration review", "Access logs"],
    controlsAffected: ["AC-005", "AC-017"],
    createdAt: "2024-12-08",
    updatedAt: "2024-12-18"
  },
  {
    id: "af-3",
    findingId: "FND-2024-003",
    auditId: "AUD-2024-002",
    auditName: "SOX 404 Compliance Audit",
    title: "Insufficient Segregation of Duties in Financial System",
    description: "Three users in the Accounts Payable department have the ability to create, approve, and post vendor payments without secondary approval.",
    severity: "Critical",
    status: "In Progress",
    category: "Segregation of Duties",
    rootCause: "Role configuration not updated after organizational restructuring",
    impact: "Material misstatement risk and potential for fraudulent payments",
    recommendation: "Implement compensating controls and reconfigure user roles to enforce proper segregation",
    managementResponse: "Immediate action taken. Role reconfiguration in progress with compensating controls active",
    responsibleOwner: "Finance Director",
    dueDate: "2025-01-15",
    closedDate: null,
    evidence: ["User role matrix", "System access reports", "Transaction samples"],
    controlsAffected: ["FC-003", "FC-007", "FC-012"],
    createdAt: "2024-12-01",
    updatedAt: "2024-12-22"
  },
  {
    id: "af-4",
    findingId: "FND-2024-004",
    auditId: "AUD-2024-003",
    auditName: "Vendor Management Audit",
    title: "Incomplete Vendor Risk Assessments",
    description: "25% of critical vendors have not completed the annual risk assessment questionnaire within the required timeframe.",
    severity: "High",
    status: "Open",
    category: "Third Party Risk",
    rootCause: "Lack of automated tracking and follow-up process",
    impact: "Unknown risk exposure from third-party vendors",
    recommendation: "Implement automated vendor assessment tracking with escalation workflows",
    managementResponse: "Procurement team will implement new vendor management tool",
    responsibleOwner: "Procurement Manager",
    dueDate: "2025-02-28",
    closedDate: null,
    evidence: ["Vendor list", "Assessment completion report"],
    controlsAffected: ["VND-002", "VND-005"],
    createdAt: "2024-11-20",
    updatedAt: "2024-12-15"
  },
  {
    id: "af-5",
    findingId: "FND-2024-005",
    auditId: "AUD-2024-004",
    auditName: "Data Privacy Compliance Audit",
    title: "Data Subject Access Request Processing Delays",
    description: "DSAR requests are not consistently processed within the 30-day regulatory requirement. Average processing time is 42 days.",
    severity: "High",
    status: "Closed",
    category: "Privacy Compliance",
    rootCause: "Manual processing and lack of centralized request tracking",
    impact: "Non-compliance with GDPR Article 12 requirements",
    recommendation: "Implement automated DSAR management system with SLA tracking",
    managementResponse: "DSAR automation tool implemented. Processing now averages 18 days",
    responsibleOwner: "Data Protection Officer",
    dueDate: "2024-10-15",
    closedDate: "2024-10-28",
    evidence: ["DSAR log", "Processing time report"],
    controlsAffected: ["PRIV-008", "PRIV-012"],
    createdAt: "2024-09-01",
    updatedAt: "2024-10-28"
  },
  {
    id: "af-6",
    findingId: "FND-2024-006",
    auditId: "AUD-2024-004",
    auditName: "Data Privacy Compliance Audit",
    title: "Incomplete Data Processing Records",
    description: "Data processing activities register is missing entries for 3 marketing automation tools processing personal data.",
    severity: "Medium",
    status: "Closed",
    category: "Privacy Compliance",
    rootCause: "New tools deployed without privacy impact assessment",
    impact: "Incomplete Article 30 records and potential supervision gaps",
    recommendation: "Update ROPA and implement mandatory PIA process for new tools",
    managementResponse: "ROPA updated and PIA process integrated into procurement workflow",
    responsibleOwner: "Data Protection Officer",
    dueDate: "2024-10-31",
    closedDate: "2024-10-22",
    evidence: ["ROPA extract", "Tool inventory"],
    controlsAffected: ["PRIV-003", "PRIV-004"],
    createdAt: "2024-09-15",
    updatedAt: "2024-10-22"
  },
  {
    id: "af-7",
    findingId: "FND-2024-007",
    auditId: "AUD-2024-001",
    auditName: "IT General Controls Audit",
    title: "Outdated Change Management Documentation",
    description: "Change management procedures have not been updated since 2022 and do not reflect current DevOps practices.",
    severity: "Medium",
    status: "Open",
    category: "Change Management",
    rootCause: "Transition to DevOps without updating governance documentation",
    impact: "Gap between documented and actual change processes",
    recommendation: "Update change management policy and procedures to align with current practices",
    managementResponse: "Documentation update project initiated",
    responsibleOwner: "IT Operations Manager",
    dueDate: "2025-01-31",
    closedDate: null,
    evidence: ["Current policy document", "DevOps process flow"],
    controlsAffected: ["CHG-001", "CHG-003"],
    createdAt: "2024-12-12",
    updatedAt: "2024-12-18"
  },
  {
    id: "af-8",
    findingId: "FND-2024-008",
    auditId: "AUD-2024-002",
    auditName: "SOX 404 Compliance Audit",
    title: "Journal Entry Review Control Gap",
    description: "Manual journal entries above $10,000 are not consistently reviewed by a second approver before posting.",
    severity: "High",
    status: "In Progress",
    category: "Financial Controls",
    rootCause: "System workflow configuration allows posting without second approval",
    impact: "Risk of unauthorized or erroneous journal entries affecting financial statements",
    recommendation: "Configure mandatory second approval workflow for entries above threshold",
    managementResponse: "System change request submitted. Interim manual review process implemented",
    responsibleOwner: "Controller",
    dueDate: "2025-01-31",
    closedDate: null,
    evidence: ["JE sample testing", "Workflow configuration"],
    controlsAffected: ["FC-001", "FC-002"],
    createdAt: "2024-12-05",
    updatedAt: "2024-12-20"
  },
  {
    id: "af-9",
    findingId: "FND-2024-009",
    auditId: "AUD-2024-005",
    auditName: "HR Compliance Audit",
    title: "Background Check Documentation Gaps",
    description: "15% of new hires in the past 6 months are missing completed background check documentation in their personnel files.",
    severity: "Medium",
    status: "Closed",
    category: "HR Compliance",
    rootCause: "Paper-based process with inconsistent filing",
    impact: "Compliance gap and potential liability",
    recommendation: "Implement digital HR document management with completion tracking",
    managementResponse: "All missing documentation obtained. New digital process implemented",
    responsibleOwner: "HR Director",
    dueDate: "2024-09-30",
    closedDate: "2024-09-25",
    evidence: ["Hire list", "Documentation checklist"],
    controlsAffected: ["HR-005", "HR-008"],
    createdAt: "2024-08-10",
    updatedAt: "2024-09-25"
  },
  {
    id: "af-10",
    findingId: "FND-2024-010",
    auditId: "AUD-2024-008",
    auditName: "Financial Controls Review",
    title: "Accounts Receivable Reconciliation Delays",
    description: "AR aging reconciliations are performed monthly instead of weekly as required by policy, leading to delayed dispute resolution.",
    severity: "Medium",
    status: "Closed",
    category: "Financial Controls",
    rootCause: "Resource constraints and manual reconciliation process",
    impact: "Delayed identification of collection issues affecting cash flow",
    recommendation: "Automate AR reconciliation and increase frequency to weekly",
    managementResponse: "Automation implemented. Weekly reconciliation now standard practice",
    responsibleOwner: "AR Manager",
    dueDate: "2024-07-31",
    closedDate: "2024-07-28",
    evidence: ["Reconciliation schedule", "Aging reports"],
    controlsAffected: ["FC-015", "FC-018"],
    createdAt: "2024-06-15",
    updatedAt: "2024-07-28"
  }
];

// Audit Risks Data
export const auditRisks: AuditRisk[] = [
  {
    id: "ar-1",
    riskId: "AR-001",
    name: "Cybersecurity Threat Landscape",
    description: "Evolving cyber threats including ransomware, phishing, and advanced persistent threats targeting enterprise systems",
    category: "Technology",
    inherentRisk: "Critical",
    residualRisk: "High",
    likelihood: 4,
    impact: 5,
    riskScore: 20,
    department: "Information Technology",
    owner: "CISO",
    relatedAudits: ["AUD-2024-001", "AUD-2024-006"],
    mitigatingControls: ["Endpoint Protection", "SIEM Monitoring", "Security Awareness Training", "Incident Response Plan"],
    lastAssessed: "2024-12-15",
    nextReview: "2025-03-15",
    status: "Active",
    createdAt: "2024-01-15"
  },
  {
    id: "ar-2",
    riskId: "AR-002",
    name: "Regulatory Compliance Changes",
    description: "Risk of non-compliance due to rapidly changing regulatory requirements across multiple jurisdictions",
    category: "Compliance",
    inherentRisk: "High",
    residualRisk: "Medium",
    likelihood: 3,
    impact: 4,
    riskScore: 12,
    department: "Legal",
    owner: "Chief Compliance Officer",
    relatedAudits: ["AUD-2024-002", "AUD-2024-004"],
    mitigatingControls: ["Regulatory Monitoring", "Compliance Committee", "External Legal Counsel", "Compliance Management System"],
    lastAssessed: "2024-11-30",
    nextReview: "2025-02-28",
    status: "Active",
    createdAt: "2024-02-01"
  },
  {
    id: "ar-3",
    riskId: "AR-003",
    name: "Third-Party Vendor Risk",
    description: "Risk exposure from critical third-party vendors including data breaches, service disruptions, and compliance failures",
    category: "Operational",
    inherentRisk: "High",
    residualRisk: "Medium",
    likelihood: 3,
    impact: 4,
    riskScore: 12,
    department: "Procurement",
    owner: "Procurement Director",
    relatedAudits: ["AUD-2024-003"],
    mitigatingControls: ["Vendor Risk Assessments", "Contract Reviews", "SLA Monitoring", "Vendor Audits"],
    lastAssessed: "2024-12-01",
    nextReview: "2025-03-01",
    status: "Active",
    createdAt: "2024-03-15"
  },
  {
    id: "ar-4",
    riskId: "AR-004",
    name: "Financial Reporting Integrity",
    description: "Risk of material misstatement in financial reporting due to control weaknesses or fraud",
    category: "Financial",
    inherentRisk: "Critical",
    residualRisk: "Low",
    likelihood: 2,
    impact: 5,
    riskScore: 10,
    department: "Finance",
    owner: "CFO",
    relatedAudits: ["AUD-2024-002", "AUD-2024-008"],
    mitigatingControls: ["SOX Controls", "Management Review Controls", "External Audit", "Whistleblower Hotline"],
    lastAssessed: "2024-12-10",
    nextReview: "2025-01-15",
    status: "Active",
    createdAt: "2024-01-01"
  },
  {
    id: "ar-5",
    riskId: "AR-005",
    name: "Data Privacy Breach",
    description: "Risk of unauthorized access to or disclosure of personal data resulting in regulatory fines and reputational damage",
    category: "Privacy",
    inherentRisk: "High",
    residualRisk: "Medium",
    likelihood: 3,
    impact: 4,
    riskScore: 12,
    department: "Legal",
    owner: "Data Protection Officer",
    relatedAudits: ["AUD-2024-004"],
    mitigatingControls: ["Data Encryption", "Access Controls", "DLP Tools", "Privacy Training"],
    lastAssessed: "2024-11-15",
    nextReview: "2025-02-15",
    status: "Active",
    createdAt: "2024-02-15"
  },
  {
    id: "ar-6",
    riskId: "AR-006",
    name: "Business Continuity Disruption",
    description: "Risk of significant business disruption due to natural disasters, pandemics, or infrastructure failures",
    category: "Operational",
    inherentRisk: "High",
    residualRisk: "Medium",
    likelihood: 2,
    impact: 5,
    riskScore: 10,
    department: "Operations",
    owner: "COO",
    relatedAudits: ["AUD-2024-007"],
    mitigatingControls: ["BCP/DR Plans", "Backup Systems", "Crisis Communication Plan", "Insurance Coverage"],
    lastAssessed: "2024-10-01",
    nextReview: "2025-01-01",
    status: "Active",
    createdAt: "2024-03-01"
  },
  {
    id: "ar-7",
    riskId: "AR-007",
    name: "Talent Retention and Succession",
    description: "Risk of losing key personnel without adequate succession planning or knowledge transfer",
    category: "HR",
    inherentRisk: "Medium",
    residualRisk: "Medium",
    likelihood: 3,
    impact: 3,
    riskScore: 9,
    department: "Human Resources",
    owner: "CHRO",
    relatedAudits: ["AUD-2024-005"],
    mitigatingControls: ["Succession Planning", "Competitive Compensation", "Employee Development", "Knowledge Management"],
    lastAssessed: "2024-09-15",
    nextReview: "2024-12-31",
    status: "Under Review",
    createdAt: "2024-04-01"
  },
  {
    id: "ar-8",
    riskId: "AR-008",
    name: "Access Management Weaknesses",
    description: "Risk of unauthorized access due to inadequate identity and access management controls",
    category: "Technology",
    inherentRisk: "High",
    residualRisk: "Medium",
    likelihood: 3,
    impact: 4,
    riskScore: 12,
    department: "Information Technology",
    owner: "IT Security Manager",
    relatedAudits: ["AUD-2024-001"],
    mitigatingControls: ["IAM System", "Access Reviews", "Privileged Access Management", "MFA"],
    lastAssessed: "2024-12-15",
    nextReview: "2025-03-15",
    status: "Active",
    createdAt: "2024-05-01"
  }
];

// Audit Schedule Data
export const auditSchedule: AuditSchedule[] = [
  { id: "as-1", auditId: "AUD-2025-001", name: "Cybersecurity Assessment", type: "IT", department: "Information Security", frequency: "Annual", lastAuditDate: "2024-02-15", nextAuditDate: "2025-01-15", riskRating: "Critical", priority: "High", assignedTeam: "Internal Audit", status: "Approved" },
  { id: "as-2", auditId: "AUD-2025-002", name: "Business Continuity Audit", type: "Operational", department: "Operations", frequency: "Annual", lastAuditDate: "2024-03-01", nextAuditDate: "2025-02-01", riskRating: "High", priority: "High", assignedTeam: "Internal Audit", status: "Approved" },
  { id: "as-3", auditId: "AUD-2025-003", name: "SOX 404 Compliance", type: "SOX", department: "Finance", frequency: "Annual", lastAuditDate: "2024-02-28", nextAuditDate: "2025-02-28", riskRating: "Critical", priority: "High", assignedTeam: "External Auditors", status: "Scheduled" },
  { id: "as-4", auditId: "AUD-2025-004", name: "Vendor Risk Assessment", type: "Operational", department: "Procurement", frequency: "Semi-Annual", lastAuditDate: "2024-10-15", nextAuditDate: "2025-04-15", riskRating: "High", priority: "Medium", assignedTeam: "Internal Audit", status: "Scheduled" },
  { id: "as-5", auditId: "AUD-2025-005", name: "IT Change Management", type: "IT", department: "Information Technology", frequency: "Quarterly", lastAuditDate: "2024-10-01", nextAuditDate: "2025-01-01", riskRating: "Medium", priority: "Medium", assignedTeam: "Internal Audit", status: "Approved" },
  { id: "as-6", auditId: "AUD-2025-006", name: "Physical Security Review", type: "Operational", department: "Facilities", frequency: "Annual", lastAuditDate: "2024-04-15", nextAuditDate: "2025-04-15", riskRating: "Medium", priority: "Low", assignedTeam: "Internal Audit", status: "Pending Approval" },
  { id: "as-7", auditId: "AUD-2025-007", name: "Privacy Compliance", type: "Compliance", department: "Legal", frequency: "Semi-Annual", lastAuditDate: "2024-11-01", nextAuditDate: "2025-05-01", riskRating: "High", priority: "High", assignedTeam: "Internal Audit", status: "Scheduled" },
  { id: "as-8", auditId: "AUD-2025-008", name: "Payroll Controls", type: "Financial", department: "Human Resources", frequency: "Annual", lastAuditDate: "2024-05-15", nextAuditDate: "2025-05-15", riskRating: "Medium", priority: "Medium", assignedTeam: "Internal Audit", status: "Pending Approval" },
  { id: "as-9", auditId: "AUD-2025-009", name: "Contract Management", type: "Operational", department: "Legal", frequency: "Annual", lastAuditDate: "2024-06-01", nextAuditDate: "2025-06-01", riskRating: "Medium", priority: "Low", assignedTeam: "Internal Audit", status: "Scheduled" },
  { id: "as-10", auditId: "AUD-2025-010", name: "Incident Response Testing", type: "IT", department: "Information Security", frequency: "Semi-Annual", lastAuditDate: "2024-09-01", nextAuditDate: "2025-03-01", riskRating: "High", priority: "High", assignedTeam: "Internal Audit", status: "Approved" }
];

// System Audit Logs Data
export const systemAuditLogs: SystemAuditLog[] = [
  { id: "sal-1", timestamp: "2024-12-22T14:32:15Z", userId: "usr-1", userName: "John Smith", userEmail: "john.smith@company.com", action: "Login", category: "Authentication", resource: "System", resourceId: null, details: "Successful login from corporate network", ipAddress: "192.168.1.105", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0", status: "Success", metadata: { method: "SSO", location: "Headquarters" } },
  { id: "sal-2", timestamp: "2024-12-22T14:28:45Z", userId: "usr-5", userName: "Emily Brown", userEmail: "emily.brown@company.com", action: "Updated Risk Assessment", category: "Risk", resource: "Risk Assessment", resourceId: "RA-2024-045", details: "Updated risk rating from Medium to High", ipAddress: "192.168.1.112", userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/17.2", status: "Success", metadata: { previousValue: "Medium", newValue: "High" } },
  { id: "sal-3", timestamp: "2024-12-22T14:25:00Z", userId: "usr-3", userName: "Michael Johnson", userEmail: "michael.johnson@company.com", action: "Exported Report", category: "Data", resource: "Compliance Report", resourceId: "RPT-2024-089", details: "Exported SOC 2 compliance report to PDF", ipAddress: "192.168.1.108", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Edge/120.0.0.0", status: "Success", metadata: { format: "PDF", size: "2.4MB" } },
  { id: "sal-4", timestamp: "2024-12-22T14:20:30Z", userId: "usr-8", userName: "Sandra Martinez", userEmail: "sandra.martinez@company.com", action: "Created Audit Finding", category: "Audit", resource: "Audit Finding", resourceId: "FND-2024-011", details: "Created new finding for IT General Controls audit", ipAddress: "192.168.1.115", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0", status: "Success", metadata: { auditId: "AUD-2024-001", severity: "Medium" } },
  { id: "sal-5", timestamp: "2024-12-22T14:15:22Z", userId: "usr-2", userName: "Sarah Davis", userEmail: "sarah.davis@company.com", action: "Failed Login", category: "Authentication", resource: "System", resourceId: null, details: "Failed login attempt - incorrect password", ipAddress: "203.45.67.89", userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) Safari/604.1", status: "Failed", metadata: { attempts: 2, reason: "Invalid credentials" } },
  { id: "sal-6", timestamp: "2024-12-22T14:10:15Z", userId: "usr-4", userName: "David Wilson", userEmail: "david.wilson@company.com", action: "Modified User Permissions", category: "User Management", resource: "User Account", resourceId: "usr-12", details: "Added 'Compliance Viewer' role to user account", ipAddress: "192.168.1.102", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0", status: "Success", metadata: { roleAdded: "Compliance Viewer", targetUser: "james.wilson@company.com" } },
  { id: "sal-7", timestamp: "2024-12-22T14:05:45Z", userId: "usr-6", userName: "Lisa Anderson", userEmail: "lisa.anderson@company.com", action: "Uploaded Evidence", category: "Compliance", resource: "Evidence", resourceId: "EVD-2024-156", details: "Uploaded access review evidence for SOX control", ipAddress: "192.168.1.118", userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/120.0.0.0", status: "Success", metadata: { fileName: "Q4_Access_Review.pdf", size: "1.8MB", controlId: "SOX-AC-005" } },
  { id: "sal-8", timestamp: "2024-12-22T14:00:00Z", userId: "system", userName: "System", userEmail: "system@company.com", action: "Scheduled Backup Completed", category: "System", resource: "Database", resourceId: null, details: "Daily database backup completed successfully", ipAddress: "10.0.0.1", userAgent: "VerifAI Scheduler/1.0", status: "Success", metadata: { backupSize: "45.2GB", duration: "12 minutes" } },
  { id: "sal-9", timestamp: "2024-12-22T13:55:30Z", userId: "usr-7", userName: "Robert Taylor", userEmail: "robert.taylor@company.com", action: "Approved Exception Request", category: "Compliance", resource: "Exception", resourceId: "EXC-2024-023", details: "Approved temporary exception for password policy", ipAddress: "192.168.1.120", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/121.0", status: "Success", metadata: { expiryDate: "2025-01-15", reason: "Legacy system migration" } },
  { id: "sal-10", timestamp: "2024-12-22T13:50:12Z", userId: "usr-1", userName: "John Smith", userEmail: "john.smith@company.com", action: "Updated Organization Settings", category: "Configuration", resource: "Organization Settings", resourceId: null, details: "Modified password policy minimum length from 8 to 12 characters", ipAddress: "192.168.1.105", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0", status: "Success", metadata: { setting: "password_min_length", previousValue: 8, newValue: 12 } },
  { id: "sal-11", timestamp: "2024-12-22T13:45:00Z", userId: "usr-9", userName: "James Wilson", userEmail: "james.wilson@company.com", action: "Closed Audit Finding", category: "Audit", resource: "Audit Finding", resourceId: "FND-2024-005", details: "Closed finding after verification of remediation", ipAddress: "192.168.1.122", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0", status: "Success", metadata: { closureReason: "Remediation verified", verificationMethod: "Evidence review" } },
  { id: "sal-12", timestamp: "2024-12-22T13:40:22Z", userId: "usr-10", userName: "Emily Chen", userEmail: "emily.chen@company.com", action: "Generated Risk Report", category: "Risk", resource: "Report", resourceId: "RPT-2024-091", details: "Generated quarterly risk summary report", ipAddress: "192.168.1.125", userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/17.2", status: "Success", metadata: { reportType: "Quarterly Summary", period: "Q4 2024" } },
  { id: "sal-13", timestamp: "2024-12-22T13:35:15Z", userId: "usr-2", userName: "Sarah Davis", userEmail: "sarah.davis@company.com", action: "Login", category: "Authentication", resource: "System", resourceId: null, details: "Successful login after password reset", ipAddress: "192.168.1.130", userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) Safari/604.1", status: "Success", metadata: { method: "Password", mfaVerified: true } },
  { id: "sal-14", timestamp: "2024-12-22T13:30:00Z", userId: "system", userName: "System", userEmail: "system@company.com", action: "Certificate Expiry Warning", category: "System", resource: "SSL Certificate", resourceId: "cert-api-001", details: "SSL certificate expiring in 30 days", ipAddress: "10.0.0.1", userAgent: "VerifAI Monitor/1.0", status: "Warning", metadata: { certificateName: "api.verifai.com", expiryDate: "2025-01-22" } },
  { id: "sal-15", timestamp: "2024-12-22T13:25:45Z", userId: "usr-11", userName: "Michael Brown", userEmail: "michael.brown@company.com", action: "Created New Asset", category: "Data", resource: "Asset", resourceId: "AST-2024-089", details: "Added new cloud storage asset to inventory", ipAddress: "192.168.1.135", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0", status: "Success", metadata: { assetType: "Cloud Storage", classification: "Confidential" } },
  { id: "sal-16", timestamp: "2024-12-22T13:20:30Z", userId: "usr-4", userName: "David Wilson", userEmail: "david.wilson@company.com", action: "Deactivated User Account", category: "User Management", resource: "User Account", resourceId: "usr-45", details: "Deactivated user account due to termination", ipAddress: "192.168.1.102", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0", status: "Success", metadata: { reason: "Employee termination", terminationDate: "2024-12-22" } },
  { id: "sal-17", timestamp: "2024-12-22T13:15:00Z", userId: "usr-5", userName: "Emily Brown", userEmail: "emily.brown@company.com", action: "Bulk Import Controls", category: "Compliance", resource: "Controls", resourceId: null, details: "Imported 45 new controls from NIST framework", ipAddress: "192.168.1.112", userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/17.2", status: "Success", metadata: { framework: "NIST CSF 2.0", controlsAdded: 45 } },
  { id: "sal-18", timestamp: "2024-12-22T13:10:22Z", userId: "usr-3", userName: "Michael Johnson", userEmail: "michael.johnson@company.com", action: "Accessed Restricted Data", category: "Data", resource: "Customer Data", resourceId: "CUS-PII-001", details: "Accessed customer PII for support ticket resolution", ipAddress: "192.168.1.108", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Edge/120.0.0.0", status: "Success", metadata: { purpose: "Support ticket #45678", accessLevel: "Read-only" } },
  { id: "sal-19", timestamp: "2024-12-22T13:05:15Z", userId: "usr-8", userName: "Sandra Martinez", userEmail: "sandra.martinez@company.com", action: "Scheduled Audit", category: "Audit", resource: "Audit Schedule", resourceId: "AUD-2025-001", details: "Scheduled Cybersecurity Assessment for Q1 2025", ipAddress: "192.168.1.115", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0", status: "Success", metadata: { auditType: "IT", startDate: "2025-01-15" } },
  { id: "sal-20", timestamp: "2024-12-22T13:00:00Z", userId: "system", userName: "System", userEmail: "system@company.com", action: "Compliance Score Updated", category: "Compliance", resource: "Compliance Score", resourceId: null, details: "Daily compliance score calculation completed", ipAddress: "10.0.0.1", userAgent: "VerifAI Scheduler/1.0", status: "Success", metadata: { overallScore: 87.5, previousScore: 86.2 } }
];

// Audit Settings Categories
export const auditSettingsCategories = [
  {
    id: "cat-1",
    name: "General Settings",
    description: "Core audit management configuration",
    settings: [
      { key: "audit_id_prefix", name: "Audit ID Prefix", description: "Prefix for auto-generated audit IDs", value: "AUD", type: "text" },
      { key: "finding_id_prefix", name: "Finding ID Prefix", description: "Prefix for auto-generated finding IDs", value: "FND", type: "text" },
      { key: "default_audit_duration", name: "Default Audit Duration (days)", description: "Default duration for new audit engagements", value: 45, type: "number" },
      { key: "require_audit_approval", name: "Require Audit Plan Approval", description: "Require management approval before starting audits", value: true, type: "boolean" }
    ]
  },
  {
    id: "cat-2",
    name: "Risk Assessment",
    description: "Audit risk assessment parameters",
    settings: [
      { key: "risk_based_planning", name: "Risk-Based Audit Planning", description: "Prioritize audits based on risk ratings", value: true, type: "boolean" },
      { key: "risk_appetite_threshold", name: "Risk Appetite Threshold", description: "Maximum acceptable risk score before mandatory audit", value: 15, type: "number" },
      { key: "auto_schedule_high_risk", name: "Auto-Schedule High Risk Areas", description: "Automatically schedule audits for high-risk areas", value: true, type: "boolean" }
    ]
  },
  {
    id: "cat-3",
    name: "Findings Management",
    description: "Finding tracking and remediation settings",
    settings: [
      { key: "critical_finding_sla", name: "Critical Finding SLA (days)", description: "Days to remediate critical findings", value: 30, type: "number" },
      { key: "high_finding_sla", name: "High Finding SLA (days)", description: "Days to remediate high findings", value: 60, type: "number" },
      { key: "medium_finding_sla", name: "Medium Finding SLA (days)", description: "Days to remediate medium findings", value: 90, type: "number" },
      { key: "low_finding_sla", name: "Low Finding SLA (days)", description: "Days to remediate low findings", value: 180, type: "number" },
      { key: "auto_escalate_overdue", name: "Auto-Escalate Overdue Findings", description: "Automatically escalate findings past due date", value: true, type: "boolean" },
      { key: "require_evidence_closure", name: "Require Evidence for Closure", description: "Require evidence upload to close findings", value: true, type: "boolean" }
    ]
  },
  {
    id: "cat-4",
    name: "Notifications",
    description: "Audit notification preferences",
    settings: [
      { key: "notify_audit_start", name: "Notify on Audit Start", description: "Send notification when audit begins", value: true, type: "boolean" },
      { key: "notify_finding_created", name: "Notify on Finding Created", description: "Send notification when finding is created", value: true, type: "boolean" },
      { key: "notify_sla_approaching", name: "Notify SLA Approaching", description: "Send reminder before finding due date", value: true, type: "boolean" },
      { key: "sla_reminder_days", name: "SLA Reminder Days Before", description: "Days before due date to send reminder", value: 7, type: "number" },
      { key: "weekly_status_digest", name: "Weekly Status Digest", description: "Send weekly audit status summary", value: true, type: "boolean" }
    ]
  },
  {
    id: "cat-5",
    name: "Reporting",
    description: "Audit reporting configuration",
    settings: [
      { key: "default_report_format", name: "Default Report Format", description: "Default format for audit reports", value: "PDF", type: "select", options: ["PDF", "Word", "Excel"] },
      { key: "include_management_response", name: "Include Management Response", description: "Include management responses in reports", value: true, type: "boolean" },
      { key: "auto_generate_executive_summary", name: "Auto-Generate Executive Summary", description: "Automatically generate executive summary", value: true, type: "boolean" },
      { key: "report_distribution_list", name: "Report Distribution List", description: "Default recipients for audit reports", value: "audit@company.com,compliance@company.com", type: "text" }
    ]
  }
];

// Audit Team Members
export const auditTeamMembers = [
  { id: "atm-1", name: "Sandra Martinez", role: "Internal Audit Director", email: "sandra.martinez@company.com", department: "Internal Audit", certifications: ["CIA", "CISA", "CFE"], activeAudits: 2, completedAudits: 15, status: "Active" },
  { id: "atm-2", name: "James Wilson", role: "Senior IT Auditor", email: "james.wilson@company.com", department: "Internal Audit", certifications: ["CISA", "CISSP"], activeAudits: 1, completedAudits: 12, status: "Active" },
  { id: "atm-3", name: "Emily Chen", role: "Compliance Auditor", email: "emily.chen@company.com", department: "Internal Audit", certifications: ["CIA", "CCEP"], activeAudits: 2, completedAudits: 8, status: "Active" },
  { id: "atm-4", name: "Robert Taylor", role: "Financial Auditor", email: "robert.taylor@company.com", department: "Internal Audit", certifications: ["CPA", "CIA"], activeAudits: 0, completedAudits: 10, status: "Active" },
  { id: "atm-5", name: "Lisa Anderson", role: "Operational Auditor", email: "lisa.anderson@company.com", department: "Internal Audit", certifications: ["CIA"], activeAudits: 1, completedAudits: 6, status: "Active" },
  { id: "atm-6", name: "Michael Brown", role: "Staff Auditor", email: "michael.brown@company.com", department: "Internal Audit", certifications: ["CIA (In Progress)"], activeAudits: 1, completedAudits: 3, status: "Active" }
];

// Helper functions for audit data
export function getAuditStats() {
  const planned = auditEngagements.filter(a => a.status === "Planned").length;
  const inProgress = auditEngagements.filter(a => ["In Progress", "Fieldwork"].includes(a.status)).length;
  const completed = auditEngagements.filter(a => a.status === "Completed").length;
  const totalFindings = auditFindings.length;
  const openFindings = auditFindings.filter(f => ["Open", "In Progress", "Remediation Pending"].includes(f.status)).length;
  const overdueFindings = auditFindings.filter(f => f.status !== "Closed" && new Date(f.dueDate) < new Date()).length;
  const criticalFindings = auditFindings.filter(f => f.severity === "Critical" && f.status !== "Closed").length;
  const highFindings = auditFindings.filter(f => f.severity === "High" && f.status !== "Closed").length;

  return { planned, inProgress, completed, totalFindings, openFindings, overdueFindings, criticalFindings, highFindings };
}

export function getFindingsBySeverity() {
  return {
    critical: auditFindings.filter(f => f.severity === "Critical").length,
    high: auditFindings.filter(f => f.severity === "High").length,
    medium: auditFindings.filter(f => f.severity === "Medium").length,
    low: auditFindings.filter(f => f.severity === "Low").length,
    observation: auditFindings.filter(f => f.severity === "Observation").length
  };
}

export function getFindingsByStatus() {
  return {
    open: auditFindings.filter(f => f.status === "Open").length,
    inProgress: auditFindings.filter(f => f.status === "In Progress").length,
    remediationPending: auditFindings.filter(f => f.status === "Remediation Pending").length,
    closed: auditFindings.filter(f => f.status === "Closed").length,
    accepted: auditFindings.filter(f => f.status === "Accepted").length,
    overdue: auditFindings.filter(f => f.status === "Overdue").length
  };
}

export function getAuditRisksByCategory() {
  const categories = [...new Set(auditRisks.map(r => r.category))];
  return categories.map(cat => ({
    category: cat,
    count: auditRisks.filter(r => r.category === cat).length,
    criticalCount: auditRisks.filter(r => r.category === cat && r.inherentRisk === "Critical").length,
    highCount: auditRisks.filter(r => r.category === cat && r.inherentRisk === "High").length
  }));
}

export function getUpcomingAudits(days: number = 30) {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + days);
  return auditSchedule.filter(s => {
    const nextDate = new Date(s.nextAuditDate);
    return nextDate <= futureDate && nextDate >= new Date();
  }).sort((a, b) => new Date(a.nextAuditDate).getTime() - new Date(b.nextAuditDate).getTime());
}

