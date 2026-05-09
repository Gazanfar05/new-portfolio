const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;
const publicDir = __dirname;
const history = [];

app.use(express.json());
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});
app.use(express.static(publicDir));

app.get('/', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.get('/api/terminal/history', (req, res) => {
  res.json({ ok: true, history });
});

app.post('/api/terminal', (req, res) => {
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

  if (!message) {
    return res.status(400).json({ ok: false, error: 'Message is required.' });
  }

  const entry = {
    message,
    receivedAt: new Date().toISOString(),
  };

  history.unshift(entry);
  history.splice(20);

  res.json({
    ok: true,
    response: 'TRANSMISSION ACCEPTED :: backend routed',
    entry,
  });
});

app.listen(port, () => {
  console.log(`Portfolio backend terminal listening on http://localhost:${port}`);
});
