import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Navigation, Eye, Radio, MessageSquare, ArrowRight, CheckCircle2, XCircle, ChevronRight, Lock, MapPin, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0F0F1A] text-[#E8E8F0] space-y-20 pb-20 animate-fade-in overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-12 md:pt-20 px-4 max-w-7xl mx-auto text-center space-y-8">
        {/* Glow effect behind hero */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#6C3FC5]/20 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Safety Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#6C3FC5]/20 border border-[#6C3FC5]/40 text-[#00BFA5] text-xs font-extrabold uppercase tracking-wider shadow-lg animate-pulse">
          <Shield className="w-4 h-4 text-[#00BFA5]" />
          <span>Women Safety Navigation Engine</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-['Outfit'] font-extrabold text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Navigate Safe, <span className="bg-gradient-to-r from-[#6C3FC5] via-[#00BFA5] to-emerald-400 bg-clip-text text-transparent">Always.</span>
        </h1>

        {/* Hero Description */}
        <p className="text-base sm:text-lg text-[#9898B0] max-w-2xl mx-auto font-normal leading-relaxed">
          NaviGo goes beyond traditional navigation by scoring and suggesting routes based on real safety signals: street lighting, CCTV density, police proximity, crime history, and community feedback.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to="/register"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#6C3FC5] to-[#00BFA5] text-white font-['Outfit'] font-bold text-base shadow-2xl shadow-[#6C3FC5]/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-2"
          >
            <span>Get Started — Create Account</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/login"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#1A1A2E] border border-white/15 text-white font-['Outfit'] font-bold text-base hover:bg-[#22223B] hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-2"
          >
            <span>Log In to Your Account</span>
          </Link>
        </div>

        {/* App Mockup Preview Card */}
        <div className="pt-8 max-w-5xl mx-auto">
          <div className="glass-panel border border-white/10 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-6 text-left">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-xs font-mono text-[#9898B0] ml-2">navigo.app / live-navigation-preview</span>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                🛡️ Safest Route Selected (89/100)
              </span>
            </div>

            {/* 3 Route Cards Preview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-emerald-950/40 border border-emerald-500/80 rounded-2xl p-4 space-y-2 relative shadow-lg shadow-emerald-500/10">
                <span className="bg-emerald-500 text-black text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase">RECOMMENDED</span>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">🛡️ Safest Route</span>
                  <span className="text-sm font-extrabold text-emerald-400">89/100</span>
                </div>
                <p className="text-xs text-[#9898B0]">26 mins • 5.1 km • Well-lit</p>
              </div>

              <div className="bg-[#22223B]/60 border border-white/10 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">⚡ Fastest Route</span>
                  <span className="text-sm font-extrabold text-amber-400">72/100</span>
                </div>
                <p className="text-xs text-[#9898B0]">22 mins • 4.2 km • Moderate</p>
              </div>

              <div className="bg-[#22223B]/60 border border-white/10 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">📍 Shortest Route</span>
                  <span className="text-sm font-extrabold text-rose-400">45/100</span>
                </div>
                <p className="text-xs text-[#9898B0]">18 mins • 3.8 km • Exercise Caution</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Grid Section */}
      <section className="max-w-5xl mx-auto px-4 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="font-['Outfit'] font-extrabold text-3xl text-white">
            Why NaviGo?
          </h2>
          <p className="text-xs text-[#9898B0]">Comparing standard maps vs safety-first navigation</p>
        </div>

        <div className="bg-[#1A1A2E] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-[#22223B]/50 text-xs font-bold text-[#9898B0] uppercase">
                <th className="p-4">Feature</th>
                <th className="p-4 text-center">Standard Maps</th>
                <th className="p-4 text-center text-[#00BFA5]">NaviGo 🛡️</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs font-semibold">
              <tr>
                <td className="p-4 text-white">Shortest Path</td>
                <td className="p-4 text-center text-emerald-400">✓</td>
                <td className="p-4 text-center text-emerald-400">✓</td>
              </tr>
              <tr>
                <td className="p-4 text-white">Fastest Path</td>
                <td className="p-4 text-center text-emerald-400">✓</td>
                <td className="p-4 text-center text-emerald-400">✓</td>
              </tr>
              <tr className="bg-[#6C3FC5]/10">
                <td className="p-4 text-white font-bold">Safest Path Routing</td>
                <td className="p-4 text-center text-rose-400 font-bold">✗</td>
                <td className="p-4 text-center text-emerald-400 font-bold">✓ (Recommended)</td>
              </tr>
              <tr>
                <td className="p-4 text-white">Safety Score per Route (0–100)</td>
                <td className="p-4 text-center text-rose-400">✗</td>
                <td className="p-4 text-center text-emerald-400">✓ (7 Factors)</td>
              </tr>
              <tr>
                <td className="p-4 text-white">Community Safety Ratings & Tags</td>
                <td className="p-4 text-center text-rose-400">✗</td>
                <td className="p-4 text-center text-emerald-400">✓</td>
              </tr>
              <tr>
                <td className="p-4 text-white">Real-Time Danger Zone Alerts</td>
                <td className="p-4 text-center text-rose-400">✗</td>
                <td className="p-4 text-center text-emerald-400">✓</td>
              </tr>
              <tr>
                <td className="p-4 text-white">One-Touch Emergency SOS Broadcast</td>
                <td className="p-4 text-center text-rose-400">✗</td>
                <td className="p-4 text-center text-emerald-400">✓ (SMS & Live GPS)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 4 Key Pillars Feature Cards */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="font-['Outfit'] font-extrabold text-3xl text-white">
            Core Safety Architecture
          </h2>
          <p className="text-xs text-[#9898B0]">Multi-layered protection built for night travel and daily commutes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1A1A2E] border border-white/10 rounded-3xl p-6 space-y-4 shadow-xl hover:border-[#6C3FC5]/50 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-[#6C3FC5]/30 text-[#00BFA5] flex items-center justify-center font-bold">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-['Outfit'] font-bold text-lg text-white">Safety Weighted Scoring</h3>
            <p className="text-xs text-[#9898B0] leading-relaxed">
              Algorithmic scoring combining streetlight coverage, CCTV density, police proximity, and historical crime index.
            </p>
          </div>

          <div className="bg-[#1A1A2E] border border-white/10 rounded-3xl p-6 space-y-4 shadow-xl hover:border-[#00BFA5]/50 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-[#00BFA5]/20 text-[#00BFA5] flex items-center justify-center font-bold">
              <Radio className="w-6 h-6" />
            </div>
            <h3 className="font-['Outfit'] font-bold text-lg text-white">One-Touch SOS Alert</h3>
            <p className="text-xs text-[#9898B0] leading-relaxed">
              3-second hold emergency button triggers instant SMS dispatches and broadcasts live GPS location to your contacts.
            </p>
          </div>

          <div className="bg-[#1A1A2E] border border-white/10 rounded-3xl p-6 space-y-4 shadow-xl hover:border-[#6C3FC5]/50 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="font-['Outfit'] font-bold text-lg text-white">Interactive Safety Overlays</h3>
            <p className="text-xs text-[#9898B0] leading-relaxed">
              Visual map layers showing crime hotspots, CCTV cameras, police outposts, and poor lighting stretches.
            </p>
          </div>

          <div className="bg-[#1A1A2E] border border-white/10 rounded-3xl p-6 space-y-4 shadow-xl hover:border-[#00BFA5]/50 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-['Outfit'] font-bold text-lg text-white">Community Feedback</h3>
            <p className="text-xs text-[#9898B0] leading-relaxed">
              Verified women travel reviews, star ratings, and safety tags (`#well-lit`, `#cctv-visible`, `#police-nearby`).
            </p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
        <div className="bg-gradient-to-tr from-[#6C3FC5]/40 via-[#1A1A2E] to-[#00BFA5]/30 border border-[#6C3FC5]/50 rounded-3xl p-8 sm:p-12 space-y-6 shadow-2xl relative overflow-hidden">
          <h2 className="font-['Outfit'] font-extrabold text-3xl sm:text-4xl text-white">
            Ready to Navigate With Confidence?
          </h2>
          <p className="text-xs sm:text-sm text-[#9898B0] max-w-xl mx-auto">
            Create your account now to set up your emergency contacts, receive live safety alerts, and access safest path navigation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#6C3FC5] to-[#00BFA5] text-white font-['Outfit'] font-bold text-sm shadow-xl hover:scale-105 transition-all"
            >
              Get Started — Create Account
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#22223B] border border-white/10 text-white font-['Outfit'] font-bold text-sm hover:bg-[#2A2A48] transition-colors"
            >
              Log In
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
