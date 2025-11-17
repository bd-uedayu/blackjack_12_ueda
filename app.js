const http = require('http');
const url = require('url');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  
  // Parse the URL to get query parameters
  const parsedUrl = url.parse(req.url, true);
  const name = parsedUrl.query.name;
  
  // Customize the greeting based on the name parameter
  if (name) {
    res.end(`Hello ${name}!\n`);
  } else {
    res.end('Hello World!\nTip: Add ?name=YourName to the URL to customize the greeting!\n');
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
  console.log(`Try: http://${hostname}:${port}/?name=YourName`);
});