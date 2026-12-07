export type Role = 'analyst' | 'reviewer';
export type BriefStatus = 'draft' | 'in_review' | 'approved';

export interface Source {
  id: string;
  title: string;
  publisher: string;
  url: string;
  publishedAt: string;
  accessedAt: string;
  tier: 'primary' | 'authoritative' | 'secondary';
}

export interface Claim {
  id: string;
  text: string;
  sourceIds: string[];
  confidence: 'high' | 'medium' | 'low';
  verification: 'verified' | 'review' | 'unsupported';
  note?: string;
}

export interface Brief {
  id: string;
  title: string;
  subtitle: string;
  market: string;
  geography: string;
  period: string;
  createdAt: string;
  updatedAt: string;
  status: BriefStatus;
  author: string;
  executiveSummary: string;
  claims: Claim[];
  sources: Source[];
  keyTakeaways: string[];
  opportunities: string[];
  risks: string[];
  methodology: string;
  reviewerNote?: string;
}

export interface AuditEvent {
  id: number;
  briefId: string;
  action: string;
  actor: string;
  createdAt: string;
}

export interface ResearchRequest {
  market: string;
  geography: string;
  objective: string;
  period: string;
}
