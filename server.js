const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes");

const app = express();
app.use(express.json());

// Mongo DB Connection
const MONGO_URL = "mongodb+srv://jamanapujitha_db_user:wQy1BApBmXcI1kjy@cluster0.6vtx7hb.mongodb.net/?appName=Cluster0"
mongoose.connect(MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("Mongo Error:", err));

app.use("/products", productRoutes);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
