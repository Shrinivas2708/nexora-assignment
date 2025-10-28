const Product = require('../models/Product');

const seedProducts = async () => {
  try {
    const count = await Product.countDocuments();
    
    if (count > 0) {
      console.log('Products already seeded');
      return;
    }

    const products = [
      {
        name: 'Wireless Headphones',
        description: 'Premium noise-canceling wireless headphones with 30-hour battery life',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        category: 'Electronics',
        stock: 50
      },
      {
        name: 'Smart Watch',
        description: 'Fitness tracker with heart rate monitor and GPS',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        category: 'Electronics',
        stock: 30
      },
      {
        name: 'Laptop Stand',
        description: 'Ergonomic aluminum laptop stand for better posture',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
        category: 'Accessories',
        stock: 100
      },
      {
        name: 'Mechanical Keyboard',
        description: 'RGB backlit mechanical keyboard with blue switches',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
        category: 'Electronics',
        stock: 45
      },
      {
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with precision tracking',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
        category: 'Accessories',
        stock: 80
      },
      {
        name: 'USB-C Hub',
        description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
        category: 'Accessories',
        stock: 60
      },
      {
        name: 'Portable SSD',
        description: '1TB portable external SSD with USB-C connectivity',
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500',
        category: 'Storage',
        stock: 40
      },
      {
        name: 'Webcam HD',
        description: '1080p HD webcam with auto-focus and built-in microphone',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?w=500',
        category: 'Electronics',
        stock: 35
      },
      {
        name: 'Phone Stand',
        description: 'Adjustable phone stand for desk with cable management',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500',
        category: 'Accessories',
        stock: 120
      },
      {
        name: 'Bluetooth Speaker',
        description: 'Portable waterproof Bluetooth speaker with 12-hour battery',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
        category: 'Electronics',
        stock: 55
      }
    ];

    await Product.insertMany(products);
    console.log('Products seeded successfully');
  } catch (error) {
    console.error('Error seeding products:', error);
  }
};

module.exports = seedProducts;