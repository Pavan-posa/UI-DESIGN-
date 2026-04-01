const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {

  let cleanUrl = req.url.split('?')[0];

  let filePath = path.join(__dirname, cleanUrl === '/' ? 'page.html' : cleanUrl);
  
  console.log('Requested:', req.url);
  console.log('File path:', filePath);
  
  const ext = path.extname(filePath);
  let contentType = 'text/html';
  
  if (ext === '.css') contentType = 'text/css';
  if (ext === '.js') contentType = 'application/javascript';
  if (ext === '.json') contentType = 'application/json';
  
  fs.readFile(filePath, (err, data) => {
    if (err) {
      console.error('Error reading file:', err);
      res.writeHead(404, { 'Content-Type': 'text/html; charset=UTF-8' });
      res.end('<h1>404 - File Not Found</h1>');
      return;
    }
    
    res.writeHead(200, { 'Content-Type': contentType + '; charset=UTF-8' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});