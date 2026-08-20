const express = require('express');
const router = express.Router();
const { run, get, all } = require('../database');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Submit a new order
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { customer_name, customer_phone, delivery_address, items, notes, payment_method } = req.body;
    const userId = req.user.id;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item.' });
    }

    if (!customer_name || !customer_phone || !delivery_address) {
      return res.status(400).json({ error: 'Customer name, phone number, and delivery address are required.' });
    }

    // Calculate total & verify prices
    let totalAmount = 0;
    const itemRecords = [];

    for (const item of items) {
      const menuItem = await get('SELECT * FROM menu_items WHERE id = ?', [item.menu_item_id]);
      if (!menuItem) {
        return res.status(400).json({ error: `Menu item with ID ${item.menu_item_id} not found.` });
      }

      const itemTotal = menuItem.price * item.quantity;
      totalAmount += itemTotal;

      itemRecords.push({
        menu_item_id: menuItem.id,
        item_name: menuItem.name,
        quantity: item.quantity,
        price_per_unit: menuItem.price
      });
    }

    // Add fixed delivery fee (₦500) and tax (7.5% VAT)
    const tax = totalAmount * 0.075;
    const deliveryFee = 500;
    const finalTotal = Math.round(totalAmount + tax + deliveryFee);

    // Create Order Record
    const orderResult = await run(
      `INSERT INTO orders (user_id, customer_name, customer_phone, delivery_address, total_amount, status, payment_method, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        customer_name.trim(),
        customer_phone.trim(),
        delivery_address.trim(),
        finalTotal,
        'Pending', // Initial status
        payment_method || 'Cash on Delivery',
        notes || ''
      ]
    );

    const orderId = orderResult.id;

    // Create Order Items Records
    for (const itemRecord of itemRecords) {
      await run(
        `INSERT INTO order_items (order_id, menu_item_id, item_name, quantity, price_per_unit)
         VALUES (?, ?, ?, ?, ?)`,
        [orderId, itemRecord.menu_item_id, itemRecord.item_name, itemRecord.quantity, itemRecord.price_per_unit]
      );
    }

    res.status(201).json({
      message: 'Order placed successfully!',
      order: {
        id: orderId,
        user_id: userId,
        customer_name,
        delivery_address,
        total_amount: finalTotal,
        status: 'Pending',
        items: itemRecords,
        created_at: new Date().toISOString()
      }
    });
  } catch (err) {
    console.error('Submit order error:', err);
    res.status(500).json({ error: 'Failed to place order.' });
  }
});

// Get user's order history
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await all('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [userId]);

    // Attach order items for each order
    for (const order of orders) {
      order.items = await all('SELECT * FROM order_items WHERE order_id = ?', [order.id]);
    }

    res.json({ orders });
  } catch (err) {
    console.error('Fetch orders error:', err);
    res.status(500).json({ error: 'Failed to fetch user orders.' });
  }
});

// Admin: Get all orders across system
router.get('/admin/all', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const orders = await all('SELECT * FROM orders ORDER BY created_at DESC');

    for (const order of orders) {
      order.items = await all('SELECT * FROM order_items WHERE order_id = ?', [order.id]);
    }

    res.json({ orders });
  } catch (err) {
    console.error('Fetch admin orders error:', err);
    res.status(500).json({ error: 'Failed to fetch admin orders.' });
  }
});

// Admin: Update order status
router.patch('/admin/:id/status', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status string is required.' });
    }

    const existing = await get('SELECT * FROM orders WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    await run('UPDATE orders SET status = ? WHERE id = ?', [status, id]);

    const updatedOrder = await get('SELECT * FROM orders WHERE id = ?', [id]);
    updatedOrder.items = await all('SELECT * FROM order_items WHERE order_id = ?', [id]);

    res.json({ message: 'Order status updated successfully.', order: updatedOrder });
  } catch (err) {
    console.error('Update order status error:', err);
    res.status(500).json({ error: 'Failed to update order status.' });
  }
});

// Get single order details
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const order = await get('SELECT * FROM orders WHERE id = ? AND user_id = ?', [req.params.id, userId]);

    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    order.items = await all('SELECT * FROM order_items WHERE order_id = ?', [order.id]);
    res.json({ order });
  } catch (err) {
    console.error('Fetch order details error:', err);
    res.status(500).json({ error: 'Failed to fetch order details.' });
  }
});

module.exports = router;

