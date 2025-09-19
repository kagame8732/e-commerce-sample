# E-commerce Electronics Shop

A full-stack e-commerce application built with Node.js, Express, PostgreSQL, TypeORM, and React.

## Features

- **User Authentication**: Registration, login, password reset with JWT tokens
- **Role-based Access Control**: Admin and Customer roles
- **Product Management**: CRUD operations with Cloudinary image upload
- **Category Management**: Organize products by categories
- **Shopping Cart**: Add/remove/update items
- **Order Management**: Place orders, track status, order history
- **Payment Integration**: Stripe payment processing
- **Email Notifications**: SendGrid integration for order confirmations
- **Admin Dashboard**: Manage products, orders, and users
- **Customer Dashboard**: View order history and profile

## Tech Stack

### Backend

- Node.js & Express
- TypeScript
- PostgreSQL with TypeORM
- JWT Authentication
- Cloudinary (image storage)
- Stripe (payments)
- SendGrid (email)
- Winston (logging)

### Frontend

- React with TypeScript
- Redux Toolkit (state management)
- React Router (routing)
- Tailwind CSS (styling)
- Vite (build tool)

## Quick Start

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL
- npm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd e-commerce
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cd backend
npm run setup:env
```

4. Update the `.env` file with your configuration:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/ecommerce_db
JWT_SECRET=your-super-secret-jwt-key
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
SENDGRID_API_KEY=SG.your_sendgrid_api_key
```

5. Run database migrations:

```bash
cd backend
npm run migration:run
```

6. Seed the database:

```bash
npm run seed
```

7. Start the development servers:

```bash
# From root directory
npm run dev
```

This will start both backend (port 5000) and frontend (port 3000) servers.

## Available Scripts

### Root Level

- `npm run dev` - Start both backend and frontend in development mode
- `npm run build` - Build both backend and frontend for production
- `npm run start` - Start the production backend server
- `npm run test` - Run tests for both backend and frontend

### Backend

- `npm run dev` - Start development server with nodemon
- `npm run build` - Build TypeScript to JavaScript
- `npm run start` - Start production server
- `npm run migration:generate` - Generate new migration
- `npm run migration:run` - Run pending migrations
- `npm run migration:revert` - Revert last migration
- `npm run seed` - Seed database with sample data
- `npm run setup:env` - Create .env file from template

### Frontend

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
e-commerce/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route controllers
│   │   ├── dto/            # Data Transfer Objects
│   │   ├── entities/       # TypeORM entities
│   │   ├── middlewares/    # Express middlewares
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utility functions
│   │   └── scripts/        # Database scripts
│   ├── migrations/         # Database migrations
│   └── logs/              # Application logs
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/         # Page components
│   │   ├── redux/         # Redux store and slices
│   │   ├── services/      # API services
│   │   └── utils/         # Utility functions
└── package.json           # Root package.json
```

## API Documentation

The API provides the following endpoints:

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/profile` - Get user profile

### Products

- `GET /api/products` - Get all products (with pagination, filtering)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Categories

- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create category (Admin only)
- `PUT /api/categories/:id` - Update category (Admin only)
- `DELETE /api/categories/:id` - Delete category (Admin only)

### Orders

- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user's orders
- `GET /api/orders/:id` - Get order by ID
- `GET /api/orders` - Get all orders (Admin only)
- `PUT /api/orders/:id/status` - Update order status (Admin only)

### Cart

- `POST /api/cart/add` - Add item to cart
- `DELETE /api/cart/remove/:productId` - Remove item from cart
- `PUT /api/cart/update/:productId` - Update cart item quantity
- `GET /api/cart` - Get cart contents

### Checkout

- `POST /api/checkout/create-payment-intent` - Create Stripe payment intent
- `POST /api/checkout/confirm-payment` - Confirm payment
- `POST /api/checkout/webhook` - Stripe webhook handler

## Environment Variables

### Backend (.env)

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://username:password@localhost:5432/ecommerce_db

# JWT
JWT_SECRET=your-super-secret-jwt-key-here

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLOUDINARY_UPLOAD_PRESET=your_upload_preset

# SendGrid
SENDGRID_API_KEY=SG.your_sendgrid_api_key
SENDGRID_FROM_EMAIL=noreply@yourdomain.com

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Admin Credentials
ADMIN_NAME=Admin User
ADMIN_EMAIL=admin@electronics.com
ADMIN_PASSWORD=admin123

# Test Customer Credentials
TEST_CUSTOMER_NAME=Test Customer
TEST_CUSTOMER_EMAIL=customer@test.com
TEST_CUSTOMER_PASSWORD=customer123
```

## Default Credentials

After running the seed script, you can use these credentials:

**Admin:**

- Email: admin@electronics.com
- Password: admin123

**Test Customer:**

- Email: customer@test.com
- Password: customer123

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
