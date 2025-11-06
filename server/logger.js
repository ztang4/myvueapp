const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
// enable simple CORS headers so browser clients can POST from a different origin
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept');
  // handle preflight
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(express.json());

const logDir = path.join(__dirname, '..', 'logs');
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, { recursive: true });
const logFile = path.join(logDir, 'app.log');

app.post('/log', (req, res) => {
  const now = new Date().toISOString();
  const payload = { time: now, body: req.body };
  const line = JSON.stringify(payload) + '\n';
  console.log('LOG start');
  // write to console (terminal)
  console.log('LOG:', payload);

  // append to log file
  fs.appendFile(logFile, line, (err) => {
    if (err) {
      console.error('Failed to write log:', err);
      return res.status(500).json({ status: 'error' });
    }
    res.json({ status: 'ok' });
  });
});

const port = process.env.LOGGER_PORT || 4000;
app.listen(port, () => {
  console.log(`Logger server listening on http://localhost:${port}`);
  console.log(`Writing logs to ${logFile}`);
});
