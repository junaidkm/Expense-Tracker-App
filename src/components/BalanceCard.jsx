import React from 'react';
import { FaArrowUp, FaArrowDown, FaDollarSign, FaExchangeAlt } from 'react-icons/fa';

export default function BalanceCard({ totalIncome, totalExpenses, currentBalance, totalCount }) {
  // Helper to format currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(val);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Balance Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 rounded-3xl p-6 text-white shadow-xl shadow-indigo-100 dark:shadow-none transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-4 translate-y-4">
          <FaDollarSign className="w-32 h-32" />
        </div>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-semibold tracking-wide text-indigo-100 uppercase">
              Total Balance
            </p>
            <h3 className="text-3xl font-extrabold mt-1 tracking-tight">
              {formatCurrency(currentBalance)}
            </h3>
          </div>
          <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
            <FaDollarSign className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="mt-4 flex items-center space-x-2">
          <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold backdrop-blur-sm ${
            currentBalance >= 0 ? 'bg-emerald-500/20 text-emerald-200' : 'bg-rose-500/20 text-rose-200'
          }`}>
            {currentBalance >= 0 ? 'Surplus' : 'Deficit'}
          </span>
          <span className="text-xs text-indigo-200">Current financial health</span>
        </div>
      </div>

      {/* Income Card */}
      <div className="relative overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">
              Total Income
            </p>
            <h3 className="text-3xl font-extrabold mt-1 text-slate-900 dark:text-white tracking-tight">
              {formatCurrency(totalIncome)}
            </h3>
          </div>
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl text-emerald-600 dark:text-emerald-400">
            <FaArrowUp className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4 flex items-center space-x-2 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
          <span>+ Received successfully</span>
        </div>
      </div>

      {/* Expenses Card */}
      <div className="relative overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">
              Total Expenses
            </p>
            <h3 className="text-3xl font-extrabold mt-1 text-slate-900 dark:text-white tracking-tight">
              {formatCurrency(totalExpenses)}
            </h3>
          </div>
          <div className="p-3 bg-rose-50 dark:bg-rose-950/30 rounded-2xl text-rose-600 dark:text-rose-400">
            <FaArrowDown className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4 flex items-center space-x-2 text-xs text-rose-600 dark:text-rose-400 font-semibold">
          <span>- Spent / Debited</span>
        </div>
      </div>

      {/* Transaction Count Card */}
      <div className="relative overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">
              Transactions
            </p>
            <h3 className="text-3xl font-extrabold mt-1 text-slate-900 dark:text-white tracking-tight">
              {totalCount}
            </h3>
          </div>
          <div className="p-3 bg-violet-50 dark:bg-violet-950/30 rounded-2xl text-violet-600 dark:text-violet-400">
            <FaExchangeAlt className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4 flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
          <span>Total records processed</span>
        </div>
      </div>
    </div>
  );
}
