const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// GET /api/items - Get all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/items - Create new item
router.post('/', async (req, res) => {
  try {
    const { name, quantity, price, category } = req.body;
    
    // Validation
    if (!name || !quantity || !price) {
      return res.status(400).json({ 
        message: 'Name, quantity, and price are required' 
      });
    }

    const item = new Item({
      name,
      quantity: parseInt(quantity),
      price: parseFloat(price),
      category: category || ''
    });

    const savedItem = await item.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /api/items/:id - Update item
router.put('/:id', async (req, res) => {
  try {
    const { name, quantity, price, category } = req.body;
    
    // Validation
    if (!name || !quantity || !price) {
      return res.status(400).json({ 
        message: 'Name, quantity, and price are required' 
      });
    }

    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      {
        name,
        quantity: parseInt(quantity),
        price: parseFloat(price),
        category: category || ''
      },
      { new: true, runValidators: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE /api/items/:id - Delete item
router.delete('/:id', async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
