import { useEffect, useState } from "react";
import { Link, Navigate, Outlet } from "react-router";
import { apiRequest, getToken } from "../../api";
import Sidebar from "./Sidebar";
import "./DashboardLayout.css";

function DashboardLayout() {
  const token = getToken();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;

    apiRequest("/users/me")
      .then((data) => setUser(data))
      .catch((err) => setError(err.message));
  }, [token]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (error) {
    return (
      <div className="dashboard-message">
        <p>{error}</p>
        <Link to="/login">Back to log in</Link>
      </div>
    );
  }

  if (!user) {
    return <p className="dashboard-message">Loading...</p>;
  }

  return (
    <div className="dashboard">
        <Sidebar user={user} />
      <main className="dashboard-main">
          <Outlet context={{ user, setUser }} />
      </main>
    </div>
  );
}

export default DashboardLayout;