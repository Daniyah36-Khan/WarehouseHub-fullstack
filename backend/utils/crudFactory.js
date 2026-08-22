const asyncHandler = require('express-async-handler');

function crudFactory(Model, label) {
  const getAll = asyncHandler(async (req, res) => {
    const rows = await Model.findAll({ order: [['id', 'ASC']] });
    res.status(200).json({ succeeded: true, data: rows, message: `${label}s fetched successfully` });
  });

  const getById = asyncHandler(async (req, res) => {
    const row = await Model.findByPk(req.params.id);
    if (!row) { res.status(404); throw new Error(`${label} not found`); }
    res.status(200).json({ succeeded: true, data: row, message: `${label} fetched successfully` });
  });

  const create = asyncHandler(async (req, res) => {
    const row = await Model.create(req.body);
    res.status(200).json({ succeeded: true, data: row, message: `${label} created successfully` });
  });

  const update = asyncHandler(async (req, res) => {
    const row = await Model.findByPk(req.params.id);
    if (!row) { res.status(404); throw new Error(`${label} not found`); }
    await row.update(req.body);
    res.status(200).json({ succeeded: true, data: row, message: `${label} updated successfully` });
  });

  const remove = asyncHandler(async (req, res) => {
    const row = await Model.findByPk(req.params.id);
    if (!row) { res.status(404); throw new Error(`${label} not found`); }
    await row.destroy();
    res.status(200).json({ succeeded: true, data: { id: req.params.id }, message: `${label} deleted successfully` });
  });

  return { getAll, getById, create, update, remove };
}

module.exports = crudFactory;
