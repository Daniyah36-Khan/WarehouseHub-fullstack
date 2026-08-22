const express = require('express');
const { getAllStockLogs, stockIn, stockOut } = require('../controllers/stockController');
const router = express.Router();
router.get('/stock-logs', getAllStockLogs);
router.post('/stock-in', stockIn);
router.post('/stock-out', stockOut);
module.exports = router;
