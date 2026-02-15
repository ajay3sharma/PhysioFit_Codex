import { Activity, LogOut } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function NavBar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="border-b border-border bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <Link to="/" className="flex items-center gap-2 text-primary-dark">
          <Activity className="h-6 w-6" />
          <span className="font-heading text-xl font-semibold">PhysioTrack</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm text-text-muted">
          <NavLink to="/" className={({ isActive }) => (isActive ? "text-primary" : "")}>Home</NavLink>
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "text-primary" : "")}>Dashboard</NavLink>
              <NavLink to="/profile" className={({ isActive }) => (isActive ? "text-primary" : "")}>Profile</NavLink>
              <button type="button" onClick={handleLogout} className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-text hover:bg-surface">
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => (isActive ? "text-primary" : "")}>Login</NavLink>
              <NavLink to="/register" className={({ isActive }) => (isActive ? "text-primary" : "")}>Register</NavLink>
            </>
          )}
        </nav>
      </div>
      {isAuthenticated && user ? (
        <div className="mx-auto w-full max-w-6xl px-4 pb-3 text-xs text-text-muted md:px-6">
          Signed in as <strong>{user.name}</strong> ({user.roles?.join(", ")})
        </div>
      ) : null}
    </header>
  );
}

export default NavBar;