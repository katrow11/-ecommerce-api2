const express = require('express');
const path = require('path');
const ProductManager = require('../managers/ProductManager');

const router = express.Router();
const pm = new ProductManager(path.join(__dirname, '..', 'data', 'products.json'));

 
router.get('/', (req, res) => res.redirect('/home'));

 
router.get('/home', async (req, res) => {
  const products = await pm.getAll();
  res.render('home', { title: 'Home', products });
});

 
router.get('/realtimeproducts', async (req, res) => {
  const products = await pm.getAll();
  res.render('realTimeProducts', { title: 'Real Time Products', products });
});

module.exports = router;
