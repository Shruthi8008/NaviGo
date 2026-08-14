import React from 'react';

export default function Loader({ text = 'Calculating safest route...' }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-4 border-[#6C3FC5]/30"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-[#00BFA5] animate-spin"></div>
      </div>
      <p className="text-xs font-medium text-[#9898B0] animate-pulse">{text}</p>
    </div>
  );
}
