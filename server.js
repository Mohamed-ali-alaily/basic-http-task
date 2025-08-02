const http = require('http');
const { StringDecoder } = require('string_decoder');
const decoder = new StringDecoder('utf-8');

const server = http.createServer((req, res) => {
  const { method, url } = req;
  res.setHeader('Content-Type', 'application/json');

  if (method === 'GET' && url === '/welcome') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: 'Welcome to the basic HTTP server!' }));
  } else if (method === 'POST' && url === '/data') {
    let body = '';
    req.on('data', chunk => {
      body += decoder.write(chunk);
    });
    req.on('end', () => {
      body += decoder.end();
      try {
        const data = JSON.parse(body);
        const { name, age } = data;
        if (name && age) {
          res.writeHead(200);
          res.end(JSON.stringify({ message: `Hello ${name}, your age is ${age}` }));
        } else {
          res.writeHead(400);
          res.end(JSON.stringify({ error: 'Missing name or age in the request body' }));
        }
      } catch (err) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Invalid JSON format' }));
      }
    });
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
