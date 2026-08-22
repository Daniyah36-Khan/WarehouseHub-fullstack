const express = require('express');
const c = require('../controllers/supplierController');
const router = express.Router();
router.get('/suppliers', c.getAll);
router.get('/suppliers/:id', c.getById);
router.post('/suppliers', c.create);
router.put('/suppliers/:id', c.update);
router.delete('/suppliers/:id', c.remove);
module.exports = router;
