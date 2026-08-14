# ShopEase — Task 4 E-Commerce Web Application

A full-stack e-commerce platform built with React, Node.js, Express, MongoDB and Razorpay Test Mode.

## Features
- User registration and JWT login
- 12 attractive sample products with images, categories, prices, ratings and stock
- Search, category filtering and sorting
- Shopping cart
- Checkout and Razorpay test-mode payment
- Order history and payment status
- Protected admin dashboard
- Admin product add/edit/delete
- Admin order management and status updates
- Dashboard statistics for products, orders, users and paid revenue

## Requirements
- Node.js 18+ (Node 22 works)
- MongoDB service running locally
- Razorpay test account/keys for payment demo

## Run the backend
1. Open a terminal in `server`.
2. Install packages:
   `npm install`
3. Create `.env` from `.env.example`.
4. Set MongoDB and Razorpay values. Example:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_db
JWT_SECRET=change_this_secret
CLIENT_URL=http://localhost:5173
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxx
ADMIN_EMAIL=admin@shopease.local
ADMIN_PASSWORD=Admin@12345
```

5. Seed products and the demo admin:
   `npm run seed`
6. Start the API:
   `npm run dev`

The API runs at `http://localhost:5000`.

## Run the frontend
In another terminal:

```powershell
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## Demo admin
Default seeded credentials:
- Email: `admin@shopease.local`
- Password: `Admin@12345`

For a real submission, change these values in `.env` before seeding.

## Razorpay Test Mode
Create/use a Razorpay test-mode account and place the test `KEY_ID` and `KEY_SECRET` in `server/.env`. The browser checkout uses Razorpay Checkout in test mode. No real money is charged.

The backend verifies the Razorpay signature using HMAC-SHA256 before creating the paid order. Do not put the Razorpay secret key in the frontend.

## API overview
- `POST /api/auth/register` — register
- `POST /api/auth/login` — login
- `GET /api/products` — list/search products
- `POST/PUT/DELETE /api/products...` — admin product management
- `GET/POST/DELETE /api/cart...` — cart
- `GET /api/orders` — customer orders; admins see all orders
- `PUT /api/orders/:id/status` — admin order status
- `GET /api/orders/admin/stats` — admin dashboard statistics
- `GET /api/payments/config` — payment configuration status
- `POST /api/payments/create-order` — create Razorpay order
- `POST /api/payments/verify` — verify payment and create paid order

## Payment flow
`Cart → Checkout → Backend creates Razorpay order → Razorpay Test Checkout → Backend verifies signature → Paid order stored in MongoDB → Cart cleared`

## Project structure
```text
ecommerce_web_application/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       └── styles.css
├── server/
│   └── src/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── scripts/
└── docs/
```
