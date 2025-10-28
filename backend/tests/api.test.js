const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../server');
const Product = require('../models/Product');
const Cart = require('../models/Cart');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri);

  const products = [
    {
      name: 'Test Product 1',
      description: 'Test description 1',
      price: 99.99,
      image: 'https://example.com/image1.jpg',
      category: 'Test',
      stock: 10
    },
    {
      name: 'Test Product 2',
      description: 'Test description 2',
      price: 149.99,
      image: 'https://example.com/image2.jpg',
      category: 'Test',
      stock: 5
    }
  ];
  await Product.insertMany(products);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await Cart.deleteMany({});
});

describe('GET /api/products', () => {
  it('should return all products', async () => {
    const res = await request(app).get('/api/products');
    
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toBeInstanceOf(Array);
    expect(res.body.data.length).toBeGreaterThan(0);
  });
});

describe('Cart API', () => {
  it('should add item to cart', async () => {
    const products = await Product.find({});
    const productId = products[0]._id.toString();

    const res = await request(app)
      .post('/api/cart')
      .send({ productId, quantity: 2 });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.quantity).toBe(2);
  });

  it('should return 400 if productId is missing', async () => {
    const res = await request(app)
      .post('/api/cart')
      .send({ quantity: 1 });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('should return 404 if product not found', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app)
      .post('/api/cart')
      .send({ productId: fakeId.toString(), quantity: 1 });

    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  it('should get cart items', async () => {
    const products = await Product.find({});
    const productId = products[0]._id.toString();

    await request(app)
      .post('/api/cart')
      .send({ productId, quantity: 1 });

    const res = await request(app).get('/api/cart');

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.items).toBeInstanceOf(Array);
    expect(res.body.data.items.length).toBe(1);
    expect(res.body.data.total).toBeGreaterThan(0);
  });

  it('should remove item from cart', async () => {
    const products = await Product.find({});
    const productId = products[0]._id.toString();

    const addRes = await request(app)
      .post('/api/cart')
      .send({ productId, quantity: 1 });

    const cartItemId = addRes.body.data._id;

    const res = await request(app).delete(`/api/cart/${cartItemId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('should return 404 when removing non-existent cart item', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app).delete(`/api/cart/${fakeId}`);

    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });
});

describe('POST /api/checkout', () => {
  it('should process checkout successfully', async () => {
    const products = await Product.find({});
    const productId = products[0]._id.toString();

    await request(app)
      .post('/api/cart')
      .send({ productId, quantity: 1 });

    const res = await request(app)
      .post('/api/checkout')
      .send({
        customerName: 'John Doe',
        customerEmail: 'john@example.com'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    expect(res.body.data.total).toBeGreaterThan(0);
    expect(res.body.data.timestamp).toBeDefined();
  });

  it('should return 400 if cart is empty', async () => {
    const res = await request(app)
      .post('/api/checkout')
      .send({
        customerName: 'John Doe',
        customerEmail: 'john@example.com'
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('should return 400 if customer details are missing', async () => {
    const res = await request(app)
      .post('/api/checkout')
      .send({});

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('should return 400 if email is invalid', async () => {
    const products = await Product.find({});
    const productId = products[0]._id.toString();

    await request(app)
      .post('/api/cart')
      .send({ productId, quantity: 1 });

    const res = await request(app)
      .post('/api/checkout')
      .send({
        customerName: 'John Doe',
        customerEmail: 'invalid-email'
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });
});