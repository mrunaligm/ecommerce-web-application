# Database Schema

MongoDB database: `ecommerce_db`

## users
- `_id`: ObjectId
- `name`: String
- `email`: String, unique
- `password`: String, bcrypt hash
- `isAdmin`: Boolean
- timestamps

## products
- `_id`: ObjectId
- `name`: String
- `description`: String
- `price`: Number
- `image`: String
- `category`: String
- `stock`: Number
- `rating`: Number
- timestamps

## carts
- `_id`: ObjectId
- `user`: ObjectId → users
- `items.product`: ObjectId → products
- `items.quantity`: Number
- timestamps

## orders
- `_id`: ObjectId
- `user`: ObjectId → users
- `items.product`: ObjectId → products
- `items.name`: String
- `items.quantity`: Number
- `items.price`: Number
- `shippingAddress`: embedded object
- `totalAmount`: Number
- `paymentStatus`: pending / paid / failed
- `orderStatus`: placed / processing / shipped / delivered / cancelled
- timestamps
