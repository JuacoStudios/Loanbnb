
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { UserRole, KYCStatus } from '../types';
import { Shield, LayoutDashboard, UserPlus, CreditCard } from 'lucide-react';

export const Auth: React.FC = () => {
  const navigate = useNavigate();
  const { setCurrentUser } = useAppContext();
  const [role, setRole] = useState<UserRole>(UserRole.BORROWER);

  const handleSimulateLogin = () => {
    const mockUser = {
      id: role === UserRole.LENDER ? 'u1' : role === UserRole.ADMIN ? 'u-admin' : 'u2',
      name: role === UserRole.LENDER ? 'Alice Henderson' : role === UserRole.ADMIN ? 'System Admin' : 'Bob Miller',
      role,
      kycStatus: KYCStatus.VERIFIED,
      riskScore: 750,
      walletBalance: role === UserRole.LENDER ? 50000 : 0,
      avatar: `https://picsum.photos/seed/${role}/200`
    };
    
    setCurrentUser(mockUser);
    
    if (role === UserRole.LENDER) navigate('/lender');
    else if (role === UserRole.ADMIN) navigate('/admin');
    else navigate('/');
  };

  return (
    <div className="max-w-md mx-auto py-20 space-y-10">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight">Welcome to Loanbnb</h1>
        <p className="text-gray-500">Select your path to get started with P2P lending.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl space-y-8">
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setRole(UserRole.BORROWER)}
            className={`p-4 rounded-2xl border-2 transition flex flex-col items-center space-y-2 ${
              role === UserRole.BORROWER ? 'border-indigo-600 bg-indigo-50' : 'border-gray-100 hover:border-indigo-200'
            }`}
          >
            <UserPlus className={`w-8 h-8 ${role === UserRole.BORROWER ? 'text-indigo-600' : 'text-gray-400'}`} />
            <span className="font-bold">Borrower</span>
          </button>
          <button 
            onClick={() => setRole(UserRole.LENDER)}
            className={`p-4 rounded-2xl border-2 transition flex flex-col items-center space-y-2 ${
              role === UserRole.LENDER ? 'border-indigo-600 bg-indigo-50' : 'border-gray-100 hover:border-indigo-200'
            }`}
          >
            <CreditCard className={`w-8 h-8 ${role === UserRole.LENDER ? 'text-indigo-600' : 'text-gray-400'}`} />
            <span className="font-bold">Lender</span>
          </button>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700">Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              readOnly
              value="demo@loanbnb.com"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700">Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              readOnly
              value="••••••••"
            />
          </div>
        </div>

        <button 
          onClick={handleSimulateLogin}
          className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-100"
        >
          Login to Demo
        </button>

        <div className="flex items-center justify-center space-x-2 text-xs text-gray-400">
          <Shield className="w-3 h-3" />
          <span>Secured by Bank-Level Encryption</span>
        </div>
      </div>

      <div className="text-center">
        <button 
          onClick={() => { setRole(UserRole.ADMIN); handleSimulateLogin(); }}
          className="text-gray-400 hover:text-indigo-600 text-sm font-medium transition"
        >
          Login as Risk Admin
        </button>
      </div>
    </div>
  );
};
