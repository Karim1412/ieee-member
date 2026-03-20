// ============================================================
// FIREBASE CONFIGURATION
// ============================================================
// Replace these values with your own Firebase project config.
// Go to: https://console.firebase.google.com
// Create a project → Add web app → Copy config below
// ============================================================

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth & Firestore exports
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
