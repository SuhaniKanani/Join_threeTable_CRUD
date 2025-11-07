const Category = require('../models/Category');

exports.listCategories = async (req, res) => {
  const categories = await Category.find();
  res.render('category/list', { categories });
};

exports.addCategoryForm = (req, res) => {
  res.render('category/add');
};

exports.createCategory = async (req, res) => {
  await Category.create({ name: req.body.name });
  res.redirect('/categories');
};

exports.editCategoryForm = async (req, res) => {
  const category = await Category.findById(req.params.id);
  res.render('category/edit', { category });
};

exports.updateCategory = async (req, res) => {
  await Category.findByIdAndUpdate(req.params.id, { name: req.body.name });
  res.redirect('/categories');
};

exports.deleteCategory = async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.redirect('/categories');
};
