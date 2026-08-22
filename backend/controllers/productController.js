const asyncHandler = require('express-async-handler');
const Product = require('../models/productModel');

const getAllProducts = asyncHandler(async (req, res) => {
  const products = await Product.findAll({ order: [['id', 'ASC']] });
  res.status(200).json({ succeeded: true, data: products, message: 'Products fetched successfully' });
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.status(200).json({ succeeded: true, data: product, message: 'Product fetched successfully' });
});

const createProduct = asyncHandler(async (req, res) => {
  const { name, sku } = req.body;
  if (!name || !sku) {
    res.status(400);
    throw new Error('Name and SKU are required');
  }
  const existing = await Product.findOne({ where: { sku } });
  if (existing) {
    res.status(400);
    throw new Error('SKU already exists');
  }
  const product = await Product.create(req.body);
  res.status(200).json({ succeeded: true, data: product, message: 'Product created successfully' });
});

const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  await product.update(req.body);
  res.status(200).json({ succeeded: true, data: product, message: 'Product updated successfully' });
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  await product.destroy();
  res.status(200).json({ succeeded: true, data: { id: req.params.id }, message: 'Product deleted successfully' });
});

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };
