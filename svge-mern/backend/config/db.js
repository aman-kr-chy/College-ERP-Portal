const mongoose = require('mongoose');

const buildUri = () => {
  let uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bihms-db';
  uri = uri.trim();

  // Auto-fix if the user accidentally removed mongodb+srv:// from the Vercel Environment Variables
  if (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://')) {
    uri = 'mongodb+srv://' + uri;
  }

  // Auto-encode password if it contains unescaped special characters like @, #, etc.
  try {
    const match = uri.match(/(mongodb(?:\+srv)?:\/\/[^:]+:)(.*)(@[^@]+\.mongodb\.net.*)$/);
    if (match) {
      let password = match[2];
      // If the password contains unescaped special characters, encode it
      if (password.includes('@') || password.includes('#') || password.includes('!') || password.includes('$') || password.includes('%') || password.includes('^') || password.includes('&') || password.includes('*') || password.includes('(') || password.includes(')')) {
          // Check if it's already encoded (contains % followed by 2 hex digits)
          if (!/%[0-9A-Fa-f]{2}/.test(password)) {
              uri = match[1] + encodeURIComponent(password) + match[3];
          }
      }
    }
  } catch (e) {
    console.error('Auto-encode failed', e);
  }

  return uri;
};

// Cached so concurrent callers share one connection attempt instead of
// opening a new pool each time. Reset on failure so the next request retries.
let connectionPromise = null;

const connectDB = () => {
  if (connectionPromise) return connectionPromise;

  connectionPromise = mongoose
    .connect(buildUri(), {
      // Each cluster worker gets its own pool, so keep it small. Atlas M0
      // allows 500 connections total across every worker and every developer.
      maxPoolSize: Number(process.env.MONGO_POOL_SIZE) || 10,
      serverSelectionTimeoutMS: 30000,
    })
    .then((conn) => {
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      global.DB_ERROR = null;
      return conn;
    })
    .catch((error) => {
      console.error(`MongoDB connection error: ${error.message}`);
      global.DB_ERROR = error.message;
      connectionPromise = null;
      throw error;
    });

  return connectionPromise;
};

module.exports = connectDB;
