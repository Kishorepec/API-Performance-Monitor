// flaky-api.js
const express = require('express');
const app = express();
const PORT = 3001;

app.get('/unstable', (req, res) => {
  const random = Math.random(); // value between 0 and 1
  const delay = Math.floor(Math.random() * 2000); // up to 2s delay

  setTimeout(() => {
    if (random < 0.5) {
      res.status(200).json({ message: '✅ Success!' });
    } else {
      res.status(500).json({ message: '❌ Internal Server Error' });
    }
  }, delay);
});

app.listen(PORT, () => {
  console.log(`🚨 Flaky API running at http://localhost:${PORT}/unstable`);
});
