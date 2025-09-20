const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

// GET: Lấy danh sách tất cả sản phẩm
exports.getProducts = async(req, res) => {
    try {
        const products = await Product.find().populate('supplierId');
        res.render('products/index', { products });
    } catch (err) {
        res.status(500).send(err);
    }
};

// GET: Hiển thị form thêm sản phẩm mới
exports.newProductForm = async(req, res) => {
    try {
        const suppliers = await Supplier.find(); // Lấy danh sách nhà cung cấp để hiển thị trong dropdown
        res.render('products/new', { suppliers });
    } catch (err) {
        res.status(500).send(err);
    }
};

// POST: Xử lý thêm sản phẩm mới
exports.createProduct = async(req, res) => {
    try {
        const newProduct = new Product(req.body);
        await newProduct.save();
        res.redirect('/products');
    } catch (err) {
        res.status(500).send(err);
    }
};

// GET: Hiển thị form sửa sản phẩm
exports.editProductForm = async(req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        const suppliers = await Supplier.find();
        res.render('products/edit', { product, suppliers });
    } catch (err) {
        res.status(500).send(err);
    }
};

// POST: Xử lý cập nhật sản phẩm
exports.updateProduct = async(req, res) => {
    try {
        await Product.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/products');
    } catch (err) {
        res.status(500).send(err);
    }
};

// POST: Xử lý xóa sản phẩm
exports.deleteProduct = async(req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.redirect('/products');
    } catch (err) {
        res.status(500).send(err);
    }
};