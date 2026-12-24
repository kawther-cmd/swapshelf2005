import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "./common/Button.jsx";
import { CONDITIONS, validateBook } from "../utils/bookUtils.js";
import "./common/FormField.css";
import "./BookForm.css";

const CATEGORY_SUGGESTIONS = ["Classic", "Fantasy", "Non-Fiction", "Science Fiction", "Self-Help", "Technology"];

/**
 * BookForm (Books Management)
 * Shared by the Add Book and Edit Book pages.
 * Props:
 *   initialValues - starting form values
 *   submitLabel   - text of the submit button
 *   onSubmit      - async function(values); throw an Error to show an API error
 */
function BookForm({ initialValues, submitLabel, submittingLabel, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    setApiError("");
    if (touched[name]) setErrors(validateBook(next));
  };

  const handleBlur = (event) => {
    setTouched((prev) => ({ ...prev, [event.target.name]: true }));
    setErrors(validateBook(values));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formErrors = validateBook(values);
    setErrors(formErrors);
    setTouched(Object.fromEntries(Object.keys(values).map((key) => [key, true])));
    if (Object.keys(formErrors).length > 0) {
      setApiError("Please fix the highlighted fields.");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setApiError(error.message);
      setSubmitting(false);
    }
  };

  const errorFor = (name) => (touched[name] ? errors[name] : "");

  const field = (name, label, input, required = false) => {
    const error = errorFor(name);
    return (
      <div className={"form-field" + (error ? " form-field--invalid" : "")}>
        <label htmlFor={name} className="form-field__label">
          {label}
          {required && <span className="book-form__required"> *</span>}
        </label>
        {input({
          id: name,
          name,
          value: values[name],
          onChange: handleChange,
          onBlur: handleBlur,
          "aria-invalid": error ? "true" : "false",
          "aria-describedby": error ? `${name}-error` : undefined,
          className: "form-field__input",
        })}
        {error && (
          <p id={`${name}-error`} className="form-field__error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <form className="book-form" onSubmit={handleSubmit} noValidate>
      {apiError && (
        <p className="auth__notice auth__notice--error" role="alert">
          {apiError}
        </p>
      )}

      {field("title", "Title", (props) => <input type="text" {...props} />, true)}
      {field("author", "Author", (props) => <input type="text" {...props} />, true)}

      <div className="book-form__row">
        {field(
          "category",
          "Category",
          (props) => (
            <>
              <input type="text" list="category-options" {...props} />
              <datalist id="category-options">
                {CATEGORY_SUGGESTIONS.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </>
          ),
          true
        )}
        {field("condition", "Condition", (props) => (
          <select {...props}>
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
            {!CONDITIONS.includes(values.condition) && values.condition && (
              <option value={values.condition}>{values.condition}</option>
            )}
          </select>
        ))}
      </div>

      <div className="book-form__row">
        {field("year", "Year", (props) => (
          <input type="number" min="0" max={new Date().getFullYear()} step="1" inputMode="numeric" {...props} />
        ))}
        {field("rating", "Rating (0–5)", (props) => (
          <input type="number" min="0" max="5" step="0.1" inputMode="decimal" {...props} />
        ))}
      </div>

      <div className="book-form__row">
        {field("city", "City", (props) => <input type="text" autoComplete="address-level2" {...props} />)}
        {field("color", "Cover color", (props) => (
          <input type="color" {...props} className="form-field__input book-form__color" />
        ))}
      </div>

      {field("cover", "Cover image URL", (props) => (
        <input type="url" placeholder="https://..." {...props} />
      ))}
      {field("description", "Description", (props) => <textarea rows="4" {...props} />)}

      <div className="book-form__actions">
        <Link to="/" className="btn btn--secondary">
          Cancel
        </Link>
        <Button type="submit" disabled={submitting}>
          {submitting ? submittingLabel : submitLabel}
        </Button>
      </div>
    </form>
  );
}

export default BookForm;
