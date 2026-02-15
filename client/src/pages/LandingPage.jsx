import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <section className="grid gap-6 rounded-2xl border border-border bg-white/90 p-8 shadow-sm md:grid-cols-2 md:items-center">
      <div className="space-y-4">
        <p className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-dark">
          Physio + Patient Rehab Platform
        </p>
        <h1 className="font-heading text-4xl font-bold leading-tight text-text">
          Personalized Rehab Plans, Shared in One Place.
        </h1>
        <p className="text-lg text-text-muted">
          PhysioTrack helps physiotherapists create custom treatment plans and helps patients follow exercises with optional video guidance.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/register" className="rounded-md bg-primary px-4 py-2 font-semibold text-white hover:bg-primary-dark">
            Get Started
          </Link>
          <Link to="/login" className="rounded-md border border-border px-4 py-2 font-semibold text-text hover:bg-surface">
            Login
          </Link>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5">
        <h2 className="mb-3 font-heading text-xl font-semibold">MVP Features</h2>
        <ul className="list-disc space-y-2 pl-5 text-text-muted">
          <li>Role-aware authentication and protected routes</li>
          <li>Plan CRUD for physio/admin users</li>
          <li>Patient progress logging</li>
          <li>Optional exercise video links</li>
          <li>Role-specific dashboard views</li>
        </ul>
      </div>
    </section>
  );
}

export default LandingPage;