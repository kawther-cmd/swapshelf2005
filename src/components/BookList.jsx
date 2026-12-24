import BookCard from "./BookCard.jsx";
import { isOwner } from "../utils/bookUtils.js";
import "./BookList.css";

/**
 * BookList (Member 2)
 * Receives an ARRAY of books and shows one BookCard for each.
 * Props:
 *   books        - array of book objects to display
 *   savedIds     - array of ids of saved books
 *   onToggleSave - function passed down to every BookCard
 *   currentUser  - logged-in user (or null), used to show owner-only actions
 *   onDelete     - function(book) called when the owner deletes a book
 */
function BookList({ books, savedIds, onToggleSave, currentUser, onDelete }) {
  // Empty state: needed when search/filter (Member 3) finds nothing.
  if (books.length === 0) {
    return <p className="book-list__empty">No books match your search. Try something else.</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard
          key={book._id}
          book={book}
          isSaved={savedIds.includes(book._id)}
          onToggleSave={onToggleSave}
          canManage={isOwner(currentUser, book)}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default BookList;
