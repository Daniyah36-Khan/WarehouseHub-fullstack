const express = require('express');
const { getAllWastage, createWastage, deleteWastage } = require('../controllers/wastageController');
const router = express.Router();
router.get('/wastage', getAllWastage);
router.post('/wastage', createWastage);
router.delete('/wastage/:id', deleteWastage);
module.exports = router;
