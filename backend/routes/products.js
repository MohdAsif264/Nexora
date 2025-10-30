const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const mongoose = require('mongoose');

// Mock products with local asset images - matching the actual filenames
const normalizeImagePath = (imagePath) => {
  if (typeof imagePath !== 'string') return imagePath;
  return imagePath.replace(/\s/g, '%20');
};

const applyKnownImages = (product) => {
  if (!product || !product.name) return product;
  const name = String(product.name).toLowerCase();
  if (name === 'smart watch') {
    return { ...product, image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1172' };
  }
  if (name === 'laptop stand') {

    return { ...product, image: 'https://images.unsplash.com/photo-1623251606108-512c7c4a3507?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074' };
  }
  return product;
};

const mockProducts = [
  { 
    _id: '1', 
    name: 'Wireless Headphones', 
    price: 79.99, 
    image: '/assets/wireless-headphone.webp', 
    description: 'Over-ear headphones with premium sound, comfortable ear cushions, and long battery life'
  },
  { 
    _id: '2', 
    name: 'Smart Watch', 
    price: 199.99, 
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1172', 
    description: 'Fitness tracking smartwatch with customizable watch faces, heart rate monitor, and step counter'
  },
  { 
    _id: '3', 
    name: 'Laptop Stand', 
    price: 49.99, 
    image:'https://images.unsplash.com/photo-1623251606108-512c7c4a3507?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074', 
    description: 'Adjustable cooling pad with dual fans, RGB lighting, and integrated phone stand for better ergonomics'
  },
  { 
    _id: '4', 
    name: 'Mechanical Keyboard', 
    price: 129.99, 
    image: '/assets/mechanical-keyboard.jpeg', 
    description: 'Compact tenkeyless RGB mechanical keyboard with full color customization and tactile switches'
  },
  { 
    _id: '5', 
    name: 'Wireless Mouse', 
    price: 39.99, 
    image: '/assets/wireless-mouse.jpg', 
    description: 'Slim wireless gaming mouse with vibrant RGB edge lighting, DPI control, and precision tracking'
  },
  { 
    _id: '6', 
    name: 'USB-C Hub', 
    price: 34.99, 
    image: '/assets/usb-c-hub.webp', 
    description: 'Multi-port expansion hub with USB-C, USB-A 3.0, HDMI, SD card slots, audio jack, and adapters'
  },
  { 
    _id: '7', 
    name: 'Webcam HD', 
    price: 89.99, 
    image: '/assets/webcam.webp', 
    description: '1080p HD webcam with dual microphones, privacy shutter, and adjustable monitor mount'
  },
  { 
    _id: '8', 
    name: 'Desk Lamp', 
    price: 29.99, 
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400', 
    description: 'LED desk lamp with adjustable brightness and color temperature'
  }
];

// Initialize products if collection is empty
router.get('/', async (req, res) => {
  try {
    // Check if mongoose is connected
    if (mongoose.connection.readyState === 1) {
      try {
        let products = await Product.find();
        
        // If no products, seed the database
        if (products.length === 0) {
          // Insert mock products with proper MongoDB ObjectIds
          const productsToInsert = mockProducts.map(p => ({
            name: p.name,
            price: p.price,
            image: p.image,
            description: p.description
          }));
          products = await Product.insertMany(productsToInsert);
        }
        const normalized = products.map(p => ({
          _id: p._id,
          name: p.name,
          price: p.price,
          image: normalizeImagePath(applyKnownImages(p).image),
          description: p.description
        }));
        res.json(normalized);
      } catch (dbError) {
        // Database error, return mock data
        console.log('Database error, using mock data:', dbError.message);
        res.json(mockProducts.map(p => ({ ...applyKnownImages(p), image: normalizeImagePath(applyKnownImages(p).image) })));
      }
    } else {
      // MongoDB not connected, return mock data
      res.json(mockProducts.map(p => ({ ...applyKnownImages(p), image: normalizeImagePath(applyKnownImages(p).image) })));
    }
  } catch (error) {
    // Any other error, return mock data
    res.json(mockProducts.map(p => ({ ...applyKnownImages(p), image: normalizeImagePath(applyKnownImages(p).image) })));
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    
    // If mongoose is connected, try database
    if (mongoose.connection.readyState === 1) {
      try {
        const product = await Product.findById(id);
        if (product) {
          return res.json(product);
        }
      } catch (dbError) {
        // If ObjectId cast fails or not found, fall through to mock data
        console.log('Database lookup failed:', dbError.message);
      }
    }
    
    // Fallback to mock data
    const product = mockProducts.find(p => p._id === id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
