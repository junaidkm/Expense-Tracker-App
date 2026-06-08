import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import Header from '../components/Header';
import BalanceCard from '../components/BalanceCard';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import SearchFilter from '../components/SearchFilter';
import { FaSun, FaMoon, FaChartLine } from 'react-icons/fa';
import { db } from '../services/firebase';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
  getDocs,
  writeBatch,
  serverTimestamp
} from 'firebase/firestore';

export default function Dashboard({ currentUser, onLogout }) {
  const [transactions, setTransactions] = useState([]);
  const [loadingTransactions, setLoadingTransactions] = useState(true);
  const [darkMode, setDarkMode] = useLocalStorage('wealthflow_darkmode', false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  // Sync transactions with Firestore in real-time
  useEffect(() => {
    if (!currentUser?.uid) {
      setLoadingTransactions(false);
      return;
    }

    setLoadingTransactions(true);
    const q = query(
      collection(db, 'transactions'),
      where('userId', '==', currentUser.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const txList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        // Sort transactions in JS by date descending (and fallback to document ID or createdAt)
        txList.sort((a, b) => {
          const dateDiff = new Date(b.date) - new Date(a.date);
          if (dateDiff !== 0) return dateDiff;
          const aTime = a.createdAt?.seconds || 0;
          const bTime = b.createdAt?.seconds || 0;
          return bTime - aTime || b.id.localeCompare(a.id);
        });
        setTransactions(txList);
        setLoadingTransactions(false);
      },
      (error) => {
        console.error('Error fetching transactions from Firestore:', error);
        setLoadingTransactions(false);
      }
    );

    return () => unsubscribe();
  }, [currentUser?.uid]);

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
  const handleFormSubmit = async (data) => {
    if (data.id) {
      // Edit mode
      try {
        const docRef = doc(db, 'transactions', data.id);
        await updateDoc(docRef, {
          title: data.title,
          amount: data.amount,
          type: data.type,
          date: data.date,
          updatedAt: serverTimestamp(),
        });
        setEditingTransaction(null);
      } catch (error) {
        console.error('Error updating transaction in Firestore:', error);
        alert('Failed to update transaction. Please try again.');
      }
    } else {
      // Add mode
      try {
        await addDoc(collection(db, 'transactions'), {
          userId: currentUser.uid,
          title: data.title,
          amount: data.amount,
          type: data.type,
          date: data.date,
          createdAt: serverTimestamp(),
        });
      } catch (error) {
        console.error('Error adding transaction to Firestore:', error);
        alert('Failed to add transaction. Please try again.');
      }
    }
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    // Scroll smoothly to form on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, 'transactions', id));
      if (editingTransaction?.id === id) {
        setEditingTransaction(null);
      }
    } catch (error) {
      console.error('Error deleting transaction from Firestore:', error);
      alert('Failed to delete transaction. Please try again.');
    }
  };

  const handleClearAll = async () => {
    if (
      window.confirm(
        'Are you sure you want to delete all transactions? This cannot be undone.'
      )
    ) {
      try {
        const q = query(
          collection(db, 'transactions'),
          where('userId', '==', currentUser.uid)
        );
        const snapshot = await getDocs(q);
        if (snapshot.empty) return;

        const batch = writeBatch(db);
        snapshot.docs.forEach((doc) => {
          batch.delete(doc.ref);
        });
        await batch.commit();
        setEditingTransaction(null);
      } catch (error) {
        console.error('Error clearing transactions in Firestore:', error);
        alert('Failed to clear transactions. Please try again.');
      }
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
            {loadingTransactions ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center transition-colors duration-300 flex flex-col items-center justify-center min-h-[300px]">
                <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-widest uppercase animate-pulse">
                  Syncing logs...
                </p>
              </div>
            ) : (
              <TransactionList
                transactions={filteredTransactions}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
