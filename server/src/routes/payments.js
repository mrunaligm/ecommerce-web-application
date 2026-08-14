import express from 'express';
import crypto from 'crypto';
import Razorpay from 'razorpay';
import { protect } from '../middleware/auth.js';
import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

const router = express.Router();

function getRazorpay() {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) return null;
  return new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });
}

router.get('/config', protect, (req, res) => {
  res.json({ enabled: Boolean(process.env.RAZORPAY_KEY_ID), keyId: process.env.RAZORPAY_KEY_ID || null });
});

router.post('/create-order', protect, async (req, res) => {
  try {
    const razorpay = getRazorpay();
    if (!razorpay) return res.status(503).json({ message: 'Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to server/.env.' });
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || !cart.items.length) return res.status(400).json({ message: 'Cart is empty' });
    for (const item of cart.items) {
      if (!item.product || item.quantity > item.product.stock) return res.status(400).json({ message: `Insufficient stock for ${item.product?.name || 'a product'}` });
    }
    const total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const rpOrder = await razorpay.orders.create({ amount: Math.round(total * 100), currency: 'INR', receipt: `shop_${Date.now()}`, notes: { userId: String(req.user._id) } });
    res.json({ id: rpOrder.id, amount: rpOrder.amount, currency: rpOrder.currency, keyId: process.env.RAZORPAY_KEY_ID });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.post('/verify', protect, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, shippingAddress } = req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) return res.status(400).json({ message: 'Incomplete Razorpay response' });
    const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest('hex');
    if (expected !== razorpay_signature) return res.status(400).json({ message: 'Payment signature verification failed' });

    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || !cart.items.length) return res.status(400).json({ message: 'Cart is empty' });
    for (const item of cart.items) {
      if (!item.product || item.quantity > item.product.stock) return res.status(400).json({ message: `Insufficient stock for ${item.product?.name || 'a product'}` });
    }
    const items = cart.items.map(i => ({ product: i.product._id, name: i.product.name, quantity: i.quantity, price: i.product.price }));
    const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    for (const item of cart.items) await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.quantity } });
    const order = await Order.create({ user: req.user._id, items, totalAmount, shippingAddress: shippingAddress || {}, paymentStatus: 'paid', orderStatus: 'placed', razorpayOrderId: razorpay_order_id, razorpayPaymentId: razorpay_payment_id, razorpaySignature: razorpay_signature });
    cart.items = [];
    await cart.save();
    res.status(201).json(order);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

export default router;
