
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { User, UserRole, LenderListing, BorrowerRequest, KYCStatus, ReservationStatus } from '../types';

interface AppState {
  currentUser: User | null;
  listings: LenderListing[];
  requests: BorrowerRequest[];
  setCurrentUser: (user: User | null) => void;
  addListing: (listing: LenderListing) => void;
  addRequest: (request: BorrowerRequest) => void;
  updateRequestStatus: (id: string, status: ReservationStatus) => void;
  updateUserKyc: (id: string, status: KYCStatus) => void;
  updateWallet: (amount: number) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

const INITIAL_LISTINGS: LenderListing[] = [
  {
    id: 'l1',
    lenderId: 'u1',
    lenderName: 'Alice Henderson',
    title: 'Short-term Small Business Boost',
    description: 'Perfect for small inventory purchases. Quick funding for verified Canadian small business owners.',
    minAmount: 500,
    maxAmount: 2500,
    apr: 8.5,
    termMonths: 6,
    originationFee: false,
    minCreditScore: 650,
    location: 'Ontario, CA',
    status: 'active',
    fundedCount: 42,
    reputation: 4.8
  },
  {
    id: 'l2',
    lenderId: 'u1',
    lenderName: 'Alice Henderson',
    title: 'Personal Emergency Fund',
    description: 'A flexible loan for unexpected home repairs or medical bills. Low APR for high-credit borrowers.',
    minAmount: 1000,
    maxAmount: 5000,
    apr: 12.0,
    termMonths: 12,
    originationFee: true,
    minCreditScore: 720,
    location: 'Canada Wide',
    status: 'active',
    fundedCount: 156,
    reputation: 4.9
  },
  {
    id: 'l3',
    lenderId: 'u3',
    lenderName: 'SecureLend Corp',
    title: 'Reliable Debt Consolidation',
    description: 'Consolidate high-interest credit card debt into one manageable monthly payment.',
    minAmount: 2000,
    maxAmount: 10000,
    apr: 15.5,
    termMonths: 24,
    originationFee: true,
    minCreditScore: 600,
    location: 'Canada Wide',
    status: 'active',
    fundedCount: 890,
    reputation: 4.5
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [listings, setListings] = useState<LenderListing[]>(INITIAL_LISTINGS);
  const [requests, setRequests] = useState<BorrowerRequest[]>([]);

  const addListing = useCallback((listing: LenderListing) => {
    setListings(prev => [...prev, listing]);
  }, []);

  const addRequest = useCallback((request: BorrowerRequest) => {
    setRequests(prev => [...prev, request]);
  }, []);

  const updateRequestStatus = useCallback((id: string, status: ReservationStatus) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  }, []);

  const updateUserKyc = useCallback((id: string, status: KYCStatus) => {
    if (currentUser && currentUser.id === id) {
      setCurrentUser(prev => prev ? { ...prev, kycStatus: status } : null);
    }
  }, [currentUser]);

  const updateWallet = useCallback((amount: number) => {
    setCurrentUser(prev => prev ? { ...prev, walletBalance: prev.walletBalance + amount } : null);
  }, []);

  return (
    <AppContext.Provider value={{
      currentUser,
      listings,
      requests,
      setCurrentUser,
      addListing,
      addRequest,
      updateRequestStatus,
      updateUserKyc,
      updateWallet
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
