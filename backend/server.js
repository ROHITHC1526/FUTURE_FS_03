const dotenv = require('dotenv');
const path = require('path');

// Load env vars FIRST
dotenv.config({ path: path.join(__dirname, '.env') });

const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

// ─── Connect to Database & Start Server ──────────
const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`\n🏋️ ════════════════════════════════════════`);
      console.log(`   TITAN FITNESS API Server`);
      console.log(`   ────────────────────────────────────────`);
      console.log(`   🌐 Port:        ${PORT}`);
      console.log(`   📦 Environment: ${process.env.NODE_ENV}`);
      console.log(`   🔗 API:         http://localhost:${PORT}/api`);
      console.log(`   💚 Health:      http://localhost:${PORT}/api/health`);
      console.log(`🏋️ ════════════════════════════════════════\n`);
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (err) => {
      console.error(`❌ Unhandled Rejection: ${err.message}`);
      server.close(() => process.exit(1));
    });

    // Handle uncaught exceptions
    process.on('uncaughtException', (err) => {
      console.error(`❌ Uncaught Exception: ${err.message}`);
      server.close(() => process.exit(1));
    });

    // Graceful shutdown
    process.on('SIGTERM', () => {
      console.log('🛑 SIGTERM received. Shutting down gracefully...');
      server.close(() => process.exit(0));
    });

  } catch (error) {
    console.error(`❌ Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

startServer();
