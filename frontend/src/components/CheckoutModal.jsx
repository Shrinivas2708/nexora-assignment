import React, { useState } from 'react';
import '../styles/CheckoutModal.css';

function CheckoutModal({ total, onClose, onCheckout }) {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: ''
  });
  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.customerName.trim() || !formData.customerEmail.trim()) {
      setError('Please fill in all fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.customerEmail)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await onCheckout(formData);
      setReceipt(result);
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed. Please try again.');
      setLoading(false);
    }
  };

  if (receipt) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content receipt" onClick={(e) => e.stopPropagation()}>
          <div className="receipt-header">
            <div className="checkmark">✓</div>
            <h2>Order Successful!</h2>
          </div>
          <div className="receipt-details">
            <div className="receipt-row">
              <span className="receipt-label">Order ID:</span>
              <span className="receipt-value">{receipt.id}</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-label">Customer:</span>
              <span className="receipt-value">{receipt.customerName}</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-label">Email:</span>
              <span className="receipt-value">{receipt.customerEmail}</span>
            </div>
            <div className="receipt-row">
              <span className="receipt-label">Date:</span>
              <span className="receipt-value">
                {new Date(receipt.timestamp).toLocaleString()}
              </span>
            </div>
            <div className="receipt-row total">
              <span className="receipt-label">Total:</span>
              <span className="receipt-value">${receipt.total.toFixed(2)}</span>
            </div>
          </div>
          <button onClick={onClose} className="close-receipt-btn">
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Checkout</h2>
        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="form-group">
            <label htmlFor="customerName">Full Name</label>
            <input
              type="text"
              id="customerName"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="Enter your full name"
              disabled={loading}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="customerEmail">Email Address</label>
            <input
              type="email"
              id="customerEmail"
              name="customerEmail"
              value={formData.customerEmail}
              onChange={handleChange}
              placeholder="Enter your email"
              disabled={loading}
              required
            />
          </div>
          <div className="checkout-total">
            <span>Total Amount:</span>
            <span className="total-amount">${total.toFixed(2)}</span>
          </div>
          {error && <div className="error-message">{error}</div>}
          <div className="modal-actions">
            <button
              type="button"
              onClick={onClose}
              className="cancel-btn"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CheckoutModal;