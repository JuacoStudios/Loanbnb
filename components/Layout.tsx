
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { UserRole } from '../types';
import { Home, LayoutDashboard, Search, PlusCircle, ShieldAlert, LogOut, Wallet } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, setCurrentUser } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">Loanbnb</span>
            </Link>

            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-gray-600 hover:text-indigo-600 flex items-center text-sm font-medium">
                <Search className="w-4 h-4 mr-1" />
                Browse
              </Link>
              {currentUser?.role === UserRole.BORROWER && (
                <Link to="/borrower" className="text-gray-600 hover:text-indigo-600 flex items-center text-sm font-medium">
                  <LayoutDashboard className="w-4 h-4 mr-1" />
                  My Loans
                </Link>
              )}
              {currentUser?.role === UserRole.LENDER && (
                <>
                  <Link to="/lender" className="text-gray-600 hover:text-indigo-600 flex items-center text-sm font-medium">
                    <LayoutDashboard className="w-4 h-4 mr-1" />
                    Dashboard
                  </Link>
                  <Link to="/lender/new" className="text-gray-600 hover:text-indigo-600 flex items-center text-sm font-medium">
                    <PlusCircle className="w-4 h-4 mr-1" />
                    List Funds
                  </Link>
                </>
              )}
              {currentUser?.role === UserRole.ADMIN && (
                <Link to="/admin" className="text-gray-600 hover:text-indigo-600 flex items-center text-sm font-medium">
                  <ShieldAlert className="w-4 h-4 mr-1" />
                  Admin
                </Link>
              )}
            </nav>

            <div className="flex items-center space-x-4">
              {currentUser ? (
                <div className="flex items-center space-x-4">
                  <div className="hidden sm:flex flex-col items-end">
                    <span className="text-xs text-gray-500">{currentUser.name}</span>
                    <span className="text-xs font-bold text-indigo-600">
                      ${currentUser.walletBalance.toLocaleString()}
                    </span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="p-2 text-gray-400 hover:text-gray-600"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link 
                  to="/auth" 
                  className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition"
                >
                  Join Now
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">
            &copy; 2024 Loanbnb Inc. Canada's leading P2P marketplace. 
            Loans provided by partner lenders. Subject to credit approval.
          </p>
        </div>
      </footer>
    </div>
  );
};
