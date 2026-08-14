import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { RouteProvider } from './context/RouteContext';
import { SOSProvider } from './context/SOSContext';

import Navbar from './components/UI/Navbar';
import Home from './pages/Home';
import LandingPage from './pages/LandingPage';
import RouteDetails from './pages/RouteDetails';
import Profile from './pages/Profile';
import SafetyDashboard from './pages/SafetyDashboard';
import FeedbackPage from './pages/FeedbackPage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import PetrolBunks from './pages/PetrolBunks';

import './styles/globals.css';
import './styles/map.css';
import './styles/components.css';

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={user ? <Home /> : <LandingPage />} />
      <Route path="/map" element={<Home />} />
      <Route path="/route/:routeId" element={<RouteDetails />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/feedback" element={<FeedbackPage />} />
      <Route path="/admin/safety" element={<SafetyDashboard />} />
      <Route path="/petrol" element={<PetrolBunks />} />
      <Route path="/login" element={user ? <Navigate to="/" /> : <LoginPage />} />
      <Route path="/register" element={user ? <Navigate to="/" /> : <RegisterPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <RouteProvider>
        <SOSProvider>
          <BrowserRouter>
            <div className="min-h-screen bg-[#0F0F1A] text-[#E8E8F0] flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
              <Navbar />
              <main className="flex-1 relative">
                <AppRoutes />
              </main>
            </div>
          </BrowserRouter>
        </SOSProvider>
      </RouteProvider>
    </AuthProvider>
  );
}
