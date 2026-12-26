import { NavLink, useNavigate } from "react-router";
import { clearToken } from "../../api";
import "./Sidebar.css";

const adminLinks = [
  { to: "/dashboard", label: "Overview", end: true },
  { to: "/dashboard/services", label: "Services" },
  { to: "/dashboard/content", label: "Website content" },
  { to: "/dashboard/messages", label: "Messages" },
  { to: "/dashboard/users", label: "Users" },
];

const accountLinks = [
  { to: "/dashboard/profile", label: "My profile" },
  { to: "/dashboard/change-password", label: "Change password" },
];

function SidebarLinks({ links }) {
  return (
    <nav className="sidebar-nav">
      {links.map((link) => (
        <NavLink key={link.to} to={link.to} end={link.end} className="sidebar-link">
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}

function Sidebar({ user }) {
  const navigate = useNavigate();
  const isAdmin = user.role === "admin";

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

      {isAdmin && (
        <div>
          <p className="sidebar-section">Manage website</p>
          <SidebarLinks links={adminLinks} />
        </div>
      )}

      <div>
        <p className="sidebar-section">My account</p>
        <SidebarLinks links={accountLinks} />
      </div>

      <button type="button" className="sidebar-logout" onClick={handleLogout}>
        Log out
      </button>
    </aside>
  );
}

export default Sidebar;