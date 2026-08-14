# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication
### POST `/auth/register`
Body:
```json
{"name":"Mrunali","email":"mrunali@example.com","password":"password123"}
```

### POST `/auth/login`
Body:
```json
{"email":"mrunali@example.com","password":"password123"}
```

Returns a JWT token. Send it as:
`Authorization: Bearer <token>`

## Products
- GET `/products` — list products
- GET `/products/:id` — product details
- POST `/products` — admin create
- PUT `/products/:id` — admin update
- DELETE `/products/:id` — admin delete

Optional query parameters: `search`, `category`.

## Cart
- GET `/cart`
- POST `/cart/items` body: `{ "productId": "...", "quantity": 1 }`
- PUT `/cart/items/:productId` body: `{ "quantity": 2 }`
- DELETE `/cart/items/:productId`

## Orders
- GET `/orders`
- POST `/orders` body:
```json
{"shippingAddress":{"name":"Customer","address":"Street","city":"Bengaluru","postalCode":"560001","phone":"9999999999"}}
```
- PUT `/orders/:id/status` (admin) body: `{"status":"shipped"}`

## Payments
- POST `/payments/create-checkout-session`
- Requires Stripe configuration
- Body: `{ "items": [{"name":"Product","price":499,"quantity":1}] }`
