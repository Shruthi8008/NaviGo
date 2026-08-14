# 🛡️ SafeRoute — Women Safety Navigation App

SafeRoute is a women-safety-first navigation application built with the full **MERN Stack** (MongoDB, Express, React, Node.js), Leaflet.js, and Socket.IO. SafeRoute ranks routes using real safety signals: street lighting, CCTV coverage, police station proximity, crime history, accident blackspots, traffic density, and community feedback ratings.

---

## 🌟 Key Features

- **3-Route Comparison Engine**:
  - 🛡️ **Safest Route** (Highlighted in Bold Green — Optimized for safety score)
  - ⚡ **Fastest Route** (Blue — Duration optimized)
  - 📍 **Shortest Route** (Amber — Distance optimized)
- **Safety Score Visual Breakdown (0-100)**:
  - 🔦 Lighting (0.20 weight)
  - 📹 CCTV Coverage (0.20 weight)
  - 👮 Police Nearby (0.15 weight)
  - 🚨 Crime History (0.20 weight)
  - ⚠️ Accident Zones (0.10 weight)
  - 🚗 Traffic Level (0.05 weight)
  - ⭐ Community Feedback (0.10 weight)
- **Emergency SOS System**:
  - Floating SOS button with 3-second press-and-hold countdown ring & haptic vibration.
  - Broadcasts live coordinates to emergency contacts via Socket.IO & Twilio SMS.
- **Interactive Map Overlays**:
  - Toggle layers for crime hotspots, CCTV cameras, police outposts, and poor lighting stretches.
- **Admin Command Dashboard**:
  - Live incident verification, safety zone management, weekly incident trend charts.

---

## 🚀 Quick Start (Local Development)

### 1. Backend Setup
```bash
cd server
npm install
npm run seed     # Populate demo safety zones & incidents
npm run dev      # Starts Express server on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev      # Starts React Vite dev server on http://localhost:5173
```

---

## 🐳 Docker Deployment

```bash
docker-compose up --build -d
```
Access the application at `http://localhost`.

---

## 🔑 Tech Stack

- **Frontend**: React 18, Vite, Leaflet.js, Tailwind CSS, Lucide Icons, Socket.IO Client.
- **Backend**: Node.js, Express.js, MongoDB / Mongoose, Redis Cache Manager, Socket.IO.
- **DevOps**: Docker, Docker Compose, Nginx Reverse Proxy, GitHub Actions CI/CD.
