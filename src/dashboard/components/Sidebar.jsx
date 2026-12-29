import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import {
  FileText,
  Image as ImageIcon,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Mail,
  Sparkles,
  UserRound,
  Users,
  Settings,
} from "lucide-react";
import { clearToken } from "../../api";
import Logo from "../../components/Logo";
import BeanBuddy from "../../components/BeanBuddy";
import "./Sidebar.css";
import Avatar from "../../components/Avatar";

const adminLinks = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/services", label: "Services", icon: Sparkles },
  { to: "/dashboard/content", label: "Website content", icon: FileText },
  { to: "/dashboard/messages", label: "Messages", icon: Mail },
  { to: "/dashboard/images", label: "Images", icon: ImageIcon },
  { to: "/dashboard/users", label: "Users", icon: Users },
    { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

const accountLinks = [
  { to: "/dashboard/profile", label: "My profile", icon: UserRound },
  { to: "/dashboard/change-password", label: "Change password", icon: KeyRound },
];

// Regular team members see the shared image library here
const teamLinks = [{ to: "/dashboard/images", label: "Images", icon: ImageIcon }];

const COLLAPSED_KEY = "sidebar-collapsed";

// Reads the saved choice, so the sidebar stays small after a refresh
function readCollapsed() {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === "true";
  } catch {
    return false;
  }
}

function SidebarLinks({ links, collapsed, onNavigate }) {
  return (
    <nav className="sidebar-nav">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className="sidebar-link"
            title={collapsed ? link.label : undefined}
            aria-label={collapsed ? link.label : undefined}
            onClick={onNavigate}
          >
            <Icon size={20} strokeWidth={2} aria-hidden="true" />
            <span className="sidebar-link-label">{link.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

function Sidebar({ user }) {
  const navigate = useNavigate();
  const isAdmin = user.role === "admin";
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(readCollapsed);

  function closeMenu() {
    setMenuOpen(false);
  }

  function toggleCollapsed() {
    const next = !collapsed;
    setCollapsed(next);
    try {
      localStorage.setItem(COLLAPSED_KEY, String(next));
    } catch {
      // The browser does not let us save it; the sidebar still works
    }
  }

  function handleLogout() {
    clearToken();
    navigate("/login");
  }

  return (
    <aside className={collapsed ? "sidebar is-collapsed" : "sidebar"}>
      <div className="sidebar-top">
        <Link to="/" className="sidebar-title" title="Go to the website">
          <Logo size={36} showName={!collapsed} />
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
        <div className="sidebar-user" title={collapsed ? user.name : undefined}>
          <Avatar name={user.avatar} size={38} />
              <div className="sidebar-user-name">{user.name}</div>
        </div>

        {isAdmin ? (
          <div>
            <p className="sidebar-section">Manage website</p>
            <SidebarLinks links={adminLinks} collapsed={collapsed} onNavigate={closeMenu} />
          </div>
        ) : (
          <div>
            <p className="sidebar-section">Team</p>
            <SidebarLinks links={teamLinks} collapsed={collapsed} onNavigate={closeMenu} />
          </div>
        )}

        <div>
          <p className="sidebar-section">My account</p>
          <SidebarLinks links={accountLinks} collapsed={collapsed} onNavigate={closeMenu} />
        </div>

        <button
          type="button"
          className="sidebar-logout"
          onClick={handleLogout}
          title={collapsed ? "Log out" : undefined}
          aria-label={collapsed ? "Log out" : undefined}
        >
          <LogOut size={18} aria-hidden="true" />
          <span className="sidebar-link-label">Log out</span>
        </button>
      </div>

      <button
        type="button"
        className="sidebar-buddy"
        onClick={toggleCollapsed}
        aria-label={collapsed ? "Open the sidebar" : "Close the sidebar"}
        aria-expanded={!collapsed}
        title={collapsed ? "Open the sidebar" : "Close the sidebar"}
      >
        <BeanBuddy size={52} look={collapsed ? 1 : -1} />
      </button>
    </aside>
  );
}

export default Sidebar;