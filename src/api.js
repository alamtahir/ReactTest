const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:9876").replace(/\/$/, "");
const LOGIN_PATH = import.meta.env.VITE_LOGIN_PATH || "/admin/login";
const PROTECTED_PATH = import.meta.env.VITE_PROTECTED_PATH || "/admin/secure-data";

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data?.message || "Request failed";
    throw new Error(message);
  }

  return data;
}

export async function loginAdmin(credentials) {
  return request(LOGIN_PATH, {
    method: "POST",
    body: JSON.stringify(credentials)
  });
}

export async function fetchProtectedData(token) {
  return request(PROTECTED_PATH, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

