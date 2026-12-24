import { API_BASE_URL } from "./authService.js";

/**
 * Books API service.
 * Uses the same base URL as authService and sends the session cookie
 * (credentials: "include") so the backend can identify the logged-in user.
 * Endpoints: GET/POST /api/books, GET/PUT/DELETE /api/books/:id
 */
async function request(path = "", options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/books${path}`, {
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Could not reach the server. Please check that the backend is running.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return data;
}

export function getBooks() {
  return request();
}

export function getBook(id) {
  return request(`/${encodeURIComponent(id)}`);
}

export function createBook(book) {
  return request("", { method: "POST", body: JSON.stringify(book) });
}

export function updateBook(id, book) {
  return request(`/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(book) });
}

export function deleteBook(id) {
  return request(`/${encodeURIComponent(id)}`, { method: "DELETE" });
}
