const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;
app.use(express.json());
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} | ${req.method} ${req.url}`);
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

let products = [
  { id: 1, name: 'Laptop', price: 1200 },
  { id: 2, name: 'Phone', price: 800 }
];
app.get('/api/products', (req, res) => {
  res.json(products);
});
app.get('/api/products/:id', (req, res, next) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return next(new Error('Product not found'));
  res.json(product);
});
app.post('/api/products', (req, res) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price required' });
  }

  const newProduct = {
    id: Date.now(),
    name,
    price
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});
app.put('/api/products/:id', (req, res, next) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return next(new Error('Product not found'));

  const { name, price } = req.body;
  if (name) product.name = name;
  if (price) product.price = price;

  res.json(product);
});
app.delete('/api/products/:id', (req, res, next) => {
  const index = products.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) return next(new Error('Product not found'));

  const deleted = products.splice(index, 1);
  res.json(deleted[0]);
});
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
