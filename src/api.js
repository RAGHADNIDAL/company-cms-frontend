export const API_URL = "http://localhost:8000";
const TOKEN_KEY = "token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// Turns one 422 item into "home heading: String should have at least 1 character"
function formatValidationError(item) {
  const field = item.loc
    .filter((part) => part !== "body")
    .join(" ")
    .replaceAll("_", " ");
  const message = item.msg.replace("Value error, ", "");
  return field ? `${field}: ${message}` : message;
}

async function readError(response) {
  try {
    const data = await response.json();

    // 400, 401, 403, 404, 409: the backend sends one text message
    if (typeof data.detail === "string") {
      return data.detail;
    }

    // 422: the backend sends a list, one item for each wrong field
    if (Array.isArray(data.detail)) {
      return data.detail.map(formatValidationError).join(" · ");
    }
  } catch {
    // The response had no JSON body
  }
  return "Something went wrong. Please try again.";
}
export async function apiRequest(path, { method = "GET", body } = {}) {
  const headers = {};
  const token = getToken();

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  // A file upload (FormData) sets its own Content-Type; everything else is JSON
  const isForm = body instanceof FormData;

  if (body !== undefined && !isForm) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(API_URL + path, {
    method,
    headers,
    body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
  });
  
  if (response.status === 401 && token) {
    clearToken();
    window.location.href = "/login";
    throw new Error("Your session has ended. Please log in again.");
  }

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  if (response.status === 204) {
    return null;
  }
  return response.json();
}

export async function login(email, password) {
  const form = new URLSearchParams();
  form.append("username", email);
  form.append("password", password);

  const response = await fetch(API_URL + "/auth/login", {
    method: "POST",
    body: form,
  });

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  const data = await response.json();
  setToken(data.access_token);
}