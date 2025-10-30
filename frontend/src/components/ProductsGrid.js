import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './ProductsGrid.css';

const ProductsGrid = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.getProducts();
      setProducts(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load products');
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star">★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="star">★</span>);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }
    
    return stars;
  };

  const calculateDiscount = (originalPrice, currentPrice) => {
    const discount = Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
    return discount;
  };

  const handleImageError = (e) => {
    console.log('Image failed to load:', e.target.src);
    e.target.style.display = 'none';
  };

  return (
    <div className="products-grid">
      <div className="hero-section">
        <h1>Premium Tech Collection</h1>
        <p>Discover cutting-edge technology products with exceptional quality and design</p>
      </div>
      <div className="grid">
        {products.map(product => {
          const rating = 4.0 + Math.random() * 1; // Random rating between 4.0-5.0
          const reviewCount = Math.floor(Math.random() * 1000) + 50; // Random review count
          const originalPrice = product.price * 1.3; // 30% markup for original price
          const discount = calculateDiscount(originalPrice, product.price);
          
          return (
            <div key={product._id} className="product-card">
              <img 
                src={product.image} 
                alt={product.name}
                onError={handleImageError}
                loading="lazy"
              />
              <div className="product-info">
                <div className="product-brand">Tech Brand</div>
                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>
                
                <div className="product-rating">
                  <div className="stars">
                    {renderStars(rating)}
                  </div>
                  <span className="rating-text">({reviewCount})</span>
                </div>
                
                <div className="product-price">
                  <span className="current-price">${product.price.toFixed(2)}</span>
                  <span className="original-price">${originalPrice.toFixed(2)}</span>
                  <span className="discount">{discount}% OFF</span>
                </div>
                
                <button 
                  className="add-to-cart-btn"
                  onClick={() => onAddToCart(product._id, 1)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductsGrid;
