# E-Commerce REST API with Payment Integration

A production-ready Node.js REST API backend with Express, MongoDB, JWT authentication, and Stripe payment integration. Built with TypeScript and following a modular MVC pattern.

## 🚀 Features

- **User Management**: Registration, login, and profile management with JWT authentication
- **Product Management**: Create, read, update, and delete products with categories
- **Order System**: Create orders, manage order status, and cancellations
- **Payment Integration**: Stripe payment processing with webhook support
- **Security**: Password hashing (bcryptjs), JWT tokens, CORS, Helmet, Zod validation
- **Error Handling**: Centralized error handling with custom error messages
- **Type Safety**: Full TypeScript support with interfaces
- **Modular Architecture**: Clean MVC pattern with separation of concerns

## 📋 Prerequisites

- Node.js v16 or higher
- MongoDB (local or MongoDB Atlas)
- Stripe account (test mode)
- npm or yarn package manager

## 🔧 Installation

### 1. Clone and Setup

```bash
git clone <repository-url>
cd task-ecommerce-backend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory with your configuration:

```env
# ===============================
# Server
# ===============================
PORT=5000
NODE_ENV=development

# ===============================
# Database
# ===============================
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/<database-name>

# Example for local MongoDB
# MONGODB_URI=mongodb://localhost:27017/ecommerce-api

# ===============================
# JWT
# ===============================
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d

# ===============================
# Stripe
# ===============================
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
STRIPE_WEBHOOK_SECRET=whsec_your_stripe_webhook_secret

# ===============================
# CORS
# ===============================
CORS_ORIGIN=http://localhost:3000

# ===============================
# Admin Credentials (Seed)
# ===============================
ADMIN_NAME=Super Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin@123
```

### 3. Get Stripe Keys

1. Create a Stripe account at https://stripe.com
2. Go to Developers > API Keys
3. Copy your test mode keys (sk_test_*, pk_test_*)
4. For webhook secret, create an endpoint and copy the signing secret

## 🚀 Running the Application

### Development Mode

```bash
npm run dev
```

The server will start on `http://localhost:5000`

### Production Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app.ts                  # Express app setup
├── server.ts               # Server entry point
└── app/
    ├── config/             # Configuration files
    │   ├── config.ts       # Environment variables
    │   └── db.ts           # MongoDB connection
    ├── interfaces/         # TypeScript interfaces
    │   └── index.ts
    ├── middlewares/        # Express middleware
    │   ├── auth.ts         # JWT authentication
    │   └── errorHandler.ts # Error handling & validation
    ├── modules/            # Modular feature structure
    │   ├── auth/
    │   │   ├── AuthController.ts
    │   │   ├── AuthRoute.ts
    │   │   └── AuthService.ts
    │   ├── product/
    │   │   ├── ProductController.ts
    │   │   ├── ProductModel.ts
    │   │   ├── ProductRoute.ts
    │   │   └── ProductService.ts
    │   ├── order/
    │   │   ├── OrderController.ts
    │   │   ├── OrderModel.ts
    │   │   ├── OrderRoute.ts
    │   │   └── OrderService.ts
    │   ├── payment/
    │   │   ├── PaymentController.ts
    │   │   ├── PaymentRoute.ts
    │   │   └── PaymentService.ts
    │   └── user/
    │       ├── UserModel.ts
    │       └── UserService.ts
    └── utils/              # Utility functions
        ├── errors.ts
        ├── seedAdmin.ts
        └── validation.ts
```

## 🔐 Authentication Flow

### 1. User Registration

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 2. User Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

### 3. Access Protected Routes

Include JWT token in Authorization header:

```http
GET /api/auth/profile
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 📦 API Endpoints

### Health & Webhook

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | Welcome endpoint | No |
| GET | `/api/health` | Health check | No |
| POST | `/api/payment/webhook` | Stripe webhook | Webhook Signature |

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/profile` | Get user profile | Yes |
| PUT | `/api/auth/profile` | Update user profile | Yes |

### Products

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/products` | List all products | No |
| GET | `/api/products/:id` | Get product details | No |
| GET | `/api/products/category/:category` | Get products by category | No |
| POST | `/api/products` | Create product | Yes (Admin) |
| PUT | `/api/products/:id` | Update product | Yes (Admin) |
| DELETE | `/api/products/:id` | Delete product | Yes (Admin) |

### Orders

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/orders` | Create order | Yes (User) |
| GET | `/api/orders` | Get all orders | Yes (Admin) |
| GET | `/api/orders/:id` | Get order details | Yes |
| GET | `/api/orders/user/my-orders` | Get user's orders | Yes |
| POST | `/api/orders/payment/initiate` | Initiate payment | Yes |
| PUT | `/api/orders/:id/status` | Update order status | Yes (Admin) |
| PUT | `/api/orders/:id/cancel` | Cancel order | Yes |

### Payments

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/payment/checkout` | Create checkout session | Yes |
| GET | `/api/payment/health` | Payment service health | No |

