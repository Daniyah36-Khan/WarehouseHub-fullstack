const asyncHandler = require('express-async-handler');
const StockLog = require('../models/stockLogModel');
const Product = require('../models/productModel');

const getAllStockLogs = asyncHandler(async (req, res) => {
  const logs = await StockLog.findAll({ order: [['id', 'DESC']] });
  res.status(200).json({ succeeded: true, data: logs, message: 'Stock logs fetched successfully' });
});

const stockIn = asyncHandler(async (req, res) => {
  const { productId, qty, note } = req.body;
  const product = await Product.findByPk(productId);
  if (!product) { res.status(404); throw new Error('Product not found'); }
  product.quantity = Number(product.quantity) + Number(qty);
  await product.save();
  const log = await StockLog.create({ type: 'IN', productId, qty, note });
  res.status(200).json({ succeeded: true, data: { log, product }, message: 'Stock in recorded successfully' });
});

const stockOut = asyncHandler(async (req, res) => {
  const { productId, qty, note } = req.body;
  const product = await Product.findByPk(productId);
  if (!product) { res.status(404); throw new Error('Product not found'); }
  product.quantity = Math.max(0, Number(product.quantity) - Number(qty));
  await product.save();
  const log = await StockLog.create({ type: 'OUT', productId, qty, note });
  res.status(200).json({ succeeded: true, data: { log, product }, message: 'Stock out recorded successfully' });
});

module.exports = { getAllStockLogs, stockIn, stockOut };
