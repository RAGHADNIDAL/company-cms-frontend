import { useEffect, useState } from "react";
import { apiRequest } from "../../api";
import "./Services.css";

const CARD_COLORS = ["#FFF4A8", "#DDF2E8", "#FBDADA", "#E3E8FF"];

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/services")
      .then((data) => setServices(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="page">
      <h1>Our services</h1>
      <p className="services-intro">
        Hands-on AI training. Every program ends with a real project.
      </p>

      {loading && <p>Loading...</p>}
      {error && <p className="services-error">{error}</p>}
      {!loading && !error && services.length === 0 && <p>No services yet.</p>}

      <div className="services-list">
                {services.map((service, index) => (
          <article
            key={service.id}
            className="service-card"
            style={{ background: CARD_COLORS[index % CARD_COLORS.length] }}
          >
            {service.is_featured && <span className="service-badge">featured</span>}
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;