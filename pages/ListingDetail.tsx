
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { analyzeLoanTerms } from '../services/geminiService';
import { ReservationStatus, UserRole } from '../types';
import { 
  ShieldCheck, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ChevronLeft, 
  Sparkles,
  Info
} from 'lucide-react';

export const ListingDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { listings, currentUser, addRequest, updateUserKyc } = useAppContext();
  
  const listing = listings.find(l => l.id === id);
  const [requestedAmount, setRequestedAmount] = useState<number>(0);
  const [isReserving, setIsReserving] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (listing) {
      setRequestedAmount(listing.minAmount);
      
      const fetchAnalysis = async () => {
        setIsAnalyzing(true);
        const analysis = await analyzeLoanTerms(JSON.stringify(listing));
        setAiAnalysis(analysis || "Analysis unavailable");
        setIsAnalyzing(false);
      };
      fetchAnalysis();
    }
  }, [listing]);

  if (!listing) return <div className="p-8">Listing not found.</div>;

  const handleReserve = () => {
    if (!currentUser) {
      navigate('/auth');
      return;
    }

    if (currentUser.role !== UserRole.BORROWER) {
      alert("Only borrowers can reserve loans.");
      return;
    }

    setIsReserving(true);
    
    // Simulate API call and reservation hold
    setTimeout(() => {
      const newRequest = {
        id: `r-${Math.random().toString(36).substr(2, 9)}`,
        borrowerId: currentUser.id,
        listingId: listing.id,
        requestedAmount,
        status: ReservationStatus.RESERVED,
        expiresAt: Date.now() + 1800000 // 30 minute hold
      };
      
      addRequest(newRequest);
      navigate(`/reservation/${newRequest.id}`);
    }, 1500);
  };

  const monthlyRate = listing.apr / 100 / 12;
  const monthlyPayment = (requestedAmount * monthlyRate * Math.pow(1 + monthlyRate, listing.termMonths)) / (Math.pow(1 + monthlyRate, listing.termMonths) - 1);
  const totalRepay = monthlyPayment * listing.termMonths;
  const totalInterest = totalRepay - requestedAmount;

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-8">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-500 hover:text-gray-900 font-medium transition"
      >
        <ChevronLeft className="w-5 h-5 mr-1" />
        Back to marketplace
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{listing.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-gray-600">
              <span className="flex items-center bg-gray-100 px-3 py-1 rounded-full">
                <Star className="w-4 h-4 text-yellow-500 mr-1 fill-current" />
                {listing.reputation} • {listing.fundedCount} funded
              </span>
              <span className="flex items-center bg-gray-100 px-3 py-1 rounded-full">
                <ShieldCheck className="w-4 h-4 text-green-600 mr-1" />
                Verified Lender
              </span>
              <span className="flex items-center bg-gray-100 px-3 py-1 rounded-full">
                <MapPin className="w-4 h-4 text-gray-400 mr-1" />
                {listing.location}
              </span>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-10">
            <h2 className="text-2xl font-bold mb-4">About this offer</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              {listing.description}
            </p>
          </div>

          <div className="bg-indigo-50 rounded-3xl p-8 border border-indigo-100 space-y-4">
            <div className="flex items-center space-x-2 text-indigo-700">
              <Sparkles className="w-5 h-5" />
              <h3 className="font-bold text-lg">AI Terms Breakdown</h3>
            </div>
            {isAnalyzing ? (
              <div className="animate-pulse space-y-2">
                <div className="h-4 bg-indigo-200 rounded w-3/4"></div>
                <div className="h-4 bg-indigo-200 rounded w-1/2"></div>
                <div className="h-4 bg-indigo-200 rounded w-5/6"></div>
              </div>
            ) : (
              <div className="prose prose-indigo max-w-none text-gray-700">
                <div dangerouslySetInnerHTML={{ __html: aiAnalysis?.replace(/\n/g, '<br/>') || '' }} />
              </div>
            )}
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Eligibility Requirements</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3 p-4 bg-white border border-gray-200 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-green-500 mt-0.5" />
                <div>
                  <h4 className="font-bold">Credit Score</h4>
                  <p className="text-sm text-gray-500">Minimum {listing.minCreditScore} required.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-4 bg-white border border-gray-200 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-green-500 mt-0.5" />
                <div>
                  <h4 className="font-bold">Verification</h4>
                  <p className="text-sm text-gray-500">Government ID & Bank Sync.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white border border-gray-200 rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex justify-between items-baseline">
              <span className="text-3xl font-bold">${monthlyPayment.toFixed(2)}</span>
              <span className="text-gray-500 text-sm font-medium">/ month</span>
            </div>

            <div className="space-y-4">
              <div className="border border-gray-300 rounded-xl overflow-hidden">
                <div className="p-3 border-b border-gray-300">
                  <label className="text-[10px] font-bold uppercase text-gray-500 block">Amount Needed</label>
                  <div className="flex items-center">
                    <span className="text-gray-900 font-medium">$</span>
                    <input 
                      type="number" 
                      className="w-full outline-none font-medium px-1"
                      min={listing.minAmount}
                      max={listing.maxAmount}
                      value={requestedAmount}
                      onChange={(e) => setRequestedAmount(Number(e.target.value))}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2">
                  <div className="p-3 border-r border-gray-300">
                    <label className="text-[10px] font-bold uppercase text-gray-500 block">Term</label>
                    <span className="font-medium text-gray-900">{listing.termMonths} Months</span>
                  </div>
                  <div className="p-3">
                    <label className="text-[10px] font-bold uppercase text-gray-500 block">APR</label>
                    <span className="font-medium text-gray-900">{listing.apr}% Fixed</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleReserve}
                disabled={isReserving}
                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition disabled:opacity-50"
              >
                {isReserving ? 'Reserving...' : 'Reserve Offer'}
              </button>

              <p className="text-xs text-center text-gray-500 px-4">
                You won't be charged yet. This hold lasts for 30 minutes while you verify your details.
              </p>

              <div className="space-y-3 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-gray-600">
                  <span className="underline decoration-dotted cursor-help">Principal amount</span>
                  <span>${requestedAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span className="underline decoration-dotted cursor-help">Estimated interest</span>
                  <span>${totalInterest.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span className="underline decoration-dotted cursor-help">Origination fee</span>
                  <span>{listing.originationFee ? '$50.00' : '$0.00'}</span>
                </div>
                <div className="flex justify-between font-bold text-gray-900 pt-2 border-t border-gray-100">
                  <span>Total repayment</span>
                  <span>${(totalRepay + (listing.originationFee ? 50 : 0)).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Star = ({ className, fill }: { className?: string, fill?: string }) => (
  <svg className={className} fill={fill || 'none'} viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.54 1.118l-3.976-2.888a1 1 0 00-1.175 0l-3.976 2.888c-.784.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);
