import React, { useEffect, useState } from 'react';
import { Shield, AlertTriangle, Radio, MapPin, CheckCircle, Plus, BarChart3 } from 'lucide-react';
import { adminService } from '../services/adminService';
import api from '../services/api';

export default function SafetyDashboard() {
  const [stats, setStats] = useState({
    totalIncidentsThisWeek: 0,
    pendingVerificationCount: 0,
    activeSosAlerts: 0,
    topReportedArea: 'No active hotspot reported',
    weeklyIncidentTrend: [],
  });

  const [incidents, setIncidents] = useState([]);
  const [selectedIncidents, setSelectedIncidents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      const [statsRes, incidentsRes] = await Promise.all([
        adminService.getDashboardStats(),
        api.get('/incidents'),
      ]);

      if (statsRes && statsRes.data) {
        setStats(statsRes.data);
      }
      if (incidentsRes && incidentsRes.data && incidentsRes.data.data) {
        setIncidents(incidentsRes.data.data);
      }
    } catch (err) {
      console.warn('[SafetyDashboard Warning]', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const toggleSelectAll = () => {
    if (selectedIncidents.length === incidents.length) {
      setSelectedIncidents([]);
    } else {
      setSelectedIncidents(incidents.map((i) => i._id || i.id));
    }
  };

  const toggleSelectOne = (id) => {
    if (selectedIncidents.includes(id)) {
      setSelectedIncidents(selectedIncidents.filter((i) => i !== id));
    } else {
      setSelectedIncidents([...selectedIncidents, id]);
    }
  };

  const handleBulkVerify = async () => {
    try {
      await adminService.verifyIncidentsBulk(selectedIncidents, 'verified');
      setSelectedIncidents([]);
      fetchDashboardData();
      alert('Selected incidents verified successfully!');
    } catch (err) {
      alert('Failed to verify incidents');
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8 animate-fade-in">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="font-['Outfit'] font-extrabold text-2xl md:text-3xl text-white flex items-center gap-2">
            <Shield className="w-8 h-8 text-[#6C3FC5]" />
            <span>Safety Admin Command Center</span>
          </h1>
          <p className="text-xs text-[#9898B0] mt-1">
            Real-time incident monitoring, safety zone dispatch, and community moderation
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => alert('Add Zone Polygon Tool Triggered')}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#6C3FC5] to-[#00BFA5] text-white text-xs font-bold shadow-lg flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Safety Zone</span>
          </button>
        </div>
      </div>

      {/* 4 Stats Cards Row (Dynamic DB values) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#1A1A2E] border border-white/10 rounded-2xl p-5 space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-[#9898B0]">
            <span className="text-xs font-semibold uppercase tracking-wider">Incidents This Week</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="font-['Outfit'] font-extrabold text-3xl text-white">
            {stats.totalIncidentsThisWeek}
          </div>
          <p className="text-[10px] text-emerald-400">Live database metrics</p>
        </div>

        <div className="bg-[#1A1A2E] border border-white/10 rounded-2xl p-5 space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-[#9898B0]">
            <span className="text-xs font-semibold uppercase tracking-wider">Pending Verification</span>
            <CheckCircle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="font-['Outfit'] font-extrabold text-3xl text-rose-400">
            {stats.pendingVerificationCount}
          </div>
          <p className="text-[10px] text-rose-300">Requires moderator action</p>
        </div>

        <div className="bg-[#1A1A2E] border border-white/10 rounded-2xl p-5 space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-[#9898B0]">
            <span className="text-xs font-semibold uppercase tracking-wider">Active SOS Alerts</span>
            <Radio className="w-4 h-4 text-rose-500 animate-pulse" />
          </div>
          <div className="font-['Outfit'] font-extrabold text-3xl text-rose-500">
            {stats.activeSosAlerts}
          </div>
          <p className="text-[10px] text-[#9898B0]">Dispatched to emergency desk</p>
        </div>

        <div className="bg-[#1A1A2E] border border-white/10 rounded-2xl p-5 space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-[#9898B0]">
            <span className="text-xs font-semibold uppercase tracking-wider">Top Reported Area</span>
            <MapPin className="w-4 h-4 text-[#00BFA5]" />
          </div>
          <div className="font-['Outfit'] font-bold text-sm text-[#00BFA5] truncate">
            {stats.topReportedArea}
          </div>
          <p className="text-[10px] text-[#9898B0]">High patrol priority zone</p>
        </div>
      </div>

      {/* Weekly Incident Trend Bar Chart (Dynamic DB trend) */}
      <div className="bg-[#1A1A2E] border border-white/10 rounded-3xl p-6 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="font-['Outfit'] font-bold text-lg text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#00BFA5]" />
            <span>Weekly Incident Trends</span>
          </h3>
          <span className="text-xs text-[#9898B0]">Last 7 Days</span>
        </div>

        <div className="h-36 flex items-end justify-between gap-3 pt-6 px-4 border-b border-white/10">
          {stats.weeklyIncidentTrend && stats.weeklyIncidentTrend.length > 0 ? (
            stats.weeklyIncidentTrend.map((item) => {
              const maxVal = Math.max(...stats.weeklyIncidentTrend.map((t) => t.count), 1);
              const heightPercent = Math.max((item.count / maxVal) * 100, 4);
              return (
                <div key={item.day} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[10px] font-bold text-[#00BFA5] opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.count}
                  </span>
                  <div
                    className="w-full max-w-[36px] bg-gradient-to-t from-[#6C3FC5] to-[#00BFA5] rounded-t-lg transition-all hover:brightness-125"
                    style={{ height: `${heightPercent}%` }}
                  ></div>
                  <span className="text-xs font-semibold text-[#9898B0]">{item.day}</span>
                </div>
              );
            })
          ) : (
            <div className="w-full text-center text-xs text-[#9898B0] py-8">
              No incident trends recorded for this week
            </div>
          )}
        </div>
      </div>

      {/* Incident Verification Table (Dynamic DB Records) */}
      <div className="bg-[#1A1A2E] border border-white/10 rounded-3xl p-6 space-y-4 shadow-2xl overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <h3 className="font-['Outfit'] font-bold text-lg text-white">
            User Reported Incidents Log
          </h3>

          {selectedIncidents.length > 0 && (
            <button
              onClick={handleBulkVerify}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
            >
              Verify Selected ({selectedIncidents.length})
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          {incidents && incidents.length > 0 ? (
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[#9898B0] uppercase tracking-wider font-bold">
                  <th className="p-3">
                    <input
                      type="checkbox"
                      checked={selectedIncidents.length === incidents.length}
                      onChange={toggleSelectAll}
                      className="accent-[#6C3FC5]"
                    />
                  </th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Severity</th>
                  <th className="p-3">Reporter</th>
                  <th className="p-3">Time</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {incidents.map((inc) => {
                  const incId = inc._id || inc.id;
                  return (
                    <tr key={incId} className="hover:bg-[#22223B]/60 transition-colors">
                      <td className="p-3">
                        <input
                          type="checkbox"
                          checked={selectedIncidents.includes(incId)}
                          onChange={() => toggleSelectOne(incId)}
                          className="accent-[#6C3FC5]"
                        />
                      </td>
                      <td className="p-3 font-bold text-white capitalize">{(inc.type || 'other').replace('_', ' ')}</td>
                      <td className="p-3 text-gray-300">{inc.address || inc.location || 'N/A'}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            inc.severity === 'high' || inc.severity === 'critical'
                              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                              : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          }`}
                        >
                          {(inc.severity || 'medium').toUpperCase()}
                        </span>
                      </td>
                      <td className="p-3 text-gray-300">{inc.reporter || inc.user?.name || 'Verified Traveler'}</td>
                      <td className="p-3 text-[#9898B0]">
                        {inc.occurredAt || inc.createdAt ? new Date(inc.occurredAt || inc.createdAt).toLocaleDateString() : 'Recent'}
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            inc.status === 'verified'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-yellow-500/20 text-yellow-300'
                          }`}
                        >
                          {(inc.status || 'pending').toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center text-xs text-[#9898B0]">
              No user incidents logged in database yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
