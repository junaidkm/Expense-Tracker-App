import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import Header from '../components/Header';
import BalanceCard from '../components/BalanceCard';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import SearchFilter from '../components/SearchFilter';
import { FaSun, FaMoon, FaChartLine } from 'react-icons/fa';

// Default seeded transactions for a beautiful initial experience for any user
const SEED_TRANSACTIONS = [];

export default function Dashboard({ currentUser, onLogout }) {
  // Use a user-specific localStorage key to isolate transaction logs
  const [transactions, setTransactions] = useLocalStorage(
    `wealthflow_transactions_${currentUser?.uid || 'global'}`,
    SEED_TRANSACTIONS
  );
  const [darkMode, setDarkMode] = useLocalStorage('wealthflow_darkmode', false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  // Handle dark mode toggle in html class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  // Operations
  const handleFormSubmit = (data) => {
    if (data.id) {
      // Edit mode
      setTransactions(
        transactions.map((tx) => (tx.id === data.id ? { ...tx, ...data } : tx))
      );
      setEditingTransaction(null);
    } else {
      // Add mode
      const newTransaction = {
        ...data,
        id: Date.now().toString(),
      };
      setTransactions([newTransaction, ...transactions]);
    }
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    // Scroll smoothly to form on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    setTransactions(transactions.filter((tx) => tx.id !== id));
    if (editingTransaction?.id === id) {
      setEditingTransaction(null);
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all transactions? This cannot be undone.')) {
      setTransactions([]);
      setEditingTransaction(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingTransaction(null);
  };

  // Calculations
  const totalIncome = transactions
    .filter((tx) => tx.type === 'income')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalExpenses = transactions
    .filter((tx) => tx.type === 'expense')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const currentBalance = totalIncome - totalExpenses;
  const totalCount = transactions.length;

  // Filtered transactions for the list component
  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch = tx.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'all' || tx.type === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 pb-16">
      {/* Top Navbar Header */}
      <Header
        onClearAll={handleClearAll}
        totalTransactions={totalCount}
        currentUser={currentUser}
        onLogout={onLogout}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Welcome Section & Dark Mode Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              Financial Overview
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-semibold">
              Hello, <span className="text-indigo-650 dark:text-indigo-400 font-bold">{currentUser?.displayName || currentUser?.email}</span>! Monitor your budget details in real-time.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm text-slate-500 dark:text-amber-400 hover:text-slate-800 dark:hover:text-amber-300 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <FaSun className="w-5 h-5" /> : <FaMoon className="w-5 h-5 text-indigo-500" />}
            </button>

            {/* Quick Analytics Badge */}
            <div className="flex items-center space-x-2 px-4 py-2.5 bg-indigo-500/10 dark:bg-indigo-400/15 rounded-2xl text-indigo-600 dark:text-indigo-400 text-xs font-bold border border-indigo-500/20">
              <FaChartLine className="w-4 h-4" />
              <span>Realtime Synced</span>
            </div>
          </div>
        </div>

        {/* Balance Metrics Cards Row */}
        <BalanceCard
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          currentBalance={currentBalance}
          totalCount={totalCount}
        />

        {/* Search and Filter Row */}
        <SearchFilter
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />

        {/* Main Grid: Form on left, History list on right */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Form Widget */}
          <div className="lg:col-span-1">
            <TransactionForm
              onSubmit={handleFormSubmit}
              editingTransaction={editingTransaction}
              onCancelEdit={handleCancelEdit}
            />
          </div>

          {/* List Widget */}
          <div className="lg:col-span-2">
            <TransactionList
              transactions={filteredTransactions}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
