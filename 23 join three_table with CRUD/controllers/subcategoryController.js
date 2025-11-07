const Subcategory = require('../models/Subcategory');
const Category = require('../models/Category');

exports.listSubcategories = async (req, res) => {
  const subcategories = await Subcategory.find().populate('categoryId');
  res.render('subcategory/list', { subcategories });
};

exports.addSubcategoryForm = async (req, res) => {
  const categories = await Category.find();
  res.render('subcategory/add', { categories });
};

exports.createSubcategory = async (req, res) => {
  const { name, categoryId } = req.body;
  await Subcategory.create({ name, categoryId });
  res.redirect('/subcategories');
};

exports.editSubcategoryForm = async (req, res) => {
  const subcategory = await Subcategory.findById(req.params.id);
  const categories = await Category.find();
  res.render('subcategory/edit', { subcategory, categories });
};

exports.updateSubcategory = async (req, res) => {
  await Subcategory.findByIdAndUpdate(req.params.id, {
    name: req.body.name,
    categoryId: req.body.categoryId
  });
  res.redirect('/subcategories');
};

exports.deleteSubcategory = async (req, res) => {
  await Subcategory.findByIdAndDelete(req.params.id);
  res.redirect('/subcategories');
};
