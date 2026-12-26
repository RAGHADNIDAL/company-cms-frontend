import { Navigate, Outlet, useOutletContext } from "react-router";

function AdminOnly() {
  const context = useOutletContext();

  if (context.user.role !== "admin") {
    return <Navigate to="/dashboard/profile" replace />;
  }

  return <Outlet context={context} />;
}

export default AdminOnly;