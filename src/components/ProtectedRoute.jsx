import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ children }) {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  let user = null;
  try {
    user = JSON.parse(
      localStorage.getItem("user") || sessionStorage.getItem("user") || "null"
    );
  } catch {
    user = null;
  }

  const role = String(user?.role || "").toLowerCase();
  if (!token || !["admin", "super_admin"].includes(role)) {
    return <Navigate to="/login" replace />;
  }

  return children ? children : <Outlet />;
}

export default ProtectedRoute;
