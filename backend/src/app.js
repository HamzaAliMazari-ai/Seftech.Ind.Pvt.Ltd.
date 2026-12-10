const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const env = require('./config/env');
const { uploadDir } = require('./config/upload');
const authRoutes = require('./routes/authRoutes');
const publicRoutes = require('./routes/publicRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { getSitemapXml } = require('./controllers/publicController');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

app.use(
  cors({
    origin: env.corsOrigin.split(',').map((s) => s.trim()),
    credentials: true,
  })
);

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/uploads', express.static(uploadDir));

app.get('/', (_req, res) => {
  res.json({
    service: 'SEFTECH India Pvt. Ltd. REST API',
    status: 'ok',
    endpoints: {
      health: '/api/health',
      bootstrap: '/api/public/bootstrap',
      projects: '/api/public/projects',
      services: '/api/public/services',
    },
    frontendHint: 'Open the React website at http://localhost:5173 (or http://localhost:5174)',
  });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'seftech-api', timestamp: new Date().toISOString() });
});

app.get('/sitemap.xml', getSitemapXml);
app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/admin', adminRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.use(errorHandler);

module.exports = app;
