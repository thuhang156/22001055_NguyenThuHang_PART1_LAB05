const Supplier = require('../models/Supplier');

// GET all suppliers
exports.getSuppliers = async(req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render('suppliers/index', { suppliers });
    } catch (err) {
        res.status(500).send(err);
    }
};

// GET form to create a new supplier
exports.newSupplierForm = (req, res) => {
    res.render('suppliers/new');
};

// POST to create a new supplier
exports.createSupplier = async(req, res) => {
    try {
        const newSupplier = new Supplier(req.body);
        await newSupplier.save();
        res.redirect('/suppliers');
    } catch (err) {
        res.status(500).send(err);
    }
};

// GET supplier by ID for editing
exports.editSupplierForm = async(req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        res.render('suppliers/edit', { supplier });
    } catch (err) {
        res.status(500).send(err);
    }
};

// POST to update a supplier
exports.updateSupplier = async(req, res) => {
    try {
        await Supplier.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/suppliers');
    } catch (err) {
        res.status(500).send(err);
    }
};

// POST to delete a supplier
exports.deleteSupplier = async(req, res) => {
    try {
        await Supplier.findByIdAndDelete(req.params.id);
        res.redirect('/suppliers');
    } catch (err) {
        res.status(500).send(err);
    }
};