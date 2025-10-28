const Cart = require('../models/Cart');
const Product = require('../models/Product');

const getCart = async (req, res) => {
  try {
    const cartItems = await Cart.find({}).populate('productId');
    
    let total = 0;
    const items = cartItems.map(item => {
      if (item.productId) {
        const itemTotal = item.productId.price * item.quantity;
        total += itemTotal;
        return {
          _id: item._id,
          productId: item.productId._id,
          name: item.productId.name,
          price: item.productId.price,
          image: item.productId.image,
          quantity: item.quantity,
          itemTotal: parseFloat(itemTotal.toFixed(2))
        };
      }
      return null;
    }).filter(item => item !== null);

    res.json({
      success: true,
      data: {
        items,
        total: parseFloat(total.toFixed(2))
      }
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching cart',
      error: error.message
    });
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required'
      });
    }

    const qty = parseInt(quantity) || 1;
    if (qty < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1'
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    if (product.stock < qty) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient stock'
      });
    }

    const existingCartItem = await Cart.findOne({ productId });

    if (existingCartItem) {
      existingCartItem.quantity += qty;
      await existingCartItem.save();
      const populated = await existingCartItem.populate('productId');
      
      res.json({
        success: true,
        message: 'Cart updated',
        data: {
          _id: populated._id,
          productId: populated.productId._id,
          name: populated.productId.name,
          price: populated.productId.price,
          image: populated.productId.image,
          quantity: populated.quantity
        }
      });
    } else {
      const cartItem = await Cart.create({
        productId,
        quantity: qty
      });
      const populated = await cartItem.populate('productId');
      
      res.status(201).json({
        success: true,
        message: 'Item added to cart',
        data: {
          _id: populated._id,
          productId: populated.productId._id,
          name: populated.productId.name,
          price: populated.productId.price,
          image: populated.productId.image,
          quantity: populated.quantity
        }
      });
    }
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding to cart',
      error: error.message
    });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;

    const cartItem = await Cart.findById(id);
    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: 'Cart item not found'
      });
    }

    await Cart.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Item removed from cart'
    });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing from cart',
      error: error.message
    });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    const qty = parseInt(quantity);
    if (isNaN(qty) || qty < 1) {
      return res.status(400).json({
        success: false,
        message: 'Invalid quantity'
      });
    }

    const cartItem = await Cart.findById(id).populate('productId');
    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: 'Cart item not found'
      });
    }

    if (cartItem.productId.stock < qty) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient stock'
      });
    }

    cartItem.quantity = qty;
    await cartItem.save();

    res.json({
      success: true,
      message: 'Cart item updated',
      data: {
        _id: cartItem._id,
        productId: cartItem.productId._id,
        name: cartItem.productId.name,
        price: cartItem.productId.price,
        quantity: cartItem.quantity
      }
    });
  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating cart',
      error: error.message
    });
  }
};

module.exports = {
  getCart,
  addToCart,
  removeFromCart,
  updateCartItem
};