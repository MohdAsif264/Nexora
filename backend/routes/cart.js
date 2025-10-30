const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');

// In-memory cart (for simplicity, in production use user sessions)
let cart = [];

// Get cart with items and total
router.get('/', async (req, res) => {
  try {
    const cartWithProducts = await Promise.all(
      cart.map(async (item) => {
        const product = await Product.findById(item.productId);
        return {
          id: item.id,
          product: product,
          quantity: item.quantity,
          subtotal: (product?.price || 0) * item.quantity
        };
      })
    );

    const total = cartWithProducts.reduce((sum, item) => sum + item.subtotal, 0);

    res.json({
      items: cartWithProducts,
      total: parseFloat(total.toFixed(2))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add item to cart
router.post('/', async (req, res) => {
  try {
    const { productId, qty } = req.body;

    if (!productId || !qty || qty < 1) {
      return res.status(400).json({ error: 'Invalid productId or quantity' });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if item already in cart
    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
      existingItem.quantity += qty;
    } else {
      cart.push({
        id: Date.now().toString(),
        productId,
        quantity: qty
      });
    }

    res.json({ message: 'Item added to cart', cart });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove item from cart
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    cart = cart.filter(item => item.id !== id);
    res.json({ message: 'Item removed from cart', cart });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update item quantity (bonus endpoint)
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ error: 'Quantity must be at least 1' });
    }

    const item = cart.find(item => item.id === id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }

    item.quantity = quantity;
    res.json({ message: 'Cart updated', cart });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

