import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

export default function RoleGuard({ roles, children }) {
  const { can } = useAuth();
  if (!can(...roles)) return <Navigate to="/dashboard" replace />;
  return children || <Outlet />;
}
