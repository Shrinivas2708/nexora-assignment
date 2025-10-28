import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';
import CheckoutModal from '../components/CheckoutModal';
import { getCart, updateCartItem, removeFromCart, checkout } from '../services/api';
import '../styles/Cart.css';

function Cart() {
  const [cartData, setCartData] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await getCart();
      setCartData(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load cart. Please try again.');
      console.error('Error fetching cart:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (itemId, quantity) => {
    try {
      await updateCartItem(itemId, quantity);
      await fetchCart();
    } catch (err) {
      console.error('Error updating quantity:', err);
      throw err;
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      await removeFromCart(itemId);
      await fetchCart();
    } catch (err) {
      console.error('Error removing item:', err);
      throw err;
    }
  };

  const handleCheckout = async (formData) => {
    try {
      const response = await checkout(formData);
      return response.data;
    } catch (err) {
      console.error('Error during checkout:', err);
      throw err;
    }
  };

  const handleCheckoutComplete = () => {
    setShowCheckoutModal(false);
    navigate('/');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading cart...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-text">{error}</p>
        <button onClick={fetchCart} className="retry-btn">
          Retry
        </button>
      </div>
    );
  }

  if (cartData.items.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some products to get started!</p>
        <button onClick={() => navigate('/')} className="shop-now-btn">
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 className="page-title">Shopping Cart</h1>
      <div className="cart-content">
        <div className="cart-items">
          {cartData.items.map((item) => (
            <CartItem
              key={item._id}
              item={item}
              onUpdateQuantity={handleUpdateQuantity}
              onRemove={handleRemoveItem}
            />
          ))}
        </div>
        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${cartData.total.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${cartData.total.toFixed(2)}</span>
          </div>
          <button
            onClick={() => setShowCheckoutModal(true)}
            className="checkout-btn"
          >
            Proceed to Checkout
          </button>
          <button
            onClick={() => navigate('/')}
            className="continue-shopping-btn"
          >
            Continue Shopping
          </button>
        </div>
      </div>
      {showCheckoutModal && (
        <CheckoutModal
          total={cartData.total}
          onClose={handleCheckoutComplete}
          onCheckout={handleCheckout}
        />
      )}
    </div>
  );
}

export default Cart;