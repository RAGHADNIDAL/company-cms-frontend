import { useEffect, useState } from "react";
import { apiRequest } from "../../api";
import "./About.css";

function About() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/content")
      .then((data) => setContent(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="page">
      <h1>About us</h1>

      {loading && <p>Loading...</p>}
      {error && <p className="about-error">{error}</p>}
      {content && <p className="about-text">{content.about_text}</p>}
    </section>
  );
}

export default About;