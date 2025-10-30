import React from 'react';
import './ReceiptModal.css';

const ReceiptModal = ({ receipt, onClose }) => {
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal receipt-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Order Confirmed! 🎉</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="receipt-content">
          <div className="receipt-section">
            <h3>Order Details</h3>
            <p><strong>Order ID:</strong> {receipt.orderId}</p>
            <p><strong>Date:</strong> {formatDate(receipt.timestamp)}</p>
          </div>

          <div className="receipt-section">
            <h3>Customer Information</h3>
            <p><strong>Name:</strong> {receipt.customerName}</p>
            <p><strong>Email:</strong> {receipt.customerEmail}</p>
          </div>

          <div className="receipt-section">
            <h3>Items</h3>
            <div className="receipt-items">
              {receipt.items.map((item, index) => (
                <div key={index} className="receipt-item">
                  <div className="item-info">
                    <span>{item.product}</span>
                    <span className="qty">Qty: {item.quantity}</span>
                  </div>
                  <div className="item-price">
                    ${item.price.toFixed(2)} × {item.quantity} = ${item.subtotal.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="receipt-total">
            <strong>Total: ${receipt.total.toFixed(2)}</strong>
          </div>

          <div className="receipt-footer">
            <p>Thank you for your purchase!</p>
            <p className="note">This is a mock purchase. No actual payment was processed.</p>
          </div>
        </div>

        <button className="close-receipt-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default ReceiptModal;

