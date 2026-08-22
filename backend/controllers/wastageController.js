const asyncHandler = require('express-async-handler');
const Wastage = require('../models/wastageModel');
const Product = require('../models/productModel');

const getAllWastage = asyncHandler(async (req, res) => {
  const rows = await Wastage.findAll({ order: [['id', 'DESC']] });
  res.status(200).json({ succeeded: true, data: rows, message: 'Wastage fetched successfully' });
});

const createWastage = asyncHandler(async (req, res) => {
  const { productId, qty, reason } = req.body;
  const product = await Product.findByPk(productId);
  if (!product) { res.status(404); throw new Error('Product not found'); }
  product.quantity = Math.max(0, Number(product.quantity) - Number(qty));
  await product.save();
  const row = await Wastage.create({ productId, qty, reason });
  res.status(200).json({ succeeded: true, data: row, message: 'Wastage recorded successfully' });
});

const deleteWastage = asyncHandler(async (req, res) => {
  const row = await Wastage.findByPk(req.params.id);
  if (!row) { res.status(404); throw new Error('Wastage record not found'); }
  await row.destroy();
  res.status(200).json({ succeeded: true, data: { id: req.params.id }, message: 'Wastage deleted successfully' });
});

module.exports = { getAllWastage, createWastage, deleteWastage };
