import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Container from "../components/common/Container.jsx";
import BookForm from "../components/BookForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { getBook, updateBook } from "../services/bookService.js";
import { bookToFormValues, formValuesToBook, isOwner } from "../utils/bookUtils.js";
import "./Auth.css";

/** Edit Book page: loads GET /api/books/:id and saves with PUT /api/books/:id (owner only). */
function EditBook() {
  const { id } = useParams(); // this is the book's MongoDB _id
  const { user } = useAuth();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError("");
    getBook(id)
      .then((data) => active && setBook(data))
      .catch((error) => active && setLoadError(error.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (values) => {
    const updated = await updateBook(book._id, formValuesToBook(values));
    navigate("/", { state: { notice: `"${updated.title}" was updated.` } });
  };

  let content;
  if (loading) {
    content = <p className="auth__subtitle">Loading book...</p>;
  } else if (loadError) {
    content = (
      <p className="auth__notice auth__notice--error" role="alert">
        {loadError} <Link to="/">Back to books</Link>
      </p>
    );
  } else if (!user) {
    content = (
      <p className="auth__subtitle">
        Please <Link to="/login">log in</Link> to edit your books.
      </p>
    );
  } else if (!isOwner(user, book)) {
    content = (
      <p className="auth__notice auth__notice--error" role="alert">
        Only the owner can edit this book. <Link to="/">Back to books</Link>
      </p>
    );
  } else {
    content = (
      <>
        <p className="auth__subtitle">Update the details of “{book.title}”.</p>
        <BookForm
          key={book._id}
          initialValues={bookToFormValues(book)}
          submitLabel="Save changes"
          submittingLabel="Saving..."
          onSubmit={handleSubmit}
        />
      </>
    );
  }

  return (
    <section className="auth book-page">
      <Container size="narrow">
        <div className="auth__card">
          <h1 className="auth__title">Edit book</h1>
          {content}
        </div>
      </Container>
    </section>
  );
}

export default EditBook;
