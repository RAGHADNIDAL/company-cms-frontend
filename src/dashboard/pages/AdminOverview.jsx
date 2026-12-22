import { useEffect, useState } from "react";
import { apiRequest } from "../../api";
import "./AdminOverview.css";

const CARDS = [
  { key: "users", label: "Users", color: "#FFF4A8" },
  { key: "active_users", label: "Active users", color: "#DDF2E8" },
  { key: "admins", label: "Admins", color: "#FBDADA" },
  { key: "services", label: "Services", color: "#E3E8FF" },
  { key: "messages", label: "Messages", color: "#FFE1CC" },
];

function AdminOverview() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/admin/overview")
      .then((data) => setStats(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section>
      <h1>Overview</h1>

      {error && <p className="overview-error">{error}</p>}
      {!stats && !error && <p>Loading...</p>}

      {stats && (
        <div className="overview-grid">
          {CARDS.map((card) => (
            <div key={card.key} className="overview-card" style={{ background: card.color }}>
              <span className="overview-number">{stats[card.key]}</span>
              <span className="overview-label">{card.label}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default AdminOverview;