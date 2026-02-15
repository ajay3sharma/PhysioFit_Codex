import { useAuth } from "../hooks/useAuth";

function ProfilePage() {
  const { user } = useAuth();

  return (
    <section className="max-w-2xl rounded-xl border border-border bg-card p-6 shadow-sm">
      <h1 className="mb-4 font-heading text-2xl font-semibold">Profile & Settings</h1>
      <dl className="grid gap-3 text-sm">
        <div>
          <dt className="text-text-muted">Name</dt>
          <dd className="font-medium">{user?.name || "-"}</dd>
        </div>
        <div>
          <dt className="text-text-muted">Email</dt>
          <dd className="font-medium">{user?.email || "-"}</dd>
        </div>
        <div>
          <dt className="text-text-muted">Roles</dt>
          <dd className="font-medium">{user?.roles?.join(", ") || "-"}</dd>
        </div>
      </dl>
    </section>
  );
}

export default ProfilePage;