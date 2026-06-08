import React from 'react';
import { FaWallet, FaTrashAlt, FaSignOutAlt } from 'react-icons/fa';

export default function Header({ onClearAll, totalTransactions, currentUser, onLogout }) {
  // Extract user initial for avatar bubble
  const initial = currentUser?.displayName 
    ? currentUser.displayName.charAt(0).toUpperCase() 
    : (currentUser?.email ? currentUser.email.charAt(0).toUpperCase() : 'U');

  return (
    <header className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-gradient-to-tr from-indigo-500 to-violet-600 rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none text-white">
            <FaWallet className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-slate-950 to-indigo-950 dark:from-white dark:to-indigo-200 bg-clip-text text-transparent">
              WealthFlow
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Enterprise Expense & Income Tracker
            </p>
          </div>
        </div>

        {/* Right side actions */}
        <div className="flex items-center space-x-3">
          
          {/* User Profile avatar */}
          <div className="flex items-center space-x-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 px-3.5 py-1.5 rounded-2xl">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 text-white font-extrabold flex items-center justify-center text-xs shadow-md">
              {initial}
            </div>
            <div className="hidden md:block text-left">
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-none">
                {currentUser?.displayName || 'Active User'}
              </h4>
              <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5 leading-none">
                {currentUser?.email}
              </p>
            </div>
          </div>

          {/* Clear All button */}
          {totalTransactions > 0 && (
            <button
              onClick={onClearAll}
              className="flex items-center justify-center p-2.5 text-rose-600 hover:text-white border border-rose-200 hover:border-rose-600 dark:border-rose-900/50 hover:bg-rose-600 dark:hover:bg-rose-600 rounded-xl transition-all duration-200 shadow-sm"
              title="Clear All Transactions"
            >
              <FaTrashAlt className="w-4 h-4" />
            </button>
          )}

          {/* Logout Action Button */}
          <button
            onClick={onLogout}
            className="flex items-center justify-center p-2.5 text-slate-450 dark:text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-955/15 rounded-xl border border-transparent hover:border-rose-100 dark:hover:border-rose-950/20 transition-all duration-200"
            title="Logout of Account"
          >
            <FaSignOutAlt className="w-4 h-4" />
          </button>

        </div>
      </div>
    </header>
  );
}
