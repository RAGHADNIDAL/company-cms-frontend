import { useEffect, useState } from "react";
import { Link } from "react-router";
import { API_URL, apiRequest } from "../../api";
import useReveal from "../../hooks/useReveal";
import HangingCard from "../components/HangingCard";
import { serviceImage } from "../serviceImages";
import aboutVideo from "../../assets/about-video.mp4";
import aboutPoster from "../../assets/about-video-poster.jpg";
import { useSiteSettings } from "../../SiteSettings";
import "./Home.css";

// Shown until the real content arrives, or if the backend is not reachable
const DEFAULT_CONTENT = {
  home_heading: "Learn the AI skills you will actually use at work",
  home_intro: "Hands-on AI training in Amman. Every program ends with a real project you can show.",
  about_text: "Ebtikar AI is a hands-on AI training studio in Amman. Every course ends with a real project.",
};

const TEACH_CARDS = [
  { title: "Projects over slides", text: "Most of the class time is spent building, breaking and fixing real tools together.", color: "var(--yellow)" },
  { title: "Small, warm groups", text: "Small groups, so mentors know your name and your project.", color: "var(--pink)" },
  { title: "Built for Amman", text: "Local examples, Arabic and English work, and a friendly alumni community.", color: "var(--peach)" },
];

// How many words at the end of the heading get the lavender marker
const HIGHLIGHT_WORDS = 4;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function splitHeading(text) {
  const words = text.trim().split(/\s+/);
  if (words.length <= HIGHLIGHT_WORDS) {
    return { start: "", end: text };
  }
  return {
    start: words.slice(0, -HIGHLIGHT_WORDS).join(" "),
    end: words.slice(-HIGHLIGHT_WORDS).join(" "),
  };
}

function Home() {
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [services, setServices] = useState([]);
  const { settings } = useSiteSettings();
  useReveal(services.length);

  useEffect(() => {
    apiRequest("/content")
      .then((data) => setContent(data))
      .catch(() => {});

    apiRequest("/services")
      .then((data) => setServices(data))
      .catch(() => {});
  }, []);

  // Keep each service's place in the full list, so it gets the same picture as on the Services page
  const numbered = services.map((service, index) => ({ ...service, index }));
  const featured = numbered.filter((service) => service.is_featured);
  const shownServices = (featured.length > 0 ? featured : numbered).slice(0, 3);
  const heading = splitHeading(content.home_heading);

  return (
    <div className="home">
      <section className="page home-hero">
        <div className="home-hero-text reveal">
          <span className="home-hello">hello, we teach by building in Amman!</span>
          <h1>
            {heading.start} <span className="highlight home-highlight">{heading.end}</span>
          </h1>
        </div>

        <div className="home-hero-side reveal">
          <p>{content.home_intro}</p>
          <Link to="/services" className="btn btn-yellow">
            see our services →
          </Link>
        </div>
      </section>

      {shownServices.length > 0 && (
        <section className="page home-courses">
          <div className="home-section-title reveal">
            <h2>What we teach</h2>
            <Link to="/services" className="home-more">
              all courses →
            </Link>
          </div>

          <div className="hanging-line reveal">
            <div className="hanging-cards">
              {shownServices.map((service, i) => (
                <HangingCard
                  key={service.id}
                  index={i}
                  title={service.title}
                  description={service.description}
                  image={serviceImage(service.index)}
                  tag={service.tag || (service.is_featured ? "featured" : null)}
                  duration={service.duration}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="about" className="page home-about">
        <div className="home-about-grid">
          <div className="reveal">
            <span className="tag home-about-tag">our story · Amman, Jordan</span>
            <h2>
              Who <span className="highlight">we are</span>
            </h2>
            <p className="home-about-text">{content.about_text}</p>
          </div>

          <figure className="home-photo reveal">
            <span className="home-photo-tape" aria-hidden="true" />
             {settings.home_image ? (
            <img
              src={API_URL + settings.home_image.url}
              alt={settings.home_image.alt_text}
            />
          ) : (
            <video
              src={aboutVideo}
              poster={aboutPoster}
              autoPlay={!prefersReducedMotion}
              controls={prefersReducedMotion}
              muted
              loop
              playsInline
              aria-label="Ebtikar AI learners finishing a project together and cheering"
            />
          )}
          {!settings.home_image && <figcaption>project day, it works!</figcaption>}
                    </figure>
        </div>

        <h3 className="home-teach-title reveal">How we like to teach</h3>
        <div className="home-teach-grid">
          {TEACH_CARDS.map((card) => (
            <div key={card.title} className="sketch-box home-teach-card reveal" style={{ background: card.color }}>
              <h4>{card.title}</h4>
              <p>{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page home-cta reveal">
        <div className="sketch-box home-cta-box">
          <h2>Not sure where to start?</h2>
          <p>Tell us what you want to build, and we will suggest the right course for you.</p>
          <Link to="/contact" className="btn btn-dark">
            say hello
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;