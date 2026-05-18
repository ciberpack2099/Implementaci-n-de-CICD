const express = require('express');
const cors = require('cors');
const { crearProducto, listarProductos } = require('./inventoryService');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/products', (req, res) => {
  const items = listarProductos();
  res.json({ data: items });
});

app.post('/api/products', (req, res) => {
  try {
    const nuevo = crearProducto(req.body);
    res.status(201).json({ data: nuevo });
  } catch (err) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: err.message });
  }
});

module.exports = app;