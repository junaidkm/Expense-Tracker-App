import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBHLhHBK3D0zq_HUq5t0Hr0hTtkUyasGsM",
  authDomain: "expense-tracker-bdebb.firebaseapp.com",
  projectId: "expense-tracker-bdebb",
  storageBucket: "expense-tracker-bdebb.firebasestorage.app",
  messagingSenderId: "1063277273871",
  appId: "1:1063277273871:web:90276f38458cf2d588547a",
  measurementId: "G-V6NSNXCRW8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth and export
export const auth = getAuth(app);
