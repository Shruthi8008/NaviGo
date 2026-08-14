import React, { useState, useRef } from 'react';
import { ShieldAlert } from 'lucide-react';
import { useSOS } from '../../hooks/useSOS';

export default function SOSButton() {
  const { handleHoldComplete } = useSOS();
  const [holdingProgress, setHoldingProgress] = useState(0);
  const timerRef = useRef(null);

  const startHold = () => {
    setHoldingProgress(0);
    const startTime = Date.now();
    const duration = 3000; // 3 seconds press and hold

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(100, (elapsed / duration) * 100);
      setHoldingProgress(progress);

      if (progress >= 100) {
        clearInterval(timerRef.current);
        handleHoldComplete({ lat: 12.9716, lng: 77.5946 });
        setHoldingProgress(0);
      }
    }, 50);
  };

  const stopHold = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setHoldingProgress(0);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[2000]">
      <div className="relative group flex items-center justify-center">
        {/* Holding Progress SVG Countdown Ring */}
        {holdingProgress > 0 && (
          <svg className="absolute -inset-3 w-20 h-20 rotate-[-90deg]">
            <circle
              cx="40"
              cy="40"
              r="34"
              stroke="#E74C3C"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray="213"
              strokeDashoffset={213 - (213 * holdingProgress) / 100}
              className="transition-all duration-75 ease-linear"
            />
          </svg>
        )}

        {/* SOS Button */}
        <button
          onMouseDown={startHold}
          onMouseUp={stopHold}
          onMouseLeave={stopHold}
          onTouchStart={startHold}
          onTouchEnd={stopHold}
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-rose-600 to-rose-500 text-white flex items-center justify-center shadow-2xl shadow-rose-600/50 hover:scale-110 active:scale-95 transition-all select-none focus:outline-none"
        >
          <ShieldAlert className="w-7 h-7" />
        </button>

        {/* Tooltip hint */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity bg-[#1A1A2E] text-rose-400 border border-rose-500/30 px-3 py-1.5 rounded-xl text-[11px] font-extrabold whitespace-nowrap shadow-xl">
          Press & Hold 3s for SOS
        </div>
      </div>
    </div>
  );
}
