const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: String,
  description: String,
});

const CategoryModel = mongoose.model("CategoryModel", categorySchema);
module.exports = CategoryModel;
