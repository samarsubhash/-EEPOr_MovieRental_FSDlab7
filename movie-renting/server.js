const http = require('http');
const url = require('url');

// Sample movie data
const movies = [
  { id: 1, title: 'Inception', genre: 'Sci-Fi', price: 3.99 },
  { id: 2, title: 'Titanic', genre: 'Romance', price: 2.99 },
  { id: 3, title: 'Interstellar', genre: 'Sci-Fi', price: 4.99 },
  { id: 4, title: 'The Notebook', genre: 'Romance', price: 1.99 },
  { id: 5, title: 'Avengers', genre: 'Action', price: 3.49 },
  { id: 6, title: 'John Wick', genre: 'Action', price: 3.99 },
];

// Create REST API server
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  if (parsedUrl.pathname === '/api/movies') {
    let filtered = movies;
    const { genre, price } = parsedUrl.query;

    if (genre) {
      filtered = filtered.filter(m => m.genre.toLowerCase() === genre.toLowerCase());
    }
    if (price) {
      filtered = filtered.filter(m => m.price <= parseFloat(price));
    }

    res.writeHead(200);
    res.end(JSON.stringify(filtered));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ message: 'Not Found' }));
  }
});

// Start server
server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
