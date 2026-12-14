const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const compression = require('compression');
const multer = require('multer');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Start connecting immediately so the pool is warm by the time requests arrive.
// The rejection is swallowed here; the /api gate below reports it per-request.
connectDB().catch(() => { });

const app = express();

const path = require('path');

// Vercel terminates TLS upstream; without this the rate limiter buckets every
// visitor under the proxy's IP instead of their own.
app.set('trust proxy', 1);

// Do not advertise the framework.
app.disable('x-powered-by');

// Baseline security headers. Kept hand-rolled to avoid adding a dependency for
// what is, for a JSON API plus PDFs, a short list.
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-site');
  next();
});

// Body parser. The explicit cap stops a single request from pinning memory.
app.use(express.json({ limit: '1mb' }));

// Compression middleware
app.use(compression());

// Serve static uploads with caching
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), { maxAge: '1d' }));

// Enable CORS
const allowedOrigins = [
  process.env.CLIENT_URL,
  // Extra origins, comma-separated, e.g. "https://staging.bihms.in,https://admin.bihms.in"
  ...(process.env.ALLOWED_ORIGINS || '').split(',').map((o) => o.trim()),
  'https://bihms.in',
  'https://www.bihms.in',
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://localhost:5176',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
  'http://127.0.0.1:5175',
  'http://127.0.0.1:5174'
].filter(Boolean); // Filter out undefined if CLIENT_URL is not set

// Only this project's own Vercel deployments, e.g. bihms-bihar-abc123.vercel.app.
// The previous pattern matched EVERY *.vercel.app host, which let any site
// hosted on Vercel call this API from a victim's browser.
const isVercelDeployment = (origin) => /^https:\/\/bihms-bihar[a-z0-9-]*\.vercel\.app$/i.test(origin);

const corsOptions = {
  origin: function (origin, callback) {
    // No origin = same-origin, curl, or server-to-server. Always allowed.
    if (!origin || allowedOrigins.includes(origin) || isVercelDeployment(origin)) {
      return callback(null, true);
    }
    // Reject by omitting the CORS headers, NOT by throwing. Throwing sends the
    // request to the error handler, which returns a 500 with no CORS headers —
    // the browser then reports a generic CORS failure that hides the real cause.
    return callback(null, false);
  },
  credentials: true
};

app.use(cors(corsOptions));
// Answer preflight OPTIONS before any auth or database middleware can reject it.
app.options('*', cors(corsOptions));

// Blanket rate limit. Login has its own, much stricter, limiter in routes/auth.
const rateLimit = require('express-rate-limit');
app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 600,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests. Please slow down.' },
}));

// The public write endpoints need a tighter cap than authenticated traffic:
// they are the ones a bot would hammer to spam inboxes or fill storage.
const publicWriteLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many submissions from this address. Please try again later.' },
});
app.use('/api/contacts', (req, res, next) => (req.method === 'POST' ? publicWriteLimiter(req, res, next) : next()));
app.use('/api/applications', (req, res, next) => (req.method === 'POST' ? publicWriteLimiter(req, res, next) : next()));

// Route files
const auth = require('./routes/auth');
const students = require('./routes/students');
const staff = require('./routes/staff');
const courses = require('./routes/courses');
const departmentRoutes = require('./routes/departments');
const noticeRoutes = require('./routes/notices');
const contactRoutes = require('./routes/contacts');
const attendanceRoutes = require('./routes/attendance');
const feesRoutes = require('./routes/fees');
const applications = require('./routes/applications');
const chatbotRoutes = require('./routes/chatbot');
const analyticsRoutes = require('./routes/analytics');

// Liveness probe. It deliberately reveals only a boolean: the raw driver error
// can contain the cluster host and connection-string fragments, which is a gift
// to an attacker mapping the infrastructure.
app.get('/api/health', (req, res) => {
  res.json({ ok: !global.DB_ERROR, database: global.DB_ERROR ? 'down' : 'up' });
});

// Full diagnostics stay available locally, never in production.
if (process.env.NODE_ENV !== 'production') {
  app.get('/api/dberror', (req, res) => {
    res.json({ error: global.DB_ERROR || 'No connection error recorded' });
  });
}

// Wait for the database before touching any route that queries it. Without this
// the server accepts requests while Mongoose is still connecting, and every query
// sits in the buffer until it fails with "buffering timed out after 10000ms".
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error('Database gate rejected request:', error.message);
    res.status(503).json({ message: 'Service temporarily unavailable. Please try again shortly.' });
  }
});

// Mount routers
app.use('/api/auth', auth);
app.use('/api/students', students);
app.use('/api/staff', staff);
app.use('/api/courses', courses);
app.use('/api/departments', departmentRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/fees', feesRoutes);
app.use('/api/applications', applications);
app.use('/api/chat', chatbotRoutes);
app.use('/api/analytics', analyticsRoutes);

// Handle undefined routes
app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);

  // Upload rejections are the user's problem to fix, so they get a real message.
  if (err instanceof multer.MulterError || /Unsupported file type/.test(err.message || '')) {
    return res.status(400).json({ message: err.message });
  }

  // Everything else: stack traces and driver messages stay server-side.
  res.status(500).json({ message: 'Server Error' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port:  ${PORT}`);
  console.log('Environment variables loaded successfully');
});

module.exports = app;
// Trigger restart
