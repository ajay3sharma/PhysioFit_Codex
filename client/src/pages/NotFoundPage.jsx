import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-lg rounded-xl border border-border bg-card p-8 text-center">
      <h1 className="font-heading text-3xl font-semibold">404</h1>
      <p className="mt-2 text-text-muted">The page you requested does not exist.</p>
      <Link to="/" className="mt-4 inline-block rounded-md bg-primary px-4 py-2 text-white">
        Return Home
      </Link>
    </section>
  );
}

export default NotFoundPage;