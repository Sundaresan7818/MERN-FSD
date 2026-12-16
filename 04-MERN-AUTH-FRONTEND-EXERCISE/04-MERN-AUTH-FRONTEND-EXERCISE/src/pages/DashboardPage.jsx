import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { getApiError } from "../utils/validators";

export default function DashboardPage() {
  const { user, logout, restoreSession } = useAuth();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const role = user?.role || "USER";

  async function reloadProfile() {
    setBusy(true);
    setMessage("");
    try {
      await restoreSession();
      setMessage("Profile reloaded.");
    } catch (error) {
      setMessage(getApiError(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="dashboard-shell">
      <section className="dashboard-card">
        <header className="topbar">
          <div>
            <p className="eyebrow">MERN FSD · Exercise 04</p>
            <h1>{role === "ADMIN" ? "Admin Dashboard" : "Customer Dashboard"}</h1>
          </div>
          <button className="secondary" onClick={logout}>Logout</button>
        </header>
        <h2>Your profile</h2>
        <dl className="profile">
          <div><dt>Name</dt><dd>{user?.name || "—"}</dd></div>
          <div><dt>Email</dt><dd>{user?.email || "—"}</dd></div>
          <div><dt>Age</dt><dd>{user?.age ?? "—"}</dd></div>
          <div><dt>Role</dt><dd>{role}</dd></div>
        </dl>
        {message && <p className="notice">{message}</p>}
        <button onClick={reloadProfile} disabled={busy}>{busy ? "Loading..." : "Reload profile"}</button>
      </section>
    </main>
  );
}