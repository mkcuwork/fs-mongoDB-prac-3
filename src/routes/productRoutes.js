const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.post('/seed', productController.insertSampleProducts);
router.get('/', productController.getAllProducts);
router.get('/category/:category', productController.getProductsByCategory);
router.get('/variants', productController.getProductVariants);

module.exports = router;
