import Logo from "../../components/Logo";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer reveal">
      <div className="footer-inner">
        <span className="footer-brand">
          <Logo size={30} />
          <span className="footer-place">· Amman, Jordan</span>
        </span>
        <span className="footer-note">Every course ends with a real project.</span>
      </div>
    </footer>
  );
}

export default Footer;