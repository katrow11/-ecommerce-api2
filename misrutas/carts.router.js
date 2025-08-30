const express = require('express');
const router = express.Router();

const CartManager = require('../managers/CartManager');
const manager = new CartManager('carts.json');
 
 
router.post('/', async (req, res) => {
  const nuevoCarrito = await manager.createCart();
  res.status(201).json(nuevoCarrito);
});

 
router.get('/:cid', async (req, res) => {
  const carrito = await manager.getCartById(req.params.cid);
  if (carrito) {
    res.json(carrito);
  } else {
    res.status(404).json({ error: 'Carrito no encontrado' });
  }
});

 
router.post('/:cid/product/:pid', async (req, res) => {
  const actualizado = await manager.addProductToCart(req.params.cid, req.params.pid);
  if (actualizado) {
    res.json(actualizado);
  } else {
    res.status(404).json({ error: 'No se pudo agregar el producto' });
  }
});

module.exports = router;
