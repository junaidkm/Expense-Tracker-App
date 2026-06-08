import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './services/firebase';
import Dashboard from './pages/Dashboard';
import Auth from './pages/Auth';
import EmailVerification from './components/EmailVerification';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reloadCounter, setReloadCounter] = useState(0);

  useEffect(() => {
    // Listen to Firebase Auth state shifts
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [reloadCounter]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out of Firebase:', error);
    }
  };

  const handleReloadUser = async () => {
    if (auth.currentUser) {
      await auth.currentUser.reload();
      // Increment counter to trigger the auth state listener to refresh currentUser details
      setReloadCounter((prev) => prev + 1);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="w-10 h-10 border-3 border-indigo-650 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-widest uppercase animate-pulse">
          Securing Session...
        </p>
      </div>
    );
  }

  if (!currentUser) {
    return <Auth />;
  }

  // Enforce email verification (bypass for demo user)
  const needsVerification = currentUser && !currentUser.emailVerified && currentUser.email !== 'demo@wealthflow.com';

  if (needsVerification) {
    return (
      <EmailVerification
        currentUser={currentUser}
        onReloadUser={handleReloadUser}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <Dashboard currentUser={currentUser} onLogout={handleLogout} />
  );
}

export default App;