## 💳 Payment Integration Flow

### 1. Create Order

```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "productId": "507f1f77bcf86cd799439011",
      "quantity": 2
    },
    {
      "productId": "507f1f77bcf86cd799439012",
      "quantity": 1
    }
  ]
}
```

### 2. Initiate Payment

```http
POST /api/orders/payment/initiate
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderId": "507f1f77bcf86cd799439013"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment initiated successfully",
  "data": {
    "clientSecret": "pi_1234567890_secret_xyz"
  }
}
```

### 3. Create Checkout Session

```http
POST /api/payment/checkout
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "productId": "507f1f77bcf86cd799439011",
      "quantity": 2
    }
  ],
  "userId": "507f1f77bcf86cd799439010"
}
```

### 4. Complete Payment (Frontend)

Use the `clientSecret` with Stripe.js to confirm the payment from your frontend.

### 5. Webhook Handling

Stripe sends webhook events to:

```
POST http://yourdomain.com/api/payment/webhook
```

**Handled Events:**
- `payment_intent.succeeded` - Update order to "paid"
- `payment_intent.payment_failed` - Update order to "failed"
- `checkout.session.completed` - Handle successful checkout

## 🧪 Testing with Postman

### Quick Test Sequence

1. **Register User**: POST `/api/auth/register`
2. **Login**: POST `/api/auth/login` (Copy token from response)
3. **Get Products**: GET `/api/products`
4. **Create Order**: POST `/api/orders` (Use token in Authorization header)
5. **Create Checkout**: POST `/api/payment/checkout` (Use token)
6. **Initiate Payment**: POST `/api/orders/payment/initiate` (Use token)

### Sample Requests

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"Pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"Pass123"}'

# Get Products
curl -X GET http://localhost:5000/api/products

# Get Profile
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer <token>"
```

## 🔐 Security Practices

- ✅ Passwords hashed with bcryptjs (salt rounds: 10)
- ✅ JWT tokens for stateless authentication with configurable expiry
- ✅ CORS protection with configurable origins
- ✅ Helmet.js for HTTP security headers
- ✅ Request input validation using Zod schemas
- ✅ Stripe webhook signature verification
- ✅ Environment variables for sensitive data
- ✅ Centralized error handling without exposing internals

## 📊 Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (hashed, required),
  phone: String,
  address: String,
  city: String,
  country: String,
  zipCode: String,
  stripeCustomerId: String,
  role: String (enum: ['user', 'admin']),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Product Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  description: String (required),
  price: Number (required),
  image: String,
  category: String,
  stock: Number (required),
  sku: String (unique),
  stripePriceId: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Order Collection
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: 'User', required),
  items: [
    {
      product: ObjectId (ref: 'Product', required),
      quantity: Number (required),
      price: Number (required)
    }
  ],
  totalAmount: Number (required),
  status: String (enum: ['pending', 'paid', 'failed', 'cancelled', 'delivered'], default: 'pending'),
  paymentIntentId: String,
  paymentMethod: String,
  paymentStatus: String,
  shippingAddress: {
    address: String,
    city: String,
    country: String,
    zipCode: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 Deployment

### Using Vercel (Recommended)

1. Push code to GitHub
2. Visit https://vercel.com and import the repository
3. Set environment variables in Vercel dashboard
4. Vercel will auto-deploy on every git push

### Local Docker Deployment

```bash
# Build image
docker build -t ecommerce-api .

# Run container
docker run -p 5000:5000 \
  -e MONGODB_URI=mongodb://... \
  -e JWT_SECRET=your_secret \
  ecommerce-api
```

## 📝 Example Requests

### Create Product (Admin Only)

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 1299.99,
    "category": "electronics",
    "stock": 10,
    "image": "https://example.com/laptop.jpg",
    "sku": "LAPTOP-001"
  }'
```

### Create Order

```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "productId": "507f1f77bcf86cd799439011",
        "quantity": 2
      }
    ]
  }'
```

### Update Profile

```bash
curl -X PUT http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated",
    "phone": "+1234567890",
    "address": "123 Main St",
    "city": "New York",
    "country": "USA",
    "zipCode": "10001"
  }'
```

## 🤝 API Integration Example

Here's a complete flow from registration to payment:

```javascript
// 1. Register user
const registerRes = await fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'SecurePass123'
  })
});
const { data: { token } } = await registerRes.json();

// 2. Get products
const productsRes = await fetch('http://localhost:5000/api/products');
const products = await productsRes.json();

// 3. Create order
const orderRes = await fetch('http://localhost:5000/api/orders', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    items: [{ productId: products.data[0]._id, quantity: 1 }]
  })
});
const { data: { _id: orderId } } = await orderRes.json();

// 4. Create checkout session
const checkoutRes = await fetch('http://localhost:5000/api/payment/checkout', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    items: [{ productId: products.data[0]._id, quantity: 1 }],
    userId: userId
  })
});



