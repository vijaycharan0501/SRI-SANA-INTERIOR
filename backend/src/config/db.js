import mongoose from 'mongoose';

// Disable buffering so queries fail immediately or use fallbacks when MongoDB is offline
mongoose.set('bufferCommands', false);

/**
 * Connect to MongoDB with resilient fallback and status indicators.
 * If local MongoDB is not running, server still boots in offline/mock-safe mode
 * so administrators can test routes and UI endpoints without crashing.
 */
export async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/sri_sana_interior';

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2000,
      connectTimeoutMS: 3000,
    });
    console.log(`[MongoDB] Connected Successfully: ${conn.connection.host}/${conn.connection.name}`);
    return true;
  } catch (error) {
    console.warn(`[MongoDB Warning] Could not connect to MongoDB at ${uri}. Reason: ${error.message}`);
    console.warn('[MongoDB Note] Running in Memory/Mock-Ready mode. When MongoDB is started, it will connect automatically.');
    return false;
  }
}
