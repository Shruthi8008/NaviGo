import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, MapPin, MessageSquare, ShieldAlert, LayoutDashboard, User, Fuel } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSOSContext } from '../../context/SOSContext';

export default function Navbar() {
  const location = useLocation();
  const { user } = useAuth();
  const { isSosActive } = useSOSContext();

  const navItems = [
    { label: 'Navigation Map', path: '/map', icon: MapPin },
    { label: 'Community Reviews', path: '/feedback', icon: MessageSquare },
    { label: 'Safety Dashboard', path: '/admin/safety', icon: LayoutDashboard },
    { label: 'Gas Stations', path: '/petrol', icon: Fuel },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#6C3FC5] to-[#00BFA5] flex items-center justify-center shadow-lg shadow-[#6C3FC5]/30 group-hover:scale-105 transition-transform">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="font-['Outfit'] font-bold text-xl tracking-tight text-white flex items-center gap-1.5">
              NaviGo <span className="text-xs px-2 py-0.5 rounded-full bg-[#00BFA5]/20 text-[#00BFA5] font-mono">v1.0</span>
            </span>
            <p className="text-[10px] text-[#9898B0] -mt-1 hidden sm:block">Women Safety Navigation</p>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#6C3FC5] text-white shadow-md shadow-[#6C3FC5]/30'
                    : 'text-[#9898B0] hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Auth Buttons & Profile */}
        <div className="flex items-center space-x-2">
          {isSosActive && (
            <div className="flex items-center space-x-1.5 bg-rose-500/20 border border-rose-500/50 text-rose-400 px-3 py-1.5 rounded-full text-xs font-bold animate-pulse">
              <ShieldAlert className="w-4 h-4" />
              <span className="hidden sm:inline">SOS ACTIVE</span>
            </div>
          )}

          {user ? (
            <Link
              to="/profile"
              className="flex items-center space-x-2 bg-[#22223B] hover:bg-[#2A2A48] border border-white/10 px-3.5 py-1.5 rounded-xl transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#6C3FC5] to-[#00BFA5] text-white flex items-center justify-center font-bold text-xs">
                {user.name ? user.name.charAt(0) : 'U'}
              </div>
              <span className="text-xs font-semibold hidden sm:inline">{user.name.split(' ')[0]}</span>
            </Link>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                to="/login"
                className="px-3.5 py-1.5 rounded-xl bg-[#22223B] hover:bg-[#2A2A48] border border-white/10 text-xs font-bold text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#6C3FC5] to-[#00BFA5] text-xs font-bold text-white shadow-lg shadow-[#6C3FC5]/30 hover:opacity-95 transition-opacity"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Quick Navigation Bar */}
      <div className="flex md:hidden items-center justify-around w-full mt-2 pt-2 border-t border-white/10 text-xs">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-1 px-2 py-1 rounded-lg transition-all ${
                isActive ? 'bg-[#6C3FC5] text-white font-bold' : 'text-[#9898B0] hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="text-[11px]">{item.label.split(' ')[0]}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
}
