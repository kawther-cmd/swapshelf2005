import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    year: { type: Number },
    rating: { type: Number, min: 0, max: 5 },
    condition: { type: String, default: "Good" },
    city: { type: String },
    color: { type: String },
    cover: { type: String },
    description: { type: String },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Book", bookSchema);