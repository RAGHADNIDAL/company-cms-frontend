import { useEffect, useState } from "react";
import { apiRequest } from "../../api";
import useReveal from "../../hooks/useReveal";
import HangingCard from "../components/HangingCard";
import { serviceImage } from "../serviceImages";
import "./Services.css";

const PER_ROW = 3;

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useReveal(services.length);

  useEffect(() => {
    apiRequest("/services")
      .then((data) => setServices(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const rows = [];
  for (let i = 0; i < services.length; i += PER_ROW) {
    rows.push(services.slice(i, i + PER_ROW));
  }

  return (
    <section className="page">
      <header className="services-header reveal">
        <div>
          <p className="services-kicker">all hands-on courses & workshops</p>
          <h1>
            Our <span className="highlight">hanging</span> course line.
          </h1>
        </div>
        <p className="services-help">Hover a card to swing it. Click it to flip.</p>
      </header>

      {loading && <p>Loading...</p>}
      {error && <p className="services-error">{error}</p>}
      {!loading && !error && services.length === 0 && <p>No services yet.</p>}

      {rows.map((row, rowIndex) => (
        <div className="hanging-line reveal" key={rowIndex}>
          <div className="hanging-cards">
            {row.map((service, i) => {
              const index = rowIndex * PER_ROW + i;
              return (
                <HangingCard
                  key={service.id}
                  index={index}
                  title={service.title}
                  description={service.description}
                  image={serviceImage(index)}
                  tag={service.tag || (service.is_featured ? "featured" : null)}
                  duration={service.duration}
                />
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Services;