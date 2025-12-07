const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');

const authRoutes = require('./routes/auth.routes');
const reportsRoutes = require('./routes/reports.routes');
const tanggapanRoutes = require('./routes/tanggapan.routes');

const app = express();
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(rateLimit({ windowMs: 1*60*1000, max: 200 }));

// serve frontend (static)
app.use('/pages', express.static(path.join(__dirname, '../../frontend')));

// API
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/tanggapan', tanggapanRoutes);

// basic health
app.get('/api/health', (req,res) => res.json({ ok: true }));

// error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

module.exports = app;
