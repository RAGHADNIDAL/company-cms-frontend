import { NavLink, useNavigate } from "react-router";
import { clearToken } from "../../api";
import "./Sidebar.css";

const links = [
  { to: "/dashboard", label: "Overview", end: true, adminOnly: true },
  { to: "/dashboard/services", label: "Services", adminOnly: true },
  { to: "/dashboard/content", label: "Website content", adminOnly: true },
  { to: "/dashboard/messages", label: "Messages", adminOnly: true },
  { to: "/dashboard/users", label: "Users", adminOnly: true },
  { to: "/dashboard/profile", label: "My profile" },
  { to: "/dashboard/change-password", label: "Change password" },
];

function Sidebar({ user }) {
  const navigate = useNavigate();
  const isAdmin = user.role === "admin";
  const visibleLinks = links.filter((link) => isAdmin || !link.adminOnly);

  function handleLogout() {
    clearToken();
    navigate("/login");
  }

  return (
    <aside className="sidebar">
      <p className="sidebar-title">Ebtikar AI</p>
      <div className="sidebar-user">
        <span className="sidebar-avatar">{user.name.charAt(0).toUpperCase()}</span>
        <div className="sidebar-user-name">{user.name}</div>
      </div>

      <nav className="sidebar-nav">
        {visibleLinks.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end} className="sidebar-link">
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button type="button" className="sidebar-logout" onClick={handleLogout}>
        Log out
      </button>
    </aside>
  );
}

export default Sidebar;