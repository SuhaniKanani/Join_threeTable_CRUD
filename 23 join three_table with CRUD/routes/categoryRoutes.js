const express = require('express');
const router = express.Router();
const controller = require('../controllers/categoryController');

router.get('/', controller.listCategories);
router.get('/add', controller.addCategoryForm);
router.post('/add', controller.createCategory);
router.get('/edit/:id', controller.editCategoryForm);
router.post('/edit/:id', controller.updateCategory);
router.get('/delete/:id', controller.deleteCategory);

module.exports = router;
