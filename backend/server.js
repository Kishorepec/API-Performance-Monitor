
// server.js
const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const apiRoutes = require('./routes/apiRoutes');

const runMonitorJob = require('./cron/monitorApis');
runMonitorJob();
const path = require('path');




// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api', apiRoutes);

// Serve static frontend
app.use(express.static(path.join(__dirname, '../frontend/build')));


// Default route
app.get('/', (req, res) => {
  res.send('API Performance Monitor is running!');
});

// React routing fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'));
});


// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});


