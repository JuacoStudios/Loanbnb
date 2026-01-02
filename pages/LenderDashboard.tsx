
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { UserRole } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, PlusCircle, Users, Wallet, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LenderDashboard: React.FC = () => {
  const { listings, currentUser } = useAppContext();
  
  const myListings = listings.filter(l => l.lenderId === currentUser?.id);
  const totalFunded = myListings.reduce((acc, curr) => acc + curr.fundedCount, 0);
  
  const data = myListings.map(l => ({
    name: l.title.substring(0, 10) + '...',
    funded: l.fundedCount,
  }));

  const COLORS = ['#4f46e5', '#818cf8', '#6366f1', '#4338ca'];

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Lender Portfolio</h1>
          <p className="text-gray-500">Manage your capital and monitor returns.</p>
        </div>
        <Link 
          to="/lender/new" 
          className="flex items-center bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
        >
          <PlusCircle className="w-5 h-5 mr-2" />
          Create New Listing
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center space-x-4">
          <div className="p-4 bg-indigo-50 rounded-2xl">
            <Wallet className="w-8 h-8 text-indigo-600" />
          </div>
          <div>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Available Capital</span>
            <p className="text-2xl font-extrabold text-gray-900">${currentUser?.walletBalance.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center space-x-4">
          <div className="p-4 bg-green-50 rounded-2xl">
            <Users className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Borrowers</span>
            <p className="text-2xl font-extrabold text-gray-900">{totalFunded}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center space-x-4">
          <div className="p-4 bg-yellow-50 rounded-2xl">
            <TrendingUp className="w-8 h-8 text-yellow-600" />
          </div>
          <div>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Avg. APR</span>
            <p className="text-2xl font-extrabold text-gray-900">11.8%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
          <h3 className="text-xl font-bold mb-6">Funding Activity</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="funded" radius={[6, 6, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <h3 className="text-xl font-bold">Active Listings</h3>
          <div className="space-y-4">
            {myListings.map(listing => (
              <div key={listing.id} className="group p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition flex items-center justify-between">
                <div className="space-y-1">
                  <h4 className="font-bold text-gray-900">{listing.title}</h4>
                  <p className="text-sm text-gray-500">${listing.minAmount} - ${listing.maxAmount} @ {listing.apr}%</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <span className="text-xs font-bold text-gray-400 uppercase">Status</span>
                    <span className="block text-sm font-bold text-green-600 uppercase">Active</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-indigo-600 transition" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
