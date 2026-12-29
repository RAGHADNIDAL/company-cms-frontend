import defaultLogo from "../assets/ebtikar-logo.png";
import { API_URL } from "../api";
import { useSiteSettings } from "../SiteSettings";
import "./Logo.css";

function Logo({ size = 36, showName = true }) {
  const { settings } = useSiteSettings();
  const src = settings.logo_image ? API_URL + settings.logo_image.url : defaultLogo;

  return (
    <span className="logo">
      <img
        src={src}
        alt={`${settings.site_name} logo`}
        width={size}
        height={size}
        className="logo-mark"
      />
      {showName && <span className="logo-name">{settings.site_name}</span>}
    </span>
  );
}

export default Logo;