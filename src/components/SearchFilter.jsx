import React from 'react';
import { FaSearch, FaFilter } from 'react-icons/fa';

export default function SearchFilter({ searchQuery, setSearchQuery, activeFilter, setActiveFilter }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors duration-300">
      {/* Search Bar */}
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
          <FaSearch className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search transactions by title..."
          className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-2xl text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all text-sm font-medium"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-1.5 overflow-x-auto self-start md:self-auto scrollbar-none">
        <div className="hidden sm:flex items-center text-slate-400 dark:text-slate-500 mr-2 text-sm font-semibold space-x-1.5">
          <FaFilter className="w-3 h-3" />
          <span>Filter:</span>
        </div>
        
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
            activeFilter === 'all'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 dark:shadow-none'
              : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800'
          }`}
        >
          All
        </button>

        <button
          onClick={() => setActiveFilter('income')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
            activeFilter === 'income'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-100 dark:shadow-none'
              : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800'
          }`}
        >
          Income
        </button>

        <button
          onClick={() => setActiveFilter('expense')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
            activeFilter === 'expense'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-100 dark:shadow-none'
              : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800'
          }`}
        >
          Expense
        </button>
      </div>
    </div>
  );
}
