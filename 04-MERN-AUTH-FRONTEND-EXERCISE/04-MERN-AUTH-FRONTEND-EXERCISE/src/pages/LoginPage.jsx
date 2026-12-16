import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import { getApiError, validateEmail } from "../utils/validators";

export default function LoginPage() {
  const { login, sessionMessage, setSessionMessage } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(location.state?.message || sessionMessage || "");
  const [busy, setBusy] = useState(false);

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    const nextErrors = {
      email: validateEmail(form.email),
      password: form.password ? "" : "Password is required"
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setBusy(true);
    try {
      await login(form);
      setSessionMessage("");
      const destination = location.state?.from?.pathname || "/dashboard";
      navigate(destination, { replace: true });
    } catch (error) {
      setMessage(getApiError(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-shell">
      <form className="panel" onSubmit={submit} noValidate>
        <h1>Welcome back</h1>
        <p className="muted">Login to continue.</p>
        {message && <p className="notice">{message}</p>}
        <label>Email<input name="email" type="email" value={form.email} onChange={update} autoComplete="email" /></label>
        {errors.email && <small className="field-error">{errors.email}</small>}
        <label>Password<input name="password" type="password" value={form.password} onChange={update} autoComplete="current-password" /></label>
        {errors.password && <small className="field-error">{errors.password}</small>}
        <button disabled={busy}>{busy ? "Please wait..." : "Login"}</button>
        <p className="below">New user? <Link to="/register">Create an account</Link></p>
      </form>
    </main>
  );
}