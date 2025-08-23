const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// Helper function to save to JSON file
function saveToFile(filename, newData) {
  const filePath = path.join(__dirname, filename);
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
      let arr = [];
      if (!err && data) {
        try {
          arr = JSON.parse(data);
          if (!Array.isArray(arr)) arr = [];
        } catch (e) {
          arr = [];
        }
      }
      arr.push(newData);
      fs.writeFile(filePath, JSON.stringify(arr, null, 2), err => {
        if (err) reject(err);
        else resolve();
      });
    });
  });
}

// Routes
app.post('/save-email', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).send('Missing email');
  saveToFile('db.json', { email, timestamp: new Date().toISOString() })
    .then(() => res.sendStatus(200))
    .catch(() => res.status(500).send('Error saving email'));
});

app.post('/save-password', (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).send('Missing password');
  saveToFile('password.json', { password, timestamp: new Date().toISOString() })
    .then(() => res.sendStatus(200))
    .catch(() => res.status(500).send('Error saving password'));
});

app.post('/save-code', (req, res) => {
  const { code } = req.body;
  if (!code) return res.status(400).send('Missing code');
  saveToFile('code.json', { code, timestamp: new Date().toISOString() })
    .then(() => res.sendStatus(200))
    .catch(() => res.status(500).send('Error saving code'));
});

app.post('/save-newcode', (req, res) => {
  const { code } = req.body;
  console.log('[save-newcode] request body:', req.body);
  if (!code) return res.status(400).send('Missing code');
  saveToFile('newcode.json', { code, timestamp: new Date().toISOString() })
    .then(() => {
      console.log('[save-newcode] saved to newcode.json:', code);
      res.sendStatus(200);
    })
    .catch((err) => {
      console.error('[save-newcode] Error saving new code:', err);
      res.status(500).send('Error saving new code');
    });
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);

  // Log routes safely
  if (app._router && app._router.stack) {
    console.log('\n📋 Registered routes:');
    app._router.stack.forEach(mw => {
      if (mw.route && mw.route.path) {
        const method = Object.keys(mw.route.methods)[0].toUpperCase();
        console.log(`${method} ${mw.route.path}`);
      }
    });
  }
});
// Add to index.js server to log user agents
app.use((req, res, next) => {
  console.log(`User Agent: ${req.headers['user-agent']}`);
  next();
});
