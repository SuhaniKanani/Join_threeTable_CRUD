const express = require('express');
const router = express.Router();
const controller = require('../controllers/subcategoryController');

router.get('/', controller.listSubcategories);
router.get('/add', controller.addSubcategoryForm);
router.post('/add', controller.createSubcategory);
router.get('/edit/:id', controller.editSubcategoryForm);
router.post('/edit/:id', controller.updateSubcategory);
router.get('/delete/:id', controller.deleteSubcategory);

module.exports = router;
