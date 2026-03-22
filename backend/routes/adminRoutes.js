const express = require("express");
const Product = require("../models/Product");
const User = require("../models/User");
const Order = require("../models/Order");

const router = express.Router();


router.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (email === "admin@gmail.com" && password === "admin123") {
        res.json({ message: "Admin Login Success" });
    } else {
        res.json({ message: "Invalid Admin Credentials" });
    }
});


router.post("/add-product", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json({ message: "Product Added" });
});

router.get("/users", async (req, res) => {
    const users = await User.find();
    res.json(users);
});


router.get("/orders", async (req, res) => {
    const orders = await Order.find();
    res.json(orders);
});
router.put("/update-product/:id", async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Product Updated Successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/delete-product/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;