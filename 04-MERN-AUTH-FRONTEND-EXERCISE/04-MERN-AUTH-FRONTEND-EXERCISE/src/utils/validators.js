export function validateName(name) {
  return name.trim() ? "" : "Name is required";
}

export function validateEmail(email) {
  if (!email.trim()) return "Email is required";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address";
}

export function validatePassword(password) {
  if (!password) return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters";
  if (!/[A-Z]/.test(password)) return "Password must contain an uppercase letter";
  if (!/[a-z]/.test(password)) return "Password must contain a lowercase letter";
  if (!/[^A-Za-z0-9]/.test(password)) return "Password must contain a special character";
  return "";
}

export function validateAge(age) {
  const number = Number(age);
  return Number.isInteger(number) && number >= 18 ? "" : "Age must be a whole number, 18 or above";
}

export function getApiError(error) {
  if (!error.response) return "Cannot reach the server. Please try again.";
  const data = error.response.data;
  const message = data?.message || "Something went wrong. Please try again.";
  const details = Array.isArray(data?.errors)
    ? data.errors.map((item) => typeof item === "string" ? item : item.message || JSON.stringify(item))
    : [];
  return [message, ...details].join("\n");
}