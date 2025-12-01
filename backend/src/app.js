// backend/src/app.js

// smoke test – ensures models load without crashing
require('./models/user.model');
require('./models/emp.model');

const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const path = require('path');

const userRoutes = require('./routes/user.routes');
const empRoutes = require('./routes/emp.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// serve uploaded profile pictures statically
// URL example: http://localhost:8090/uploads/<filename>
app.use(
  '/uploads',
  express.static(path.join(__dirname, '..', 'uploads'))
);

// health check
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'comp3123-assignment1' });
});

// mount routes
app.use('/api/v1/user', userRoutes);
app.use('/api/v1/emp', empRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ status: false, message: 'Not Found' });
});

// central error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ status: false, message: 'Internal Server Error' });
});

module.exports = app;
