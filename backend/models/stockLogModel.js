const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const StockLog = sequelize.define('StockLog', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  type: { type: DataTypes.ENUM('IN', 'OUT'), allowNull: false },
  productId: { type: DataTypes.INTEGER, allowNull: false },
  qty: { type: DataTypes.INTEGER, allowNull: false },
  note: { type: DataTypes.STRING(500), allowNull: true },
  date: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
}, { timestamps: true });
module.exports = StockLog;
