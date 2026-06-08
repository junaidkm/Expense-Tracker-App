import React, { useState, useEffect } from 'react';
import { sendEmailVerification } from 'firebase/auth';
import { auth } from '../services/firebase';
import { FaEnvelopeOpenText, FaSync, FaSignOutAlt, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

export default function EmailVerification({ currentUser, onReloadUser, onLogout }) {
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Cooldown timer effect
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleResend = async () => {
    if (cooldown > 0 || resendLoading) return;
    setResendLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (auth.currentUser) {
        await sendEmailVerification(auth.currentUser);
        setMessage({
          type: 'success',
          text: 'A new verification email has been sent. Please check your inbox!',
        });
        setCooldown(60); // 60 seconds cooldown
      } else {
        throw new Error('No active user session found.');
      }
    } catch (error) {
      console.error('Error sending verification email:', error);
      let errMsg = 'Failed to send verification email. Please try again.';
      if (error.code === 'auth/too-many-requests') {
        errMsg = 'Too many requests. Please check your inbox or wait a moment.';
      }
      setMessage({ type: 'error', text: errMsg });
    } finally {
      setResendLoading(false);
    }
  };

  const handleCheckStatus = async () => {
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      await onReloadUser();
    } catch (error) {
      console.error('Error reloading user status:', error);
      setMessage({
        type: 'error',
        text: 'Failed to refresh status. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 py-12 transition-colors duration-300">
      {/* Decorative background blur objects */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/10 dark:bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-8 shadow-xl shadow-slate-100 dark:shadow-none transition-colors duration-300 relative z-10 text-center">
        
        {/* Verification Icon Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="p-4 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-3xl mb-4">
            <FaEnvelopeOpenText className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Verify Your Email
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-1">
            We sent a verification link to your email address
          </p>
        </div>

        {/* Email display badge */}
        <div className="mb-6 px-4 py-2.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800/80 text-sm font-bold text-slate-700 dark:text-slate-305 truncate">
          {currentUser?.email}
        </div>

        {/* Feedback Messages */}
        {message.text && (
          <div
            className={`mb-6 p-4 rounded-2xl text-xs font-bold flex items-start text-left gap-3 border ${
              message.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-520/20 text-emerald-600 dark:text-emerald-400'
                : 'bg-rose-500/10 border-rose-550/20 text-rose-600 dark:text-rose-400'
            }`}
          >
            {message.type === 'success' ? (
              <FaCheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            ) : (
              <FaExclamationCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          {/* Check Verification Status */}
          <button
            onClick={handleCheckStatus}
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 dark:shadow-none hover:shadow-indigo-200 dark:hover:shadow-none transition-all duration-200 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <FaSync className="w-3.5 h-3.5" />
                <span>Check Status</span>
              </>
            )}
          </button>

          {/* Resend Verification Email */}
          <button
            onClick={handleResend}
            disabled={resendLoading || cooldown > 0}
            className="w-full py-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800 text-indigo-650 dark:text-indigo-400 font-bold rounded-2xl transition-all duration-200 text-xs tracking-wider uppercase border border-slate-150 dark:border-slate-850 cursor-pointer disabled:opacity-50"
          >
            {resendLoading ? (
              <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
            ) : cooldown > 0 ? (
              `Resend Code in ${cooldown}s`
            ) : (
              'Resend Verification Email'
            )}
          </button>
        </div>

        {/* Divider */}
        <div className="my-6 border-t border-slate-100 dark:border-slate-800/80" />

        {/* Log Out */}
        <button
          onClick={onLogout}
          className="flex items-center justify-center space-x-2 text-xs font-bold text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 mx-auto transition-colors cursor-pointer"
        >
          <FaSignOutAlt className="w-3.5 h-3.5" />
          <span>Sign Out / Use Different Account</span>
        </button>

      </div>
    </div>
  );
}
