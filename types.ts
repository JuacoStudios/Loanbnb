
export enum UserRole {
  LENDER = 'LENDER',
  BORROWER = 'BORROWER',
  ADMIN = 'ADMIN'
}

export enum KYCStatus {
  UNVERIFIED = 'UNVERIFIED',
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED'
}

export enum ReservationStatus {
  RESERVED = 'RESERVED',
  VERIFIED = 'VERIFIED',
  CONTRACTED = 'CONTRACTED',
  FUNDED = 'FUNDED',
  CANCELLED = 'CANCELLED'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  kycStatus: KYCStatus;
  riskScore: number;
  walletBalance: number;
  avatar?: string;
}

export interface LenderListing {
  id: string;
  lenderId: string;
  lenderName: string;
  title: string;
  description: string;
  minAmount: number;
  maxAmount: number;
  apr: number;
  termMonths: number;
  originationFee: boolean;
  minCreditScore: number;
  location: string;
  status: 'active' | 'paused';
  fundedCount: number;
  reputation: number;
}

export interface BorrowerRequest {
  id: string;
  borrowerId: string;
  listingId: string;
  requestedAmount: number;
  status: ReservationStatus;
  expiresAt: number;
  signedAt?: number;
}

export interface LoanContract {
  id: string;
  requestId: string;
  finalApr: number;
  finalAmount: number;
  term: number;
  monthlyPayment: number;
  totalRepay: number;
}

export interface AuditLog {
  id: string;
  actorId: string;
  action: string;
  entityType: string;
  timestamp: number;
}
