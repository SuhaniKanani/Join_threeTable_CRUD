const express = require('express');
const router = express.Router();
const controller = require('../controllers/productController');

router.get('/', controller.listProducts);
router.get('/add', controller.addProductForm);
router.post('/add', controller.createProduct);
router.get('/edit/:id', controller.editProductForm);
router.post('/edit/:id', controller.updateProduct);
router.get('/delete/:id', controller.deleteProduct);

module.exports = router;
