const { v4: uuidv4 } = require('uuid');
const Order = require('../models/Order');
const Cart = require('../models/Cart');

const checkout = async (req, res) => {
  try {
    const { customerName, customerEmail } = req.body;

    if (!customerName || !customerEmail) {
      return res.status(400).json({
        success: false,
        message: 'Customer name and email are required'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }

    const cartItems = await Cart.find({}).populate('productId');

    if (cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    let total = 0;
    cartItems.forEach(item => {
      if (item.productId) {
        total += item.productId.price * item.quantity;
      }
    });

    const orderId = uuidv4();
    const timestamp = Date.now();

    const order = await Order.create({
      orderId,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      total: parseFloat(total.toFixed(2)),
      timestamp
    });

    await Cart.deleteMany({});

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: {
        id: order.orderId,
        total: order.total,
        timestamp: order.timestamp,
        customerName: order.customerName,
        customerEmail: order.customerEmail
      }
    });
  } catch (error) {
    console.error('Error processing checkout:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing checkout',
      error: error.message
    });
  }
};

module.exports = {
  checkout
};