/**
 * Helpers for the Books Management frontend.
 * Books from MongoDB use `_id` (never `id`).
 */

/** The book owner can be a plain ObjectId string or a populated user object. */
export function getOwnerId(book) {
  if (!book || book.owner == null) return null;
  return typeof book.owner === "object" ? String(book.owner._id ?? book.owner.id ?? "") : String(book.owner);
}

/** The auth API returns the user as { id, name, email }. */
export function getUserId(user) {
  if (!user) return null;
  return String(user.id ?? user._id ?? "");
}

/** True only when the logged-in user owns the book. The backend still enforces this. */
export function isOwner(user, book) {
  const userId = getUserId(user);
  const ownerId = getOwnerId(book);
  return Boolean(userId && ownerId && userId === ownerId);
}

export const CONDITIONS = ["Like new", "Good", "Fair"];

export const EMPTY_BOOK = {
  title: "",
  author: "",
  category: "",
  year: "",
  rating: "",
  condition: "Good",
  city: "",
  color: "#2f5d4a",
  cover: "",
  description: "",
};

/** Turns an API book into form values (all strings). */
export function bookToFormValues(book) {
  return {
    title: book.title ?? "",
    author: book.author ?? "",
    category: book.category ?? "",
    year: book.year ?? "",
    rating: book.rating ?? "",
    condition: book.condition ?? "Good",
    city: book.city ?? "",
    color: book.color || EMPTY_BOOK.color,
    cover: book.cover ?? "",
    description: book.description ?? "",
  };
}

/** Turns form values into the request body (only fields from the Book model). */
export function formValuesToBook(values) {
  return {
    title: values.title.trim(),
    author: values.author.trim(),
    category: values.category.trim(),
    year: values.year === "" ? null : Number(values.year),
    rating: values.rating === "" ? null : Number(values.rating),
    condition: values.condition || "Good",
    city: values.city.trim(),
    color: values.color,
    cover: values.cover.trim(),
    description: values.description.trim(),
  };
}

/** Client-side checks that mirror the Mongoose schema. */
export function validateBook(values) {
  const errors = {};
  const currentYear = new Date().getFullYear();

  if (!values.title.trim()) errors.title = "Title is required.";
  if (!values.author.trim()) errors.author = "Author is required.";
  if (!values.category.trim()) errors.category = "Category is required.";

  if (values.year !== "") {
    const year = Number(values.year);
    if (!Number.isInteger(year) || year < 0 || year > currentYear) {
      errors.year = `Year must be a whole number up to ${currentYear}.`;
    }
  }

  if (values.rating !== "") {
    const rating = Number(values.rating);
    if (Number.isNaN(rating) || rating < 0 || rating > 5) {
      errors.rating = "Rating must be between 0 and 5.";
    }
  }

  if (values.cover.trim()) {
    try {
      const url = new URL(values.cover.trim());
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch {
      errors.cover = "Cover must be a valid image URL (http or https).";
    }
  }

  return errors;
}
