const asyncHandler = require('express-async-handler');
const Order = require('../models/orderModel');
const Product = require('../models/productModel');

async function applyOrderStock(order) {
  for (const item of order.items || []) {
    const product = await Product.findByPk(item.productId);
    if (product) {
      product.quantity = Math.max(0, Number(product.quantity) - Number(item.qty));
      await product.save();
    }
  }
}

const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.findAll({ order: [['id', 'DESC']] });
  res.status(200).json({ succeeded: true, data: orders, message: 'Orders fetched successfully' });
});

const createOrder = asyncHandler(async (req, res) => {
  const order = await Order.create(req.body);
  if (order.status !== 'Pending') {
    await applyOrderStock(order);
  }
  res.status(200).json({ succeeded: true, data: order, message: 'Order created successfully' });
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (!order) { res.status(404); throw new Error('Order not found'); }
  const wasPending = order.status === 'Pending';
  const { status } = req.body;
  order.status = status;
  await order.save();
  if (wasPending && status !== 'Pending' && status !== 'Cancelled') {
    await applyOrderStock(order);
  }
  res.status(200).json({ succeeded: true, data: order, message: 'Order updated successfully' });
});

const deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (!order) { res.status(404); throw new Error('Order not found'); }
  await order.destroy();
  res.status(200).json({ succeeded: true, data: { id: req.params.id }, message: 'Order deleted successfully' });
});

module.exports = { getAllOrders, createOrder, updateOrderStatus, deleteOrder };
