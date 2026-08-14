import React from 'react';
import { AlertOctagon, X } from 'lucide-react';

export default function DangerAlert({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="bg-rose-500/20 border border-rose-500/50 rounded-2xl p-4 flex items-start space-x-3 shadow-xl backdrop-blur-md">
      <AlertOctagon className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
      <div className="flex-1 text-xs text-rose-200">
        <span className="font-bold text-rose-400 uppercase tracking-wider block">🚨 Danger Zone Alert</span>
        <p className="mt-0.5">{message}</p>
      </div>
      {onClose && (
        <button onClick={onClose} className="text-rose-400 hover:text-white p-1">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
