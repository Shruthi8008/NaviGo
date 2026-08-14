import React, { useEffect, useState } from 'react';
import Modal from '../UI/Modal';
import { useSOSContext } from '../../context/SOSContext';
import { ShieldAlert, CheckCircle, Radio, PhoneCall } from 'lucide-react';

export default function SOSModal() {
  const { isSosModalOpen, resolveSOS, contacts } = useSOSContext();
  const [secondsActive, setSecondsActive] = useState(0);

  useEffect(() => {
    let timer;
    if (isSosModalOpen) {
      setSecondsActive(0);
      timer = setInterval(() => {
        setSecondsActive((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isSosModalOpen]);

  if (!isSosModalOpen) return null;

  return (
    <Modal isOpen={isSosModalOpen} onClose={resolveSOS} title="🚨 EMERGENCY SOS ACTIVE">
      <div className="space-y-5 text-center">
        {/* Animated Beacon */}
        <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-rose-600/30 animate-ping"></div>
          <div className="w-16 h-16 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-2xl shadow-rose-600/60 z-10">
            <Radio className="w-8 h-8 animate-pulse" />
          </div>
        </div>

        <div>
          <h4 className="font-['Outfit'] font-extrabold text-xl text-rose-400">
            Broadcasting Live Location
          </h4>
          <p className="text-xs text-[#9898B0] mt-1">
            Emergency alert dispatched to your contacts & central safety server.
          </p>
          <div className="inline-block mt-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 font-mono text-xs font-bold">
            Active Duration: {secondsActive}s
          </div>
        </div>

        {/* Contacts Notified List */}
        <div className="bg-[#22223B]/80 rounded-2xl p-4 border border-white/10 text-left space-y-2">
          <span className="text-[10px] font-bold text-[#9898B0] uppercase tracking-wider block">
            Notified Contacts ({contacts.length})
          </span>
          {contacts.map((c) => (
            <div key={c._id} className="flex items-center justify-between text-xs py-1 border-b border-white/5 last:border-none">
              <div className="flex items-center space-x-2">
                <PhoneCall className="w-3.5 h-3.5 text-[#00BFA5]" />
                <span className="font-semibold text-white">{c.name}</span>
              </div>
              <span className="text-emerald-400 font-mono text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded-full">
                SMS SENT
              </span>
            </div>
          ))}
        </div>

        {/* Resolve "I am safe" button */}
        <button
          onClick={resolveSOS}
          className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-['Outfit'] font-bold text-sm shadow-xl flex items-center justify-center space-x-2 transition-all"
        >
          <CheckCircle className="w-5 h-5" />
          <span>I'm Safe — Cancel Alert</span>
        </button>
      </div>
    </Modal>
  );
}
