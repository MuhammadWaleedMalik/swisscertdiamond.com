'use client';

import { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from 'react-icons/fi';

export default function ToastContainer() {
  const { toasts, removeToast } = useAuth();

  useEffect(() => {}, [toasts]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-6 right-6 z-[99999] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl pointer-events-auto min-w-[300px] max-w-[400px] animate-slideIn border ${
            toast.type === 'success'
              ? 'bg-green-800 border-green-600 text-white'
              : toast.type === 'error'
              ? 'bg-red-700 border-red-500 text-white'
              : 'bg-gray-800 border-gray-600 text-white'
          }`}
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          <span className="flex-shrink-0">
            {toast.type === 'success' && <FiCheckCircle size={20} />}
            {toast.type === 'error' && <FiAlertCircle size={20} />}
            {toast.type === 'info' && <FiInfo size={20} />}
          </span>
          <p className="text-sm font-medium flex-1">{toast.message}</p>
          <button
            onClick={() => removeToast(toast.id)}
            className="flex-shrink-0 hover:opacity-70 transition-opacity"
            aria-label="Dismiss"
          >
            <FiX size={16} />
          </button>
        </div>
      ))}
      <style jsx global>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .animate-slideIn { animation: slideIn 0.3s ease forwards; }
      `}</style>
    </div>
  );
}
