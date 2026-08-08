const express = require('express');
const router = express.Router();
const { all, get } = require('../database');

// Get all menu items with optional category filter
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let sql = 'SELECT * FROM menu_items WHERE is_available = 1';
    const params = [];

    if (category && category !== 'All') {
      sql += ' AND category = ?';
      params.push(category);
    }

    if (search) {
      sql += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    sql += ' ORDER BY category ASC, id ASC';

    const items = await all(sql, params);
    
    // Also return list of unique categories for client filters
    const categoriesResult = await all('SELECT DISTINCT category FROM menu_items WHERE is_available = 1');
    const categories = ['All', ...categoriesResult.map(c => c.category)];

    res.json({
      items,
      categories
    });
  } catch (err) {
    console.error('Fetch menu error:', err);
    res.status(500).json({ error: 'Failed to fetch menu items.' });
  }
});

// Get single menu item by ID
router.get('/:id', async (req, res) => {
  try {
    const item = await get('SELECT * FROM menu_items WHERE id = ?', [req.params.id]);
    if (!item) {
      return res.status(404).json({ error: 'Menu item not found.' });
    }
    res.json(item);
  } catch (err) {
    console.error('Fetch menu item error:', err);
    res.status(500).json({ error: 'Failed to fetch menu item details.' });
  }
});

module.exports = router;
