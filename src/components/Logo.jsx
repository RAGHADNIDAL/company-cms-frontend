import logo from "../assets/ebtikar-logo.png";
import "./Logo.css";

function Logo({ size = 36, showName = true }) {
  return (
    <span className="logo">
      <img src={logo} alt="Ebtikar AI logo" width={size} height={size} className="logo-mark" />
      {showName && <span className="logo-name">Ebtikar AI</span>}
    </span>
  );
}

export default Logo;