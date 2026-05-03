const mongoose = require("mongoose");

const fieldSchema = new mongoose.Schema({
  label: { type: String, required: true },
  type: { type: String, required: true }, // text, dropdown, number, textarea
  required: { type: Boolean, default: false },
  options: [String]
});

const formSchema = new mongoose.Schema({
  category: { type: String, required: true, unique: true },
  fields: [fieldSchema]
});

module.exports = mongoose.model("Form", formSchema);
