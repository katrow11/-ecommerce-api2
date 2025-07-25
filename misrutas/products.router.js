const express = require('express');
const router = express.Router();

const ProductManager = require('../managers/ProductManager');
const manager = new ProductManager('products.json');

// GET / - Obtener todos los productos
router.get('/', async (req, res) => {
  const products = await manager.getProducts();
  res.json(products);
});

// GET /:pid - Obtener producto por ID
router.get('/:pid', async (req, res) => {
  const product = await manager.getProductById(req.params.pid);
  product ? res.json(product) : res.status(404).json({ error: 'Producto no encontrado' });
});

// POST / - Crear nuevo producto
router.post('/', async (req, res) => {
  const nuevo = await manager.addProduct(req.body);
  res.status(201).json(nuevo);
});

// PUT /:pid - Actualizar producto
router.put('/:pid', async (req, res) => {
  const actualizado = await manager.updateProduct(req.params.pid, req.body);
  actualizado ? res.json(actualizado) : res.status(404).json({ error: 'Producto no encontrado' });
});

// DELETE /:pid - Eliminar producto
router.delete('/:pid', async (req, res) => {
  await manager.deleteProduct(req.params.pid);
  res.sendStatus(204);
});

module.exports = router;
