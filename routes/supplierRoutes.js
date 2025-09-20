const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

// Định nghĩa các route
router.get('/', supplierController.getSuppliers);
router.get('/new', supplierController.newSupplierForm);
router.post('/new', supplierController.createSupplier);
router.get('/:id/edit', supplierController.editSupplierForm);
router.post('/:id/edit', supplierController.updateSupplier);
router.post('/:id/delete', supplierController.deleteSupplier);

// Xuất đối tượng router để app.js có thể sử dụng
module.exports = router;