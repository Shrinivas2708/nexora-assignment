# E-Commerce Full-Stack Application

A complete full-stack e-commerce solution built with Node.js, Express, MongoDB, and React.

## Features

### Backend
- RESTful API with Express.js
- MongoDB database with Mongoose ODM
- Product management with seeded data
- Shopping cart functionality
- Order checkout with receipt generation
- Comprehensive error handling (400/404/500)
- Input validation
- CORS enabled
- Unit tests with Jest and Supertest

### Frontend
- Modern React application with React Router
- Responsive, mobile-first design
- Product grid with search and filtering
- Real-time shopping cart updates
- Quantity management
- Checkout flow with validation
- Order receipt modal
- Loading states and error handling
- React Testing Library tests

## Architecture

### Backend Architecture
```
backend/
├── config/          # Database configuration
├── models/          # Mongoose schemas (Product, Cart, Order)
├── controllers/     # Business logic layer
├── routes/          # API route definitions
├── middleware/      # Error handling middleware
├── utils/           # Helper functions (seed data)
├── tests/           # Unit tests
└── server.js        # Application entry point
```

### Frontend Architecture
```
frontend/
├── src/
│   ├── components/  # Reusable UI components
│   ├── pages/       # Route-level components
│   ├── services/    # API integration layer
│   └── App.js       # Main application component
```

### Data Flow
1. User interacts with React frontend
2. Frontend makes API calls via axios service layer
3. Express routes receive requests
4. Controllers process business logic
5. Mongoose models interact with MongoDB
6. Responses flow back through the stack
7. React updates UI based on response

## Prerequisites

- Node.js 14+ and npm
- MongoDB 4.4+ (local or cloud instance)

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd ecommerce-fullstack
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file:
```bash
cp .env.example .env
```

Update `.env` with your MongoDB connection string:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
NODE_ENV=development
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

Create a `.env` file:
```bash
cp .env.example .env
```

The default API URL is `http://localhost:5000/api`

## Running the Application

### Start MongoDB

If using local MongoDB:
```bash
mongod
```

Or use MongoDB Atlas (cloud) and update your connection string.

### Start Backend Server
```bash
cd backend
npm run dev
```

The server will start on http://localhost:5000

The database will be automatically seeded with 10 products on first run.

### Start Frontend

In a new terminal:
```bash
cd frontend
npm start
```

The application will open at http://localhost:3000

## API Endpoints

### Products
- `GET /api/products` - Get all products
  - Response: `{ success: true, count: number, data: Product[] }`

### Cart
- `GET /api/cart` - Get cart items and total
  - Response: `{ success: true, data: { items: CartItem[], total: number } }`
- `POST /api/cart` - Add item to cart
  - Body: `{ productId: string, quantity: number }`
  - Response: `{ success: true, message: string, data: CartItem }`
- `PUT /api/cart/:id` - Update cart item quantity
  - Body: `{ quantity: number }`
  - Response: `{ success: true, message: string, data: CartItem }`
- `DELETE /api/cart/:id` - Remove item from cart
  - Response: `{ success: true, message: string }`

### Checkout
- `POST /api/checkout` - Process order
  - Body: `{ customerName: string, customerEmail: string }`
  - Response: `{ success: true, message: string, data: { id: string, total: number, timestamp: number, customerName: string, customerEmail: string } }`

### Error Responses
All endpoints return errors in the format:
```json
{
  "success": false,
  "message": "Error description"
}
```

Status codes: 400 (Bad Request), 404 (Not Found), 500 (Server Error)

## Testing

### Backend Tests
```bash
cd backend
npm test
```

Tests cover:
- Product listing
- Adding items to cart
- Updating cart quantities
- Removing cart items
- Checkout process
- Validation and error handling

Test coverage report will be generated in `backend/coverage/`

### Frontend Tests
```bash
cd frontend
npm test
```

Press `a` to run all tests.

Tests cover:
- Adding items to cart
- Removing items from cart
- Cart total calculations
- Component rendering

## Building for Production

### Backend

The backend is production-ready. For deployment:

1. Set environment variables on your hosting platform
2. Ensure MongoDB connection string is secure
3. Set `NODE_ENV=production`
4. Run: `npm start`

### Frontend
```bash
cd frontend
npm run build
```

This creates an optimized production build in `frontend/build/`

Deploy the build folder to any static hosting service (Netlify, Vercel, AWS S3, etc.)

Update the API URL in the frontend `.env` to point to your production backend.

## Screenshots

_(Screenshots would be placed in a `/screenshots` directory)_

### Product Listing
![Products Page](screenshots/products.png)

### Shopping Cart
![Cart Page](screenshots/cart.png)

### Checkout Modal
![Checkout](screenshots/checkout.png)

### Order Receipt
![Receipt](screenshots/receipt.png)

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Jest & Supertest
- express-validator
- CORS
- UUID

### Frontend
- React 18
- React Router v6
- Axios
- React Testing Library
- CSS3 (responsive design)

## Development Tools

- nodemon (backend hot reload)
- React Scripts (frontend dev server)
- mongodb-memory-server (testing)

## Project Highlights

- **Production-Ready Code**: Clean architecture with separation of concerns
- **Error Handling**: Comprehensive validation and error responses
- **Testing**: Unit tests for critical backend and frontend functionality
- **Responsive Design**: Mobile-first CSS with breakpoints for all devices
- **Real-time Updates**: Cart badge and totals update immediately
- **User Experience**: Loading states, error messages, and success notifications
- **API Design**: RESTful endpoints with consistent response format
- **Database**: Proper schema design with relationships and validation
- **Security**: Input validation, error sanitization, CORS configuration

