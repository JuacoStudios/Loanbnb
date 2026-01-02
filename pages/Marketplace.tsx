
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Filter, Star, Info, ChevronRight, DollarSign, Calendar } from 'lucide-react';

export const Marketplace: React.FC = () => {
  const { listings } = useAppContext();
  const [filterAmount, setFilterAmount] = useState<string>('');

  const filteredListings = filterAmount 
    ? listings.filter(l => l.maxAmount >= parseInt(filterAmount))
    : listings;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Discover funding</h1>
          <p className="text-gray-500">Find the perfect loan for your next project or milestone.</p>
        </div>
        
        <div className="flex items-center bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm">
          <DollarSign className="w-4 h-4 text-gray-400 mr-2" />
          <input 
            type="number" 
            placeholder="How much do you need?" 
            className="outline-none bg-transparent w-48 text-sm"
            value={filterAmount}
            onChange={(e) => setFilterAmount(e.target.value)}
          />
          <button className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold ml-2 hover:bg-indigo-700">
            Search
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredListings.map((listing) => {
          const monthlyEst = (listing.maxAmount * (1 + (listing.apr / 100))) / listing.termMonths;
          
          return (
            <Link 
              key={listing.id} 
              to={`/listing/${listing.id}`}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="h-48 bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-indigo-700 shadow-sm uppercase tracking-wider">
                    {listing.termMonths} Months
                  </div>
                  <div className="flex items-center space-x-1 text-yellow-600 font-semibold text-sm bg-white/90 px-2 py-1 rounded-full shadow-sm">
                    <Star className="w-3 h-3 fill-current" />
                    <span>{listing.reputation}</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                    ${listing.maxAmount.toLocaleString()} Max
                  </h3>
                  <p className="text-sm text-gray-600 font-medium">at {listing.apr}% APR</p>
                </div>
              </div>

              <div className="p-5 flex-grow space-y-4">
                <div className="space-y-1">
                  <h4 className="font-bold text-gray-800">{listing.title}</h4>
                  <p className="text-sm text-gray-500 line-clamp-2">{listing.description}</p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-gray-400 block uppercase tracking-tighter font-bold">Monthly Est.</span>
                    <span className="text-lg font-bold text-gray-900">${monthlyEst.toFixed(2)}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-400 block uppercase tracking-tighter font-bold">Eligibility</span>
                    <span className="text-sm font-medium text-gray-700">{listing.minCreditScore}+ Credit</span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      
      {filteredListings.length === 0 && (
        <div className="text-center py-20 bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl">
          <p className="text-gray-400 font-medium">No listings found matching your search.</p>
          <button onClick={() => setFilterAmount('')} className="mt-4 text-indigo-600 font-bold underline">
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};
