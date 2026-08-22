const crudFactory = require('../utils/crudFactory');
const Category = require('../models/categoryModel');
module.exports = crudFactory(Category, 'Category');
