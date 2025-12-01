const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true, // title is required
      trim: true,
    },
    author: {
      type: String,
      required: true, // author is required
      trim: true,
    },
    isbn: {
      type: String,
      unique: true, // must be unique
      sparse: true, // allow null/undefined but enforce uniqueness when present
      trim: true,
    },
    publishedDate: {
      type: Date,
    },
    inStock: {
      type: Boolean,
      default: true, // default value
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt (nice for real apps)
  }
);

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;
