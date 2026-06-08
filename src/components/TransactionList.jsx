import React, { useState } from 'react';
import { FaEdit, FaTrash, FaCheck, FaTimes, FaInbox } from 'react-icons/fa';

export default function TransactionList({ transactions, onEdit, onDelete }) {
  const [confirmingId, setConfirmingId] = useState(null);

  // Helper to format currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(val);
  };

  // Helper to format date nicely
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const dateObj = new Date(dateString + 'T00:00:00'); // Prevent timezone shifts
    return dateObj.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleDeleteClick = (id) => {
    setConfirmingId(id);
  };

  const handleConfirmDelete = (id) => {
    onDelete(id);
    setConfirmingId(null);
  };

  const handleCancelDelete = () => {
    setConfirmingId(null);
  };

  if (transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center transition-colors duration-300">
        <div className="w-16 h-16 bg-slate-50 dark:bg-slate-950 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-600 mx-auto mb-4">
          <FaInbox className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">
          No transactions found
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          Start building your log by adding a new income or expense item from the form.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm transition-colors duration-300">
      <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
          History
        </h3>
        <span className="text-xs font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
          {transactions.length} record{transactions.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[480px] overflow-y-auto pr-1">
        {transactions.map((transaction) => {
          const isIncome = transaction.type === 'income';
          const isConfirming = confirmingId === transaction.id;

          return (
            <div
              key={transaction.id}
              className={`py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all duration-300 ${
                isConfirming ? 'bg-rose-50/50 dark:bg-rose-950/10 px-4 -mx-4 rounded-2xl' : ''
              }`}
            >
              {/* Info Column */}
              <div className="flex items-center space-x-3.5">
                {/* Badge Indicator */}
                <div
                  className={`w-3.5 h-3.5 rounded-full ${
                    isIncome ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                />
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                    {transaction.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
                    {formatDate(transaction.date)}
                  </p>
                </div>
              </div>

              {/* Amount and Actions */}
              <div className="flex items-center justify-between sm:justify-end gap-4">
                <span
                  className={`font-black text-sm ${
                    isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {isIncome ? '+' : '-'} {formatCurrency(transaction.amount)}
                </span>

                {/* Inline Deletion Confirmation or Regular Actions */}
                <div className="flex items-center space-x-1">
                  {isConfirming ? (
                    <div className="flex items-center space-x-1">
                      <span className="text-xs text-rose-600 dark:text-rose-400 font-bold mr-1.5 hidden md:inline">
                        Confirm delete?
                      </span>
                      <button
                        onClick={() => handleConfirmDelete(transaction.id)}
                        className="p-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition-all"
                        title="Confirm Delete"
                      >
                        <FaCheck className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={handleCancelDelete}
                        className="p-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-700 dark:text-slate-200 rounded-lg transition-all"
                        title="Cancel Delete"
                      >
                        <FaTimes className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={() => onEdit(transaction)}
                        className="p-2 text-slate-450 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200"
                        title="Edit Transaction"
                      >
                        <FaEdit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(transaction.id)}
                        className="p-2 text-slate-450 hover:text-rose-600 dark:hover:text-rose-400 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200"
                        title="Delete Transaction"
                      >
                        <FaTrash className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
