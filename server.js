#!/usr/bin/env node
/**
 * BMWarehouse Local Development Server
 * Run this to test locally without Netlify
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 8080;
const PROJECT_DIR = process.cwd();

// MIME types for proper content serving
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// Create server
const server = http.createServer((req, res) => {
  let pathname = url.parse(req.url).pathname;
  
  // Handle root path
  if (pathname === '/') {
    pathname = '/index.html';
  }
  
  // Handle /scripts/firebase-config.js mapping
  if (pathname === '/scripts/firebase-config.js') {
    pathname = '/firebase-config.js';
  }
  
  // Handle /styles/ui.css mapping
  if (pathname === '/styles/ui.css') {
    pathname = '/ui.css';
  }
  
  // Security: prevent directory traversal
  const safePath = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, '');
  let filePath = path.join(PROJECT_DIR, safePath);
  
  // Check if file exists
  fs.stat(filePath, (err, stats) => {
    if (err) {
      // 404 - File not found
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>404 - Not Found</title>
          <style>
            body { 
              font-family: -apple-system, BlinkMacSystemFont, sans-serif;
              background: #0a0e27;
              color: #fff;
              display: flex;
              align-items: center;
              justify-content: center;
              min-height: 100vh;
              margin: 0;
            }
            .error-card {
              text-align: center;
              padding: 40px;
              background: #1a2332;
              border-radius: 12px;
              border: 2px solid #00d4ff;
            }
            h1 { color: #00d4ff; }
            a { color: #00ffc8; text-decoration: none; }
          </style>
        </head>
        <body>
          <div class="error-card">
            <h1>404</h1>
            <p>Page not found: ${pathname}</p>
            <a href="/">← Back to Dashboard</a>
          </div>
        </body>
        </html>
      `);
      return;
    }
    
    // Serve the file
    const ext = path.extname(filePath);
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    
    res.writeHead(200, { 
      'Content-Type': contentType,
      'Cache-Control': 'no-cache' // Disable caching for development
    });
    
    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

// Start server
server.listen(PORT, () => {
  console.log('\n🚀 BMWarehouse Local Server Running!\n');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`📁 Serving from: ${PROJECT_DIR}`);
  console.log('\n📋 Available pages:');
  console.log(`   http://localhost:${PORT}/           - Dashboard`);
  console.log(`   http://localhost:${PORT}/login.html - Login`);
  console.log(`   http://localhost:${PORT}/admin.html - Admin Panel`);
  console.log(`   http://localhost:${PORT}/teacher.html - Teacher Dashboard`);
  console.log(`   http://localhost:${PORT}/achievement.html - Achievement Team`);
  console.log(`   http://localhost:${PORT}/parent.html?token=XXX - Parent Portal`);
  console.log('\nPress Ctrl+C to stop the server\n');
});

// Handle server errors
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use!`);
    console.log(`Try: lsof -i :${PORT} to see what's using it`);
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});
