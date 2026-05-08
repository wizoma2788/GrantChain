export type UserRole = "GRANT_MAKER" | "GRANTEE" | "ADMIN";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  walletAddress?: string;
  createdAt: string;
}

export type GrantStatus =
  | "DRAFT"
  | "OPEN"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export type MilestoneStatus =
  | "PENDING"
  | "SUBMITTED"
  | "APPROVED"
  | "REJECTED"
  | "DISPUTED";

export interface Milestone {
  id: string;
  grantId: string;
  title: string;
  description: string;
  amount: number;
  status: MilestoneStatus;
  dueDate: string;
  submittedAt?: string;
  approvedAt?: string;
  evidence?: string[];
}

export interface Grant {
  id: string;
  title: string;
  description: string;
  totalAmount: number;
  currency: "USDC";
  status: GrantStatus;
  grantMakerId: string;
  granteeId?: string;
  contractAddress?: string;
  milestones: Milestone[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface GrantListResponse {
  data: Grant[];
  nextCursor?: string;
  total: number;
}

export type DisputeStatus = "OPEN" | "UNDER_REVIEW" | "RESOLVED" | "CLOSED";

export interface Dispute {
  id: string;
  milestoneId: string;
  raisedBy: string;
  reason: string;
  status: DisputeStatus;
  resolution?: string;
  createdAt: string;
}