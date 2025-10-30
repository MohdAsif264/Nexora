import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Cart.css';

const Cart = ({ cart, setCart, onClose, onCheckout }) => {
  const [cartData, setCartData] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, [cart]);

  const fetchCart = async () => {
    try {
      // Get products for cart items
      const products = await axios.get('http://localhost:5002/api/products');
      const productsMap = {};
      products.data.forEach(p => productsMap[p._id] = p);

      // Calculate totals
      const items = cart.map(item => {
        const product = productsMap[item.productId];
        if (!product) return null;
        return {
          ...item,
          product: product,
          subtotal: product.price * item.quantity
        };
      }).filter(Boolean);

      const total = items.reduce((sum, item) => sum + item.subtotal, 0);

      setCartData({ items, total });
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
      setLoading(false);
    }
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(id);
    } else {
      setCart(cart.map(item => 
        item.productId === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.productId !== id));
  };

  if (loading) return <div className="modal-overlay"><div className="modal">Loading...</div></div>;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        
        <div className="cart-content">
          {cartData.items.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartData.items.map(item => (
                  <div key={item.productId} className="cart-item">
                    <img src={item.product.image} alt={item.product.name} />
                    <div className="item-details">
                      <h3>{item.product.name}</h3>
                      <p>${item.product.price.toFixed(2)}</p>
                    </div>
                    <div className="quantity-controls">
                      <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}>
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
                        +
                      </button>
                    </div>
                    <div className="item-subtotal">
                      ${item.subtotal.toFixed(2)}
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeItem(item.productId)}
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-footer">
                <div className="total">
                  <strong>Total: ${cartData.total.toFixed(2)}</strong>
                </div>
                <button className="checkout-btn" onClick={onCheckout}>
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;

