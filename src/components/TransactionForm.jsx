import React, { useState, useEffect } from 'react';
import { FaPlus, FaCheck, FaTimes, FaCoins } from 'react-icons/fa';

export default function TransactionForm({ onSubmit, editingTransaction, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense'); // Default to expense
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // Default to today
  const [errors, setErrors] = useState({});

  // Sync with editing transaction
  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title);
      setAmount(editingTransaction.amount.toString());
      setType(editingTransaction.type);
      setDate(editingTransaction.date);
      setErrors({});
    } else {
      resetForm();
    }
  }, [editingTransaction]);

  const resetForm = () => {
    setTitle('');
    setAmount('');
    setType('expense');
    setDate(new Date().toISOString().split('T')[0]);
    setErrors({});
  };

  const validate = () => {
    const tempErrors = {};
    if (!title.trim()) {
      tempErrors.title = 'Title is required';
    }
    if (!amount) {
      tempErrors.amount = 'Amount is required';
    } else {
      const parsedAmount = parseFloat(amount);
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        tempErrors.amount = 'Amount must be greater than 0';
      }
    }
    if (!date) {
      tempErrors.date = 'Date is required';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const transactionData = {
      title: title.trim(),
      amount: parseFloat(amount),
      type,
      date,
    };

    if (editingTransaction) {
      transactionData.id = editingTransaction.id;
    }

    onSubmit(transactionData);
    resetForm();
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm transition-colors duration-300">
      <div className="flex items-center space-x-2 pb-4 mb-5 border-b border-slate-100 dark:border-slate-800">
        <div className="p-2 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
          <FaCoins className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
          {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Transaction Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Organic Groceries, Salary..."
            className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-2xl text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all font-medium text-sm ${
              errors.title
                ? 'border-rose-500 focus:border-rose-500 dark:border-rose-900'
                : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
            }`}
          />
          {errors.title && (
            <p className="mt-1.5 text-xs text-rose-500 font-semibold">{errors.title}</p>
          )}
        </div>

        {/* Amount */}
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Amount ($)
          </label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-2xl text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all font-medium text-sm ${
              errors.amount
                ? 'border-rose-500 focus:border-rose-500 dark:border-rose-900'
                : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
            }`}
          />
          {errors.amount && (
            <p className="mt-1.5 text-xs text-rose-500 font-semibold">{errors.amount}</p>
          )}
        </div>

        {/* Transaction Type */}
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Type
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setType('income')}
              className={`py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all duration-200 border ${
                type === 'income'
                  ? 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500'
                  : 'bg-slate-50 dark:bg-slate-950 text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              Income
            </button>
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all duration-200 border ${
                type === 'expense'
                  ? 'bg-rose-500/10 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 border-rose-500'
                  : 'bg-slate-50 dark:bg-slate-950 text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              Expense
            </button>
          </div>
        </div>

        {/* Date */}
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-2xl text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all font-medium text-sm ${
              errors.date
                ? 'border-rose-500 focus:border-rose-500 dark:border-rose-900'
                : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
            }`}
          />
          {errors.date && (
            <p className="mt-1.5 text-xs text-rose-500 font-semibold">{errors.date}</p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col gap-2">
          <button
            type="submit"
            className="w-full flex items-center justify-center space-x-2 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 dark:shadow-none hover:shadow-indigo-200 dark:hover:shadow-none transition-all duration-200"
          >
            {editingTransaction ? (
              <>
                <FaCheck className="w-4 h-4" />
                <span>Save Changes</span>
              </>
            ) : (
              <>
                <FaPlus className="w-4 h-4" />
                <span>Add Transaction</span>
              </>
            )}
          </button>

          {editingTransaction && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="w-full flex items-center justify-center space-x-2 py-3.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-2xl transition-all duration-200"
            >
              <FaTimes className="w-4 h-4" />
              <span>Cancel Edit</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
