import { Link, useNavigate } from "react-router-dom";
import Container from "../components/common/Container.jsx";
import BookForm from "../components/BookForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { createBook } from "../services/bookService.js";
import { EMPTY_BOOK, formValuesToBook } from "../utils/bookUtils.js";
import "./Auth.css";

/** Add Book page: only logged-in users can create books (POST /api/books). */
function AddBook() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    const book = await createBook(formValuesToBook(values));
    // Home refetches GET /api/books on mount, so the list is refreshed.
    navigate("/", { state: { notice: `"${book.title}" was added to the shelf.` } });
  };

  return (
    <section className="auth book-page">
      <Container size="narrow">
        <div className="auth__card">
          <h1 className="auth__title">Add a book</h1>
          {user ? (
            <>
              <p className="auth__subtitle">Share a book you would like to swap.</p>
              <BookForm
                initialValues={EMPTY_BOOK}
                submitLabel="Add book"
                submittingLabel="Adding..."
                onSubmit={handleSubmit}
              />
            </>
          ) : (
            <p className="auth__subtitle">
              Please <Link to="/login">log in</Link> to add a book.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}

export default AddBook;
