const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Product = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  sku: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  barcode: { type: DataTypes.STRING(100), allowNull: true },
  categoryId: { type: DataTypes.STRING, allowNull: true },
  supplierId: { type: DataTypes.STRING, allowNull: true },
  costPrice: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
  sellingPrice: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  status: { type: DataTypes.ENUM('Active', 'Inactive'), allowNull: false, defaultValue: 'Active' },
  date: { type: DataTypes.DATEONLY, allowNull: true },
}, { timestamps: true });

module.exports = Product;
