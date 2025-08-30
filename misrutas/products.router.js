const express = require('express');
const router = express.Router();

const ProductManager = require('../managers/ProductManager');
const manager = new ProductManager('products.json');

 
router.get('/', async (req, res) => {
  const products = await manager.getProducts();
  res.json(products);
});

 
router.get('/:pid', async (req, res) => {
  const product = await manager.getProductById(req.params.pid);
  product ? res.json(product) : res.status(404).json({ error: 'Producto no encontrado' });
});

 
router.post('/', async (req, res) => {
  const nuevo = await manager.addProduct(req.body);

 
  req.app.get('io').emit('products:update', await manager.getProducts());

  res.status(201).json(nuevo);
});

 
router.put('/:pid', async (req, res) => {
  const actualizado = await manager.updateProduct(req.params.pid, req.body);

  if (!actualizado) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  
  req.app.get('io').emit('products:update', await manager.getProducts());

  res.json(actualizado);
});

 
router.delete('/:pid', async (req, res) => {
  const eliminado = await manager.deleteProduct(req.params.pid);

  if (!eliminado) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

 
  req.app.get('io').emit('products:update', await manager.getProducts());

  res.json({ status: 'deleted' });
});

module.exports = router;
