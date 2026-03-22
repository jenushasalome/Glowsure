const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Cart = require("../models/Cart");
const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

const router = express.Router();


router.post("/register", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  const user = new User({...req.body, password: hashed});
  await user.save();
  res.json({ message: "User Registered" });
});


router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) {
    return res.json({ message: "User not found" });
  }

  const valid = await bcrypt.compare(req.body.password, user.password);

  if (!valid) {
    return res.json({ message: "Invalid password" });
  }

  res.json({
    message: "Login Success",
    user: user
  });
});

router.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});


router.post("/order", async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.json({ message: "Order Placed Successfully" });
});


router.get("/orders/:userId", async (req, res) => {
  const orders = await Order.find({ userId: req.params.userId });
  res.json(orders);
});

router.post("/add-cart", async (req, res) => {
  const { userId, productId } = req.body;

  const existing = await Cart.findOne({ userId, productId });

  if (existing) {
    existing.quantity += 1;
    await existing.save();
  } else {
    await Cart.create({ userId, productId });
  }

  res.json({ message: "Added to Cart" });
});

router.get("/cart/:userId", async (req, res) => {
  const cartItems = await Cart.find({ userId: req.params.userId });

  const detailedCart = [];

  for (let item of cartItems) {
    const product = await Product.findById(item.productId);

    detailedCart.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: item.quantity
    });
  }

  res.json(detailedCart);
});

router.post("/place-order", async (req, res) => {
  const { userId } = req.body;

  const cartItems = await Cart.find({ userId });

  let products = [];
  let total = 0;

  for (let item of cartItems) {
    const product = await Product.findById(item.productId);

    products.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: item.quantity
    });

    total += product.price * item.quantity;
  }

  await Order.create({ userId, products, total });

  await Cart.deleteMany({ userId });

  res.json({ message: "Order Placed Successfully" });
});
module.exports = router;