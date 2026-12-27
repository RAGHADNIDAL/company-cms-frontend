import { Link, useLocation, useNavigate } from "react-router";
import "./NotFound.css";

function NotFound() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <section className="page not-found">
      <div className="not-found-sign" aria-hidden="true">
        <span className="not-found-number">404</span>
        <span className="not-found-label">page not found</span>
      </div>

      <h1>
        This page <span className="highlight">wandered off.</span>
      </h1>
      <p className="not-found-text">
        We could not find <code>{location.pathname}</code>. Maybe the link has a typo, or the page was moved.
      </p>

      <div className="not-found-actions">
        <Link to="/" className="btn btn-yellow">back home</Link>
        <button type="button" className="btn" onClick={() => navigate(-1)}>
          ← go back
        </button>
      </div>
    </section>
  );
}

export default NotFound;