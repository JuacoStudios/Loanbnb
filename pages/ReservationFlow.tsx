
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ReservationStatus, KYCStatus } from '../types';
import { 
  Shield, 
  Banknote, 
  UserCheck, 
  FileSignature, 
  Loader2, 
  CheckCircle,
  Building2,
  Lock
} from 'lucide-react';

export const ReservationFlow: React.FC = () => {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const { requests, updateRequestStatus, currentUser, updateUserKyc, updateWallet } = useAppContext();
  
  const request = requests.find(r => r.id === requestId);
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [kycProgress, setKycProgress] = useState(0);

  useEffect(() => {
    if (!request) {
      navigate('/');
    }
  }, [request, navigate]);

  const handleKyc = () => {
    setIsProcessing(true);
    let prog = 0;
    const interval = setInterval(() => {
      prog += 10;
      setKycProgress(prog);
      if (prog >= 100) {
        clearInterval(interval);
        setIsProcessing(false);
        updateUserKyc(currentUser!.id, KYCStatus.VERIFIED);
        setStep(2);
      }
    }, 300);
  };

  const handleBankLink = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
    }, 2000);
  };

  const handleSign = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      updateRequestStatus(request!.id, ReservationStatus.FUNDED);
      updateWallet(request!.requestedAmount);
      setStep(4);
    }, 2500);
  };

  if (!request) return null;

  return (
    <div className="max-w-2xl mx-auto py-12 space-y-12">
      <div className="flex justify-between items-center px-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
              step >= i ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {step > i ? <CheckCircle className="w-6 h-6" /> : i}
            </div>
            {i < 4 && (
              <div className={`w-12 h-1 bg-gray-200 mx-2 ${step > i ? 'bg-indigo-600' : ''}`} />
            )}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
        {step === 1 && (
          <div className="space-y-6 text-center">
            <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <UserCheck className="w-10 h-10 text-indigo-600" />
            </div>
            <h2 className="text-3xl font-bold">Identity Verification</h2>
            <p className="text-gray-500">To comply with FINTRAC regulations, we need to verify your identity. Please have your Canadian ID ready.</p>
            
            {isProcessing ? (
              <div className="space-y-4">
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-indigo-600 h-2 rounded-full transition-all duration-300" style={{ width: `${kycProgress}%` }} />
                </div>
                <p className="text-sm font-medium text-gray-600">Checking document authenticity...</p>
              </div>
            ) : (
              <button 
                onClick={handleKyc}
                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition"
              >
                Start Verification
              </button>
            )}
            <p className="text-xs text-gray-400 flex items-center justify-center">
              <Lock className="w-3 h-3 mr-1" /> Encrypted & Secure
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 text-center">
            <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Building2 className="w-10 h-10 text-indigo-600" />
            </div>
            <h2 className="text-3xl font-bold">Link Bank Account</h2>
            <p className="text-gray-500">Select your bank to securely link your account for loan disbursement and auto-repayments.</p>
            
            <div className="grid grid-cols-2 gap-4 my-8">
              {['TD Bank', 'RBC', 'Scotiabank', 'BMO'].map(bank => (
                <button key={bank} className="p-4 border border-gray-200 rounded-xl hover:border-indigo-600 hover:bg-indigo-50 transition font-medium text-gray-700">
                  {bank}
                </button>
              ))}
            </div>

            <button 
              onClick={handleBankLink}
              disabled={isProcessing}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition flex items-center justify-center"
            >
              {isProcessing && <Loader2 className="w-5 h-5 mr-2 animate-spin" />}
              Connect via Plaid
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Sign Agreement</h2>
            <div className="p-6 bg-gray-50 border border-gray-200 rounded-xl max-h-64 overflow-y-auto text-sm text-gray-600 space-y-4">
              <p className="font-bold text-gray-900">LOAN AGREEMENT AND DISCLOSURE</p>
              <p>1. PROMISE TO PAY: The Borrower promises to pay to the Lender the Principal Sum of ${request.requestedAmount} plus interest at the rate of 12.0% per annum.</p>
              <p>2. REPAYMENT: Repayment shall be made in equal monthly installments over the period of the selected term.</p>
              <p>3. LATE PAYMENTS: A fee of $25.00 may be charged for any payment more than 15 days late.</p>
              <p>...</p>
            </div>
            
            <div className="flex items-center p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <input type="checkbox" id="esign" className="w-5 h-5 text-indigo-600 rounded mr-3" />
              <label htmlFor="esign" className="text-sm font-medium text-indigo-900 leading-tight">
                I agree to the terms of the loan agreement and consent to electronic signature.
              </label>
            </div>

            <button 
              onClick={handleSign}
              disabled={isProcessing}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition flex items-center justify-center"
            >
              {isProcessing && <Loader2 className="w-5 h-5 mr-2 animate-spin" />}
              Sign & Accept Funds
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold">Funding Success!</h2>
            <p className="text-gray-500">Your funds of <span className="font-bold text-gray-900">${request.requestedAmount.toLocaleString()}</span> are on the way to your linked bank account. They should arrive within 1-2 business days.</p>
            
            <button 
              onClick={() => navigate('/borrower')}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition"
            >
              View My Loans
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
