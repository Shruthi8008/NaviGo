import React from 'react';

export default function Toast({ message, type = 'info', onClose }) {
  if (!message) return null;

  const bgMap = {
    success: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300',
    error: 'bg-rose-500/20 border-rose-500/50 text-rose-300',
    info: 'bg-[#6C3FC5]/20 border-[#6C3FC5]/50 text-[#00BFA5]',
  };

  return (
    <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl border text-sm font-semibold shadow-xl backdrop-blur-md animate-slide-up ${bgMap[type] || bgMap.info}`}>
      {message}
    </div>
  );
}
