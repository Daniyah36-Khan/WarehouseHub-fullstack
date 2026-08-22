const crudFactory = require('../utils/crudFactory');
const Supplier = require('../models/supplierModel');
module.exports = crudFactory(Supplier, 'Supplier');
