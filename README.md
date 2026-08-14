# ShopEase - E-Commerce Web Application

A full-stack e-commerce web application developed using React, Node.js, Express.js and MongoDB.

## Features

- User Registration and Login
- JWT Authentication
- Product Browsing
- Product Search
- Category Filtering
- Product Sorting
- Shopping Cart
- Checkout
- Order Management
- Order History
- Admin Dashboard
- Product Management
- Order Status Management
- Razorpay Test Mode Payment Integration
- MongoDB Database
- REST API

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- JWT
- Mongoose

### Database
- MongoDB

### Payment
- Razorpay Test Mode

## Project Structure

ecommerce_web_application/
├── client/
└── server/

## Installation

### Clone Repository

git clone YOUR_GITHUB_REPOSITORY_URL

cd ecommerce-web-application

### Backend

cd server
npm install

Create a `.env` file using `.env.example`.

Then run:

npm run seed
npm run dev

### Frontend

Open another terminal:

cd client
npm install
npm run dev

## Environment Variables

See `.env.example`.

Do not commit `.env` because it contains private credentials.

## Admin Account

The project provides a demo admin account through the seed script.

## Payment

Razorpay is configured for Test Mode. No real transactions are performed.

## API

The backend provides REST APIs for:

- Authentication
- Products
- Cart
- Orders
- Admin
- Payments

## Future Enhancements

- Product reviews
- Wishlist
- Email notifications
- Advanced analytics
- Cloud deployment
