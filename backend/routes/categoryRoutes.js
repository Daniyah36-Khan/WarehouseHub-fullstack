const express = require('express');
const c = require('../controllers/categoryController');
const router = express.Router();
router.get('/categories', c.getAll);
router.get('/categories/:id', c.getById);
router.post('/categories', c.create);
router.put('/categories/:id', c.update);
router.delete('/categories/:id', c.remove);
module.exports = router;
