const ProductModel = require("./schema");

const fetchAllProducts = () => {
  return ProductModel.find();
};

const fetchProductById = (id) => {
  return ProductModel.findOne({ id: id });
};

const addProduct = (product) => {
  return ProductModel.create(product);
};

module.exports = { fetchAllProducts, fetchProductById, addProduct };
