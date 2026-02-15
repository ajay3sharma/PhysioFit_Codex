import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function RoleGuard({ children, allowedRoles }) {
  const { isAuthenticated, loading, hasRole } = useAuth();

  if (loading) {
    return <p className="p-6 text-center text-text-muted">Loading session...</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles?.length && !hasRole(allowedRoles)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default RoleGuard;