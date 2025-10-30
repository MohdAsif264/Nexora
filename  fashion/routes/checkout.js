const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');

// In-memory cart (same as in cart.js)
let cart = [];

// Process checkout
router.post('/', async (req, res) => {
  try {
    const { name, email, cartItems } = req.body;

    // Validate inputs
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Calculate total
    let total = 0;
    const items = [];

    for (const item of cartItems) {
      const product = await Product.findById(item.productId);
      if (product) {
        const subtotal = product.price * item.quantity;
        total += subtotal;
        items.push({
          product: product.name,
          quantity: item.quantity,
          price: product.price,
          subtotal: subtotal
        });
      }
    }

    // Generate receipt
    const receipt = {
      orderId: 'ORD-' + Date.now().toString().slice(-8),
      customerName: name,
      customerEmail: email,
      items: items,
      total: parseFloat(total.toFixed(2)),
      timestamp: new Date().toISOString()
    };

    // Clear cart after checkout
    cart = [];

    res.json(receipt);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

