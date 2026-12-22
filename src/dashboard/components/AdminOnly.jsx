import { Navigate, Outlet, useOutletContext } from "react-router";

function AdminOnly() {
  const { user } = useOutletContext();

  if (user.role !== "admin") {
    return <Navigate to="/dashboard/profile" replace />;
  }

  return <Outlet context={{ user }} />;
}

export default AdminOnly;