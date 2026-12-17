import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="page not-found-page">
      <h1>404 — Page Not Found</h1>
      <p>The page you requested does not exist.</p>
      <Link to="/">Back to Home</Link>
    </section>
  );
}