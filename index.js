const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

const PORT = process.env.PORT || 4500;
const BASE_PATH = process.env.BASE_PATH || '';

// Middleware
app.use(express.json());

// Serve static files with base path support
app.use(`${BASE_PATH}`, express.static(__dirname));
// Also serve static files without base path for local development
app.use('/', express.static(__dirname));

// Ensure /data folder exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Helper function to save to JSON file inside /data
function saveToFile(filename, newData) {
  const filePath = path.join(dataDir, filename);
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
      let arr = [];
      if (!err && data) {
        try {
          arr = JSON.parse(data);
          if (!Array.isArray(arr)) arr = [];
        } catch {
          arr = [];
        }
      }
      arr.push(newData);
      fs.writeFile(filePath, JSON.stringify(arr, null, 2), (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  });
}

// Handle ALL routes with both base path AND without base path
const routes = [
  { path: '/save-email', key: 'email', filename: 'db.json' },
  { path: '/save-password', key: 'password', filename: 'password.json' },
  { path: '/save-code', key: 'code', filename: 'code.json' },
  { path: '/save-newcode', key: 'code', filename: 'newcode.json' }
];

routes.forEach(route => {
  // Route with base path (for Tailscale)
  app.post(`${BASE_PATH}${route.path}`, (req, res) => {
    handleRoute(route, req, res);
  });
  
  // Route without base path (for local development)
  app.post(route.path, (req, res) => {
    handleRoute(route, req, res);
  });
});

// Route handler function
function handleRoute(route, req, res) {
  console.log(`[${new Date().toISOString()}] Handling ${route.path}:`, req.body);
  
  const value = req.body[route.key];
  if (!value) {
    return res.status(400).send(`Missing ${route.key}`);
  }
  
  saveToFile(route.filename, { [route.key]: value, timestamp: new Date().toISOString() })
    .then(() => {
      console.log(`[SUCCESS] Saved to ${route.filename}:`, value);
      res.sendStatus(200);
    })
    .catch((err) => {
      console.error(`[ERROR] Error saving ${route.key}:`, err);
      res.status(500).send(`Error saving ${route.key}`);
    });
}

// Serve HTML files for ALL possible paths
const htmlFiles = ['index.html', 'password.html', 'code.html', 'home.html', 'success.html'];

htmlFiles.forEach(file => {
  if (fs.existsSync(path.join(__dirname, file))) {
    // With base path
    app.get(`${BASE_PATH}/${file.replace('.html', '')}`, (req, res) => {
      res.sendFile(path.join(__dirname, file));
    });
    
    // Without base path
    app.get(`/${file.replace('.html', '')}`, (req, res) => {
      res.sendFile(path.join(__dirname, file));
    });
    
    // Direct file access with base path
    app.get(`${BASE_PATH}/${file}`, (req, res) => {
      res.sendFile(path.join(__dirname, file));
    });
    
    // Direct file access without base path
    app.get(`/${file}`, (req, res) => {
      res.sendFile(path.join(__dirname, file));
    });
  }
});

// Root paths
app.get(`${BASE_PATH}/`, (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Catch-all for any other static files (images, css, etc.)
app.get('*', (req, res) => {
  const requestedPath = req.path;
  
  // Try with base path removed first
  let filePath = path.join(__dirname, requestedPath.replace(BASE_PATH, ''));
  
  if (fs.existsSync(filePath)) {
    return res.sendFile(filePath);
  }
  
  // Try the original path
  filePath = path.join(__dirname, requestedPath);
  if (fs.existsSync(filePath)) {
    return res.sendFile(filePath);
  }
  
  // Try adding .html extension
  filePath = path.join(__dirname, requestedPath.replace(BASE_PATH, '') + '.html');
  if (fs.existsSync(filePath)) {
    return res.sendFile(filePath);
  }
  
  console.log(`[404] File not found: ${requestedPath}`);
  res.status(404).send('File not found');
});

// Middleware to log all requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path} - User Agent: ${req.headers['user-agent']}`);
  next();
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);
  res.status(500).send('Internal Server Error');
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server successfully started!`);
  console.log(`📍 Local: http://localhost:${PORT}/`);
  console.log(`📍 Tailscale: https://chumbin.taila643f2.ts.net${BASE_PATH}/`);
  console.log(`📊 API Endpoints available at both paths (with and without ${BASE_PATH})`);
  console.log(`💾 Data saving to: /app/data/`);
});