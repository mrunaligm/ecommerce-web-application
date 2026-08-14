import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
dotenv.config();
await mongoose.connect(process.env.MONGO_URI);
await Product.deleteMany({});
await Product.insertMany([
{name:'Wireless Headphones',description:'Premium over-ear Bluetooth headphones with immersive sound.',price:2499,category:'Electronics',stock:20,rating:4.6,image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'},
{name:'Smart Watch',description:'Fitness smartwatch with health tracking and notifications.',price:3999,category:'Electronics',stock:15,rating:4.5,image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'},
{name:'Laptop Backpack',description:'Water-resistant backpack with padded laptop compartment.',price:1299,category:'Fashion',stock:30,rating:4.4,image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800'},
{name:'Running Shoes',description:'Lightweight running shoes designed for everyday comfort.',price:2199,category:'Footwear',stock:25,rating:4.7,image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'},
{name:'Classic Wrist Watch',description:'Minimal analog watch with a timeless stainless-steel finish.',price:2899,category:'Fashion',stock:12,rating:4.3,image:'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800'},
{name:'Sunglasses',description:'Stylish UV-protection sunglasses for everyday outdoor use.',price:999,category:'Fashion',stock:40,rating:4.2,image:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800'},
{name:'Ceramic Coffee Mug',description:'Elegant ceramic mug for coffee, tea and hot drinks.',price:499,category:'Home',stock:50,rating:4.5,image:'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=800'},
{name:'Desk Lamp',description:'Modern adjustable LED desk lamp for study and workspaces.',price:1199,category:'Home',stock:18,rating:4.4,image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800'},
{name:'Bluetooth Speaker',description:'Portable wireless speaker with rich sound and compact design.',price:1799,category:'Electronics',stock:22,rating:4.6,image:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800'},
{name:'Travel Water Bottle',description:'Reusable insulated bottle for hot and cold drinks.',price:799,category:'Lifestyle',stock:35,rating:4.3,image:'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800'},
{name:'Cotton Hoodie',description:'Soft everyday hoodie with a comfortable relaxed fit.',price:1599,category:'Fashion',stock:28,rating:4.5,image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800'},
{name:'Wireless Keyboard',description:'Slim wireless keyboard for laptops and desktops.',price:1499,category:'Electronics',stock:17,rating:4.4,image:'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800'}
]);
const adminEmail = process.env.ADMIN_EMAIL || 'admin@shopease.local';
const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@12345';
const hash = await bcrypt.hash(adminPassword, 10);
await User.findOneAndUpdate({ email: adminEmail }, { name: 'ShopEase Admin', email: adminEmail, password: hash, isAdmin: true }, { upsert: true, new: true, setDefaultsOnInsert: true });
console.log('12 attractive sample products inserted');
console.log(`Admin login: ${adminEmail} / ${adminPassword}`);
await mongoose.disconnect();
