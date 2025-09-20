const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const session = require('express-session');

const dashboardRoutes = require('./routes/dashboard');
const vipRoutes = require('./routes/vip');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({ secret: 'chowcini_secret', resave: false, saveUninitialized: true }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/dashboard', dashboardRoutes);
app.use('/vip', vipRoutes);
app.use('/admin', adminRoutes);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Database init
const db = new sqlite3.Database(path.join(__dirname, 'db', 'chowcini.db'), (err) => {
  if (err) console.error(err.message);
  else console.log('Connected to the SQLite database.');
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
