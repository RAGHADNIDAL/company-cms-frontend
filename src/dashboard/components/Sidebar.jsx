import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { clearToken } from "../../api";
import Logo from "../../components/Logo";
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

function SidebarLinks({ links, onNavigate }) {
  return (
    <nav className="sidebar-nav">
      {links.map((link) => (
        <NavLink key={link.to} to={link.to} end={link.end} className="sidebar-link" onClick={onNavigate}>
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}

function Sidebar({ user }) {
  const navigate = useNavigate();
  const isAdmin = user.role === "admin";
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLogout() {
    clearToken();
    navigate("/login");
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <Link to="/" className="sidebar-title" title="Go to the website">
          <Logo size={36} />
        </Link>

        <button
          type="button"
          className="sidebar-toggle"
          aria-label={menuOpen ? "Close the menu" : "Open the menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      <div className={menuOpen ? "sidebar-body is-open" : "sidebar-body"}>
        <div className="sidebar-user">
          <span className="sidebar-avatar">{user.name.charAt(0).toUpperCase()}</span>
          <div className="sidebar-user-name">{user.name}</div>
        </div>

        {isAdmin && (
          <div>
            <p className="sidebar-section">Manage website</p>
            <SidebarLinks links={adminLinks} onNavigate={closeMenu} />
          </div>
        )}

        <div>
          <p className="sidebar-section">My account</p>
          <SidebarLinks links={accountLinks} onNavigate={closeMenu} />
        </div>

        <button type="button" className="sidebar-logout" onClick={handleLogout}>
          Log out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;