import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../auth/ui/AuthContext";

function parseRoles(raw) {
  return Array.from(new Set(String(raw || "").split(",").map(s => s.trim().toUpperCase()).filter(Boolean)));
}

export function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, roleCodes } = useAuth();
  const roles = parseRoles(roleCodes);

  if (!isAuthenticated) return <Navigate to="/connexion" replace />;
  if (allowedRoles && !roles.some(r => allowedRoles.includes(r))) {
    return <Navigate to="/portail" replace />;
  }
  return <Outlet />;
}
