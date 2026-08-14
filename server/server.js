const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const connectDB = require('./config/db');
const cacheManager = require('./config/redis');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

// Initialize Socket.IO with CORS
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || '*',
    methods: ['GET', 'POST'],
  },
});

// Attach socket instance to Express app
app.set('io', io);

// Socket.IO Connections & Event Handlers
io.on('connection', (socket) => {
  console.log(`[Socket.IO] Client connected: ${socket.id}`);

  // User joins their personal/emergency room
  socket.on('join:room', (userId) => {
    socket.join(`user:${userId}`);
    console.log(`[Socket.IO] Socket ${socket.id} joined room user:${userId}`);
  });

  // Continuous location update during active SOS / trip navigation
  socket.on('location:update', (data) => {
    const { userId, location } = data;
    io.to(`user:${userId}`).emit('location:stream', { userId, location, timestamp: Date.now() });
    socket.broadcast.emit('sos:location_live', { userId, location, timestamp: Date.now() });
  });

  // SOS Resolution
  socket.on('sos:resolve', (data) => {
    io.emit('sos:resolved', { userId: data.userId, resolvedAt: new Date().toISOString() });
    console.log(`[Socket.IO] SOS resolved for user ${data.userId}`);
  });

  socket.on('disconnect', () => {
    console.log(`[Socket.IO] Client disconnected: ${socket.id}`);
  });
});

// Startup Boot Procedure
const startServer = async () => {
  server.listen(PORT, () => {
    console.log(`
🛡️ SafeRoute Server Running
---------------------------------------
📡 Port:        ${PORT}
🌐 API Base:    http://localhost:${PORT}/api
⚡ Socket.IO:   Ready
🛡️ Mode:        ${process.env.NODE_ENV || 'development'}
---------------------------------------
    `);
  });

  // Connect MongoDB & Redis in background
  connectDB().catch((e) => console.log('[DB] Fallback active'));
  cacheManager.init().catch((e) => console.log('[Redis] Fallback active'));
};

// Graceful Shutdown
const handleShutdown = (signal) => {
  console.log(`\n[Server] ${signal} received. Closing HTTP server gracefully...`);
  server.close(() => {
    console.log('[Server] HTTP server closed.');
    process.exit(0);
  });
};

process.on('SIGTERM', () => handleShutdown('SIGTERM'));
process.on('SIGINT', () => handleShutdown('SIGINT'));

startServer();
