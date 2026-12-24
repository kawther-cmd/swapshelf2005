import { useState } from "react";
import { Link } from "react-router-dom";
import "./BookCard.css";

/**
 * BookCard (Member 2)
 * Shows ONE book.
 * Props:
 *   book         - the book object (title, author, category, ...)
 *   isSaved      - true/false: is this book in the user's saved list?
 *   onToggleSave - a function (behavior) passed from Home; called with the book _id
 *   canManage    - true when the logged-in user owns this book (shows Edit / Delete)
 *   onDelete     - function(book) passed from Home
 */
function BookCard({ book, isSaved, onToggleSave, canManage = false, onDelete }) {
  // If the cover image fails to load, we show a colored box with the title instead.
  const [imageFailed, setImageFailed] = useState(false);
  const showFallback = imageFailed || !book.cover;

  return (
    <article className="book-card">
      <div className="book-card__cover" style={{ backgroundColor: book.color || "var(--color-primary)" }}>
        {showFallback ? (
          <span className="book-card__fallback">{book.title}</span>
        ) : (
          <img
            src={book.cover}
            alt={`Cover of ${book.title}`}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        )}
        {book.condition && <span className="book-card__condition">{book.condition}</span>}
      </div>

      <div className="book-card__body">
        <p className="book-card__category">{book.category}</p>
        <h3 className="book-card__title">{book.title}</h3>
        <p className="book-card__author">by {book.author}</p>
        <p className="book-card__description">{book.description}</p>

        <div className="book-card__meta">
          {book.rating != null && <span>★ {book.rating}</span>}
          {book.year != null && <span>{book.year}</span>}
          {book.city && <span>{book.city}</span>}
        </div>

        <button
          type="button"
          className={`book-card__save ${isSaved ? "book-card__save--active" : ""}`}
          onClick={() => onToggleSave(book._id)}
          aria-pressed={isSaved}
        >
          {isSaved ? "♥ Saved" : "♡ Save for swap"}
        </button>

        {canManage && (
          <div className="book-card__owner-actions">
            <Link to={`/books/${book._id}/edit`} className="book-card__action">
              Edit
            </Link>
            <button
              type="button"
              className="book-card__action book-card__action--danger"
              onClick={() => onDelete?.(book)}
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

export default BookCard;