const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Order = sequelize.define('Order', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  customerName: { type: DataTypes.STRING(255), allowNull: true },
  items: { type: DataTypes.JSONB, allowNull: false, defaultValue: [] }, // [{productId, qty, price}]
  status: { type: DataTypes.ENUM('Pending', 'Completed', 'Cancelled'), allowNull: false, defaultValue: 'Pending' },
  date: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
}, { timestamps: true });
module.exports = Order;
