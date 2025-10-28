import React, { useState } from 'react';
import '../styles/CartItem.css';

function CartItem({ item, onUpdateQuantity, onRemove }) {
  const [quantity, setQuantity] = useState(item.quantity);
  const [loading, setLoading] = useState(false);

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity < 1) return;
    setQuantity(newQuantity);
    setLoading(true);
    try {
      await onUpdateQuantity(item._id, newQuantity);
    } catch (error) {
      setQuantity(item.quantity);
      console.error('Error updating quantity:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async () => {
    setLoading(true);
    try {
      await onRemove(item._id);
    } catch (error) {
      console.error('Error removing item:', error);
      setLoading(false);
    }
  };

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      <div className="cart-item-details">
        <h3 className="cart-item-name">{item.name}</h3>
        <p className="cart-item-price">${item.price.toFixed(2)}</p>
      </div>
      <div className="cart-item-actions">
        <div className="cart-quantity-selector">
          <button
            onClick={() => handleQuantityChange(quantity - 1)}
            className="cart-quantity-btn"
            disabled={loading || quantity <= 1}
          >
            -
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value) || 1;
              handleQuantityChange(val);
            }}
            className="cart-quantity-input"
            min="1"
            disabled={loading}
          />
          <button
            onClick={() => handleQuantityChange(quantity + 1)}
            className="cart-quantity-btn"
            disabled={loading}
          >
            +
          </button>
        </div>
        <div className="cart-item-total">
          <span className="item-total-label">Total:</span>
          <span className="item-total-price">${item.itemTotal.toFixed(2)}</span>
        </div>
        <button
          onClick={handleRemove}
          className="remove-btn"
          disabled={loading}
        >
          {loading ? 'Removing...' : 'Remove'}
        </button>
      </div>
    </div>
  );
}

export default CartItem;