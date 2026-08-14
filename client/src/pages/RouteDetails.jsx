import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Shield, ArrowLeft, Navigation, MapPin } from 'lucide-react';

export default function RouteDetails() {
  const { routeId } = useParams();

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-6 animate-fade-in">
      <Link
        to="/"
        className="inline-flex items-center space-x-1.5 text-xs text-[#9898B0] hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Navigation Map</span>
      </Link>

      <div className="bg-[#1A1A2E] border border-white/10 rounded-3xl p-6 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h1 className="font-['Outfit'] font-bold text-2xl text-white flex items-center gap-2">
            <Shield className="w-6 h-6 text-[#00BFA5]" />
            <span>Route Details #{routeId || 'r_1'}</span>
          </h1>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
            🛡️ Score: 89 / 100
          </span>
        </div>

        <p className="text-xs text-[#9898B0]">
          Safest path calculated using streetlights, CCTV cameras, police station proximity, and community ratings.
        </p>
      </div>
    </div>
  );
}
