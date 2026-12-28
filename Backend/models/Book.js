const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 150 },
    author: { type: String, required: true, trim: true, maxlength: 150 },
    publishedYear: {
      type: Number,
      min: 0,
      max: new Date().getFullYear(),
      validate: {
        validator: (value) => value == null || Number.isInteger(value),
        message: "Published year must be a whole number",
      },
    },
    price: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
