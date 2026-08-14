import React from 'react';
import EmergencyContacts from '../components/SOS/EmergencyContacts';
import { useAuth } from '../context/AuthContext';
import { User, Shield, MapPin, History, LogOut } from 'lucide-react';

export default function Profile() {
  const { user, logoutUser } = useAuth();

  const [tripHistory] = React.useState(() => {
    const saved = localStorage.getItem('saferoute_history');
    return saved ? JSON.parse(saved) : [];
  });

  if (!user) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-[#1A1A2E] border border-white/10 rounded-3xl text-center space-y-5 shadow-2xl animate-fade-in">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#6C3FC5] to-[#00BFA5] mx-auto flex items-center justify-center text-white shadow-xl shadow-[#6C3FC5]/30">
          <User className="w-8 h-8" />
        </div>
        <div>
          <h2 className="font-['Outfit'] font-bold text-2xl text-white">Guest User Profile</h2>
          <p className="text-xs text-[#9898B0] mt-1">
            Sign in or create an account to manage emergency contacts and view saved trip history.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 pt-2">
          <a
            href="/login"
            className="py-3 rounded-xl bg-[#22223B] border border-white/10 text-white font-bold text-xs hover:bg-[#2A2A48] transition-colors"
          >
            Sign In
          </a>
          <a
            href="/register"
            className="py-3 rounded-xl bg-gradient-to-r from-[#6C3FC5] to-[#00BFA5] text-white font-bold text-xs shadow-lg hover:opacity-95 transition-opacity"
          >
            Sign Up
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-8 animate-fade-in">
      {/* Profile Header Card */}
      <div className="bg-[#1A1A2E] border border-white/10 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#6C3FC5] to-[#00BFA5] flex items-center justify-center text-white font-['Outfit'] font-extrabold text-2xl shadow-xl shadow-[#6C3FC5]/30">
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 className="font-['Outfit'] font-bold text-2xl text-white">
              {user.name}
            </h2>
            <p className="text-xs text-[#9898B0]">{user.email}</p>
            <div className="inline-flex items-center space-x-1 mt-1 px-2.5 py-0.5 rounded-full bg-[#00BFA5]/10 border border-[#00BFA5]/30 text-[#00BFA5] text-[10px] font-bold">
              <Shield className="w-3 h-3" />
              <span>Verified NaviGo Member</span>
            </div>
          </div>
        </div>

        <button
          onClick={logoutUser}
          className="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-bold flex items-center space-x-1.5 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Emergency Contacts Manager */}
      <EmergencyContacts />

      {/* Trip History Section */}
      <div className="bg-[#1A1A2E] border border-white/10 rounded-3xl p-6 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="font-['Outfit'] font-bold text-lg text-white flex items-center gap-2">
            <History className="w-5 h-5 text-[#00BFA5]" />
            <span>Recent Trip History</span>
          </h3>
          <span className="text-xs text-[#9898B0]">Saved {tripHistory.length} Trips</span>
        </div>

        <div className="space-y-3">
          {tripHistory.length === 0 ? (
            <div className="bg-[#22223B]/60 border border-dashed border-white/10 rounded-2xl p-6 text-center text-xs text-[#9898B0]">
              No saved trip history yet. Search for a route on the Navigation Map to save your trips!
            </div>
          ) : (
            tripHistory.map((trip) => (
              <div
                key={trip.id}
                className="bg-[#22223B]/80 border border-white/5 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-xs font-bold text-white">
                    <MapPin className="w-4 h-4 text-[#00BFA5]" />
                    <span>{trip.from} ➔ {trip.to}</span>
                  </div>
                  <div className="text-[10px] text-[#9898B0]">{trip.date} • {trip.distance}</div>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    🛡️ Score: {trip.safetyScore}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
