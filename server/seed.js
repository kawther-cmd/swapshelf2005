import mongoose from "mongoose";
import dotenv from "dotenv";
import Book from "./models/book.js";
import books from "../src/data/books.js";

dotenv.config();

// temporary owner, the same fake id used in requireAuth.js
const OWNER_ID = "000000000000000000000001";

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Book.deleteMany({});
  const data = books.map(({ id, ...rest }) => ({ ...rest, owner: OWNER_ID }));
  await Book.insertMany(data);
  console.log(`Added ${data.length} books`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});