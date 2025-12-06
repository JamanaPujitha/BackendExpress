const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
    id : Number,
  name: String,
  price: Number
});

const ProductModel =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);

module.exports = ProductModel;