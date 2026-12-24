export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}/auth${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}

export function loginUser({ email, password }) {
  return request("/login", {
    method: "POST",
    body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
  });
}

export function registerUser({ name, email, password }) {
  return request("/register", {
    method: "POST",
    body: JSON.stringify({ name: name.trim(), email: email.trim().toLowerCase(), password }),
  });
}

export function logoutUser() {
  return request("/logout", { method: "POST" });
}

export function getCurrentUser() {
  return request("/me");
}