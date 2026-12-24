import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Container from "../components/common/Container.jsx";
import BookList from "../components/BookList.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { deleteBook, getBooks } from "../services/bookService.js";
import "./Home.css";
import "../components/Controls.css";
import SearchBar from "../components/SearchBar.jsx";
import Filter from "../components/Filter.jsx";
import Sort from "../components/Sort.jsx";

/**
 * Home page (Member 2).
 * - Loads the books from the API (GET /api/books) into React state.
 * - Passes them to BookList through props.
 * - Books Management: owners can edit/delete their books (DELETE /api/books/:id).
 *
 * NOTE FOR MEMBER 3: search / filter / sort go here.
 *   1. Add your own state (searchText, category, sortBy) below.
 *   2. Put your <SearchBar />, <Filter />, <Sort /> inside the "controls" section.
 *   3. Build `visibleBooks` with books.filter(...).sort(...) and pass it to <BookList />.
 */
function Home() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // The books live in React state, loaded from the backend.
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [notice, setNotice] = useState(location.state?.notice ? { type: "info", text: location.state.notice } : null);

  const loadBooks = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const data = await getBooks();
      setBooks(Array.isArray(data) ? data : []);
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  // Clear the one-time notice from the route state (e.g. after add/edit) so it does not come back on refresh.
  useEffect(() => {
    if (location.state?.notice) navigate(location.pathname, { replace: true, state: null });
  }, [location, navigate]);

  async function handleDelete(book) {
    if (!window.confirm(`Delete "${book.title}"? This cannot be undone.`)) return;
    try {
      await deleteBook(book._id);
      setSavedIds((current) => current.filter((savedId) => savedId !== book._id));
      setNotice({ type: "info", text: `"${book.title}" was deleted.` });
      await loadBooks();
    } catch (error) {
      setNotice({ type: "error", text: error.message });
    }
  }

  // ids of books the user pressed "Save" on.
  const [savedIds, setSavedIds] = useState([]);

  // Behavior passed down to BookCard through BookList: add or remove an id.
  function handleToggleSave(id) {
    setSavedIds((current) =>
      current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id]
    );
  }

  const [searchText, setSearchText] = useState("");
const [category, setCategory] = useState("All");
const [sortBy, setSortBy] = useState("title");

const categories = [...new Set(books.map((b) => b.category).filter(Boolean))];

const visibleBooks = books
  .filter((b) =>
    `${b.title ?? ""} ${b.author ?? ""}`.toLowerCase().includes(searchText.toLowerCase())
  )
  .filter((b) => category === "All" || b.category === category)
  .sort((a, b) =>
    sortBy === "title"
      ? (a.title ?? "").localeCompare(b.title ?? "")
      : (Number(b[sortBy]) || 0) - (Number(a[sortBy]) || 0)
  );

  return (
    <>
      <section className="home-hero">
        <Container>
          <p className="home-hero__eyebrow">Read. Swap. Repeat.</p>
          <h1 className="home-hero__title">Find your next book on the Swap Shelf</h1>
          <p className="home-hero__text">
            Browse books shared by readers near you and save the ones you would like to swap for.
          </p>
        </Container>
      </section>

      <section className="home-books">
        <Container>
          {/* Member 3: search, filter and sort controls go inside this div */}
          <div className="home-books__controls" />

           <SearchBar search={searchText} setSearch={setSearchText} />
           <Filter genre={category} setGenre={setCategory} genres={categories} />
           <Sort sortBy={sortBy} setSortBy={setSortBy} />
          <div className="home-books__header">
            <h2 className="home-books__title">Available books</h2>
            <div className="home-books__actions">
              <p className="home-books__count">
                {visibleBooks.length} {visibleBooks.length === 1 ? "book" : "books"} · {savedIds.length} saved
              </p>
              {user && (
                <Link to="/books/new" className="btn btn--primary">
                  + Add a book
                </Link>
              )}
            </div>
          </div>

          {notice && (
            <p className={`home-books__notice home-books__notice--${notice.type}`} role="status">
              {notice.text}
            </p>
          )}

          {loading ? (
            <p className="home-books__state">Loading books...</p>
          ) : loadError ? (
            <div className="home-books__state home-books__state--error" role="alert">
              <p>Could not load books: {loadError}</p>
              <button type="button" className="btn btn--secondary" onClick={loadBooks}>
                Try again
              </button>
            </div>
          ) : books.length === 0 ? (
            <p className="home-books__state">No books on the shelf yet.{user ? " Be the first to add one!" : ""}</p>
          ) : (
            <BookList
              books={visibleBooks}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              currentUser={user}
              onDelete={handleDelete}
            />
          )}
        </Container>
      </section>
    </>
  );
}

export default Home;
