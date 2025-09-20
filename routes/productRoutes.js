const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Định nghĩa các route cho Sản phẩm
router.get('/', productController.getProducts);
router.get('/new', productController.newProductForm);
router.post('/new', productController.createProduct);
router.get('/:id/edit', productController.editProductForm);
router.post('/:id/edit', productController.updateProduct);
router.post('/:id/delete', productController.deleteProduct);

module.exports = router;