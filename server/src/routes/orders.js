import express from 'express';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, async (req, res) => {
  const filter = req.user.isAdmin ? {} : { user: req.user._id };
  res.json(await Order.find(filter).populate('user', 'name email').sort({ createdAt: -1 }));
});

router.post('/', protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || !cart.items.length) return res.status(400).json({ message: 'Cart is empty' });

    const items = cart.items.map(i => ({
      product: i.product._id, name: i.product.name, quantity: i.quantity, price: i.product.price
    }));
    const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    for (const item of cart.items) {
      if (item.quantity > item.product.stock)
        return res.status(400).json({ message: `Insufficient stock for ${item.product.name}` });
    }
    for (const item of cart.items)
      await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.quantity } });

    const order = await Order.create({
      user: req.user._id, items, totalAmount, shippingAddress: req.body.shippingAddress || {}
    });
    cart.items = [];
    await cart.save();
    res.status(201).json(order);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.get('/admin/stats', protect, adminOnly, async (req, res) => {
  const [products, orders, users, revenue] = await Promise.all([
    Product.countDocuments(),
    Order.countDocuments(),
    User.countDocuments(),
    Order.aggregate([{ $match: { paymentStatus: 'paid' } }, { $group: { _id: null, total: { $sum: '$totalAmount' } } }])
  ]);
  res.json({ products, orders, users, revenue: revenue[0]?.total || 0 });
});

router.put('/:id/status', protect, adminOnly, async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, { orderStatus: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

export default router;
