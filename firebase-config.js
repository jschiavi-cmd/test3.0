// Firebase Configuration - ALREADY CONFIGURED FOR YOUR PROJECT
const firebaseConfig = {
  apiKey: "AIzaSyDloGL_23yFdQ9ID311Q0GKjn9YNIs0dZY",
  authDomain: "rileylps-35ac8.firebaseapp.com",
  projectId: "rileylps-35ac8",
  storageBucket: "rileylps-35ac8.firebasestorage.app",
  messagingSenderId: "171032669809",
  appId: "1:171032669809:web:47340514794b607a83b5d0"
};

// Initialize Firebase
import { initializeApp } from 'firebase/app';
export const app = initializeApp(firebaseConfig);

// School ID - you can change this if you want a different ID
export const SCHOOL_ID = 'riley-upper';

// Helper functions
export function formatDate(date = new Date()) {
  return date.toISOString().split('T')[0];
}

export function getCurrentDayLetter() {
  // Simple A-E rotation based on day of year
  const start = new Date('2024-09-03'); // School year start
  const today = new Date();
  const diff = Math.floor((today - start) / (1000 * 60 * 60 * 24));
  const days = ['A', 'B', 'C', 'D', 'E'];
  return days[diff % 5];
}

export function calculateReward(score, total, config) {
  if (total === 0) return { wildcash: 0, percentage: 0 };
  
  const percentage = Math.round((score / total) * 100);
  let wildcash = 0;
  
  // Default thresholds
  const thresholds = config?.thresholds || [
    { min: 80, wildcash: 3 },
    { min: 60, wildcash: 2 },
    { min: 50, wildcash: 1 }
  ];
  
  for (const threshold of thresholds) {
    if (percentage >= threshold.min) {
      wildcash = threshold.wildcash;
      break;
    }
  }
  
  return { wildcash, percentage };
}

export function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

export function showFireworks() {
  // Simple confetti effect
  const confetti = document.createElement('div');
  confetti.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 100px;
    animation: celebrate 2s ease-out;
    pointer-events: none;
    z-index: 10000;
  `;
  confetti.textContent = 'ðŸŽ‰';
  document.body.appendChild(confetti);
  setTimeout(() => confetti.remove(), 2000);
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes celebrate {
      0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
      50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
      100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}
