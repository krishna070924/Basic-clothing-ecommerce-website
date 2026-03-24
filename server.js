// Express server for a minimal clothing brand demo
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

// Load product catalog from local data file (data.json) so it's easy to inspect/edit
const DATA_PATH = path.join(__dirname, 'data.json');
let products = [];
try {
  const raw = fs.readFileSync(DATA_PATH, 'utf8');
  products = JSON.parse(raw);
} catch (err) {
  console.error('Could not read data.json, falling back to empty catalog', err);
}

// Serve static frontend files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// API: list products, optionally filter by category
// e.g. GET /api/products?category=men
app.get('/api/products', (req, res) => {
  const { category, featured } = req.query;
  let list = products.slice();
  if (category) {
    list = list.filter(p => p.category && p.category.toLowerCase() === category.toLowerCase());
  }
  if (featured === 'true') {
    list = list.filter(p => p.featured);
  }
  res.json(list);
});

// API: single product by id
app.get('/api/products/:id', (req, res) => {
  const p = products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Product not found' });
  res.json(p);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
