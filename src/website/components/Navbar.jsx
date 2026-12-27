import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import Logo from "../../components/Logo";
import "./Navbar.css";

const LINKS = [
  { to: "/", label: "home" },
  { to: "/#about", label: "about", hash: "#about" },
  { to: "/services", label: "services" },
  { to: "/contact", label: "contact" },
];

function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 10);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function isActive(link) {
    if (link.hash) {
      return location.pathname === "/" && location.hash === link.hash;
    }
    if (link.to === "/") {
      return location.pathname === "/" && location.hash === "";
    }
    return location.pathname.startsWith(link.to);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={scrolled ? "navbar is-scrolled" : "navbar"}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <Logo size={38} />
        </Link>
        <button
          type="button"
          className="navbar-toggle"
          aria-label="Open the menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "navbar-links is-open" : "navbar-links"}>
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={isActive(link) ? "navbar-link active" : "navbar-link"}
              aria-current={isActive(link) ? "page" : undefined}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/login" className="btn navbar-login" onClick={closeMenu}>
            log in
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;