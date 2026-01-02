
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { Marketplace } from './pages/Marketplace';
import { ListingDetail } from './pages/ListingDetail';
import { ReservationFlow } from './pages/ReservationFlow';
import { LenderDashboard } from './pages/LenderDashboard';
import { Auth } from './pages/Auth';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Marketplace />} />
            <Route path="/listing/:id" element={<ListingDetail />} />
            <Route path="/reservation/:requestId" element={<ReservationFlow />} />
            <Route path="/lender" element={<LenderDashboard />} />
            <Route path="/auth" element={<Auth />} />
            {/* Simple fallbacks */}
            <Route path="/borrower" element={<div className="p-8"><h1 className="text-3xl font-bold">My Loans</h1><p className="mt-4 text-gray-600">You have 1 active loan funded! Disbursements arrive in 1-2 days.</p></div>} />
            <Route path="/admin" element={<div className="p-8"><h1 className="text-3xl font-bold">Risk Operations Dashboard</h1><div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4"><div className="p-6 bg-red-50 border border-red-200 rounded-xl">2 High Risk KYC Flags</div><div className="p-6 bg-yellow-50 border border-yellow-200 rounded-xl">5 Pending Disbursements</div></div></div>} />
            <Route path="/lender/new" element={<div className="p-8 max-w-xl mx-auto"><h1 className="text-2xl font-bold mb-6">List New Funds</h1><div className="space-y-4"><input className="w-full p-3 border rounded-xl" placeholder="Listing Title" /><input className="w-full p-3 border rounded-xl" placeholder="Max Amount" type="number" /><button className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl">Publish Listing</button></div></div>} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
};

export default App;
