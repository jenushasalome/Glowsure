const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: String,
  products: [
    {
      productId: String,
      name: String,
      price: Number,
      quantity: Number
    }
  ],
  total: Number,
  status: { type: String, default: "Placed" },
  paymentMethod: { type: String, default: "COD" }
});

module.exports = mongoose.model("Order", orderSchema);