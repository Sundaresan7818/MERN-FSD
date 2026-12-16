import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import { getApiError, validateAge, validateEmail, validateName, validatePassword } from "../utils/validators";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", age: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    const nextErrors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      age: validateAge(form.age)
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setBusy(true);
    try {
      await register({ ...form, age: Number(form.age) });
      navigate("/login", { replace: true, state: { message: "Registration successful. Please log in." } });
    } catch (error) {
      setMessage(getApiError(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-shell">
      <form className="panel" onSubmit={submit} noValidate>
        <h1>Create account</h1>
        <p className="muted">Register for the Bank Requests application.</p>
        {message && <p className="notice error">{message}</p>}
        <label>Name<input name="name" value={form.name} onChange={update} autoComplete="name" /></label>
        {errors.name && <small className="field-error">{errors.name}</small>}
        <label>Email<input name="email" type="email" value={form.email} onChange={update} autoComplete="email" /></label>
        {errors.email && <small className="field-error">{errors.email}</small>}
        <label>Password<input name="password" type="password" value={form.password} onChange={update} autoComplete="new-password" /></label>
        {errors.password && <small className="field-error">{errors.password}</small>}
        <label>Age<input name="age" type="number" min="18" step="1" value={form.age} onChange={update} /></label>
        {errors.age && <small className="field-error">{errors.age}</small>}
        <button disabled={busy}>{busy ? "Please wait..." : "Register"}</button>
        <p className="below">Already registered? <Link to="/login">Login</Link></p>
      </form>
    </main>
  );
}