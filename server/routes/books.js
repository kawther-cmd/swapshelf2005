import express from "express";
import Book from "../models/book.js";
import requireAuth from "../middleware/requireAuth.js";

const router = express.Router();

// READ all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// READ one book
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(400).json({ message: "Invalid book id" });
  }
});

// CREATE a book (logged-in users only)
router.post("/", requireAuth, async (req, res) => {
  try {
    const book = await Book.create({ ...req.body, owner: req.userId });
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE a book (owner only)
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (book.owner.toString() !== req.userId) {
      return res.status(403).json({ message: "Only the owner can edit this book" });
    }
    const { owner, ...data } = req.body;
    Object.assign(book, data);
    await book.save();
    res.json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a book (owner only)
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (book.owner.toString() !== req.userId) {
      return res.status(403).json({ message: "Only the owner can delete this book" });
    }
    await book.deleteOne();
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(400).json({ message: "Invalid book id" });
  }
});

export default router;