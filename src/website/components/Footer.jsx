import Logo from "../../components/Logo";
import { useSiteSettings } from "../../SiteSettings";
import "./Footer.css";

const SOCIAL_LINKS = [
  { key: "instagram_url", label: "instagram" },
  { key: "linkedin_url", label: "linkedin" },
  { key: "facebook_url", label: "facebook" },
];

function Footer() {
  const { settings } = useSiteSettings();
  // Only the links the admin filled in
  const socials = SOCIAL_LINKS.filter((link) => settings[link.key]);

  return (
    <footer className="footer reveal">
      <div className="footer-inner">
        <span className="footer-brand">
          <Logo size={30} />
          {settings.address && <span className="footer-place">· {settings.address}</span>}
        </span>

        {socials.length > 0 && (
          <nav className="footer-socials" aria-label="Social media">
            {socials.map((link) => (
              <a key={link.key} href={settings[link.key]} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <span className="footer-note">Every course ends with a real project.</span>
      </div>
    </footer>
  );
}

export default Footer;