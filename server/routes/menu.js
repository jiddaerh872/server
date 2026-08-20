const express = require('express');
const router = express.Router();
const { run, all, get } = require('../database');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Get all available menu items (Public)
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

// Admin: Get all menu items (including unavailable items)
router.get('/admin/all', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const items = await all('SELECT * FROM menu_items ORDER BY id DESC');
    res.json({ items });
  } catch (err) {
    console.error('Fetch admin menu error:', err);
    res.status(500).json({ error: 'Failed to fetch admin menu items.' });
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

// Admin: Create new menu item
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { name, description, price, category, image_url, badge, is_available } = req.body;

    if (!name || price === undefined || !category) {
      return res.status(400).json({ error: 'Name, price, and category are required.' });
    }

    const numericPrice = parseFloat(price);
    if (isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({ error: 'Price must be a valid non-negative number.' });
    }

    const availableVal = is_available !== undefined ? (is_available ? 1 : 0) : 1;

    const result = await run(
      `INSERT INTO menu_items (name, description, price, category, image_url, badge, is_available)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        name.trim(),
        description ? description.trim() : '',
        numericPrice,
        category.trim(),
        image_url ? image_url.trim() : '',
        badge ? badge.trim() : '',
        availableVal
      ]
    );

    const newItem = await get('SELECT * FROM menu_items WHERE id = ?', [result.id]);

    res.status(201).json({
      message: 'Menu item created successfully!',
      item: newItem
    });
  } catch (err) {
    console.error('Create menu item error:', err);
    res.status(500).json({ error: 'Failed to create menu item.' });
  }
});

// Admin: Update existing menu item
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, image_url, badge, is_available } = req.body;

    const existing = await get('SELECT * FROM menu_items WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ error: 'Menu item not found.' });
    }

    const numericPrice = price !== undefined ? parseFloat(price) : existing.price;
    const availableVal = is_available !== undefined ? (is_available ? 1 : 0) : existing.is_available;

    await run(
      `UPDATE menu_items 
       SET name = ?, description = ?, price = ?, category = ?, image_url = ?, badge = ?, is_available = ?
       WHERE id = ?`,
      [
        name !== undefined ? name.trim() : existing.name,
        description !== undefined ? description.trim() : existing.description,
        numericPrice,
        category !== undefined ? category.trim() : existing.category,
        image_url !== undefined ? image_url.trim() : existing.image_url,
        badge !== undefined ? badge.trim() : existing.badge,
        availableVal,
        id
      ]
    );

    const updatedItem = await get('SELECT * FROM menu_items WHERE id = ?', [id]);
    res.json({
      message: 'Menu item updated successfully!',
      item: updatedItem
    });
  } catch (err) {
    console.error('Update menu item error:', err);
    res.status(500).json({ error: 'Failed to update menu item.' });
  }
});

// Admin: Delete menu item
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await get('SELECT * FROM menu_items WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ error: 'Menu item not found.' });
    }

    await run('DELETE FROM menu_items WHERE id = ?', [id]);
    res.json({ message: 'Menu item deleted successfully.' });
  } catch (err) {
    console.error('Delete menu item error:', err);
    res.status(500).json({ error: 'Failed to delete menu item.' });
  }
});

module.exports = router;

