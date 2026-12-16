import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <main className="auth-shell">
      <section className="panel">
        <h1>Page not found</h1>
        <p className="muted">The page you requested does not exist.</p>
        <Link to="/">Go to home</Link>
      </section>
    </main>
  );
}