import React, { useState } from 'react';
import './App.css';
import ProductsGrid from './components/ProductsGrid';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';
import ReceiptModal from './components/ReceiptModal';

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🏪 Vibe Commerce</h1>
        <button className="cart-button" onClick={() => setShowCart(true)}>
          🛒 Cart ({cart.length})
        </button>
      </header>

      <main>
        <ProductsGrid 
          onAddToCart={(productId, quantity = 1) => {
            const existingItem = cart.find(item => item.productId === productId);
            if (existingItem) {
              setCart(cart.map(item => 
                item.productId === productId 
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ));
            } else {
              setCart([...cart, { productId, quantity }]);
            }
          }}
        />
      </main>

      {showCart && (
        <Cart 
          cart={cart}
          setCart={setCart}
          onClose={() => setShowCart(false)}
          onCheckout={() => {
            setShowCart(false);
            setShowCheckout(true);
          }}
        />
      )}

      {showCheckout && (
        <CheckoutModal
          cart={cart}
          onClose={() => setShowCheckout(false)}
          onSuccess={(receiptData) => {
            setReceipt(receiptData);
            setShowCheckout(false);
            setCart([]);
          }}
        />
      )}

      {receipt && (
        <ReceiptModal 
          receipt={receipt}
          onClose={() => setReceipt(null)}
        />
      )}
    </div>
  );
}

export default App;

