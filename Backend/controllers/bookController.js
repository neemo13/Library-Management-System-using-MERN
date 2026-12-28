const mongoose = require("mongoose");
const Book = require("../models/Book");

const allowedFields = ["title", "author", "publishedYear", "price"];

function validateBookPayload(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Request body must be a JSON object";
  }

  const keys = Object.keys(body);
  if (keys.some((key) => !allowedFields.includes(key))) {
    return "Only title, author, publishedYear and price are allowed";
  }
  if (partial && keys.length === 0) return "At least one field is required";
  if (!partial && (!Object.prototype.hasOwnProperty.call(body, "title") ||
      !Object.prototype.hasOwnProperty.call(body, "author") ||
      !Object.prototype.hasOwnProperty.call(body, "price"))) {
    return "Title, author and price are required";
  }

  for (const field of ["title", "author"]) {
    if (Object.prototype.hasOwnProperty.call(body, field) &&
        (typeof body[field] !== "string" || !body[field].trim())) {
      return `${field} must be a non-empty string`;
    }
    if (typeof body[field] === "string" && body[field].trim().length > 150) {
      return `${field} must be 150 characters or fewer`;
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, "price")) {
    if (typeof body.price !== "number" || !Number.isFinite(body.price) || body.price < 0) {
      return "Price must be a non-negative number";
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, "publishedYear") && body.publishedYear !== null && body.publishedYear !== "") {
    if (!Number.isInteger(body.publishedYear) || body.publishedYear < 0 || body.publishedYear > new Date().getFullYear()) {
      return `Published year must be a whole number between 0 and ${new Date().getFullYear()}`;
    }
  }
  return null;
}

function handleDatabaseError(res, error, action) {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }
  console.error(`${action} failed:`, error.message);
  return res.status(500).json({ message: `Unable to ${action.toLowerCase()} book` });
}

exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ title: 1 });
    return res.status(200).json(books);
  } catch (error) {
    return handleDatabaseError(res, error, "Fetch");
  }
};

exports.addBook = async (req, res) => {
  const validationError = validateBookPayload(req.body);
  if (validationError) return res.status(400).json({ message: validationError });

  try {
    const payload = { ...req.body };
    if (payload.publishedYear === "") payload.publishedYear = null;
    const book = await Book.create(payload);
    return res.status(201).json(book);
  } catch (error) {
    return handleDatabaseError(res, error, "Add");
  }
};

exports.updateBook = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid book ID" });
  }

  const validationError = validateBookPayload(req.body, { partial: true });
  if (validationError) return res.status(400).json({ message: validationError });

  try {
    const updates = { ...req.body };
    if (updates.publishedYear === "") updates.publishedYear = null;
    const updatedBook = await Book.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
      context: "query",
    });
    if (!updatedBook) return res.status(404).json({ message: "Book not found" });
    return res.status(200).json(updatedBook);
  } catch (error) {
    return handleDatabaseError(res, error, "Update");
  }
};

exports.deleteBook = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid book ID" });
  }
  try {
    const deletedBook = await Book.findByIdAndDelete(id);
    if (!deletedBook) return res.status(404).json({ message: "Book not found" });
    return res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    return handleDatabaseError(res, error, "Delete");
  }
};
