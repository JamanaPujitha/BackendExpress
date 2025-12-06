const express = require("express");
const router = express.Router();
const { getAllProducts, getProductById, createProduct } = require("./productcontroller");

router.get("/getAll", getAllProducts);
router.get("/getById/:id", getProductById);
router.post("/add", createProduct);

module.exports = router;
