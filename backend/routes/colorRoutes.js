 const express = require('express');
const router = express.Router();
const Color = require('../models/Color');

// GET
router.get('/', async (req, res) => {
  const colors = await Color.find();
  res.json(colors);
});

// POST
router.post('/', async (req, res) => {
  const { name, hex } = req.body;
  const color = await Color.create({ name, hex });
  res.json(color);
});

// DELETE
router.delete('/:id', async (req, res) => {
  await Color.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;