import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { apiRequest } from '../../api'
import './Home.css'

// Shown until the real content arrives, or if the backend is not reachable
const DEFAULT_CONTENT = {
  home_heading: 'Learn the AI skills you will actually use at work',
  home_intro: 'Hands-on AI training in Amman. Every program ends with a real project you can show.',
}

const NOTE_STYLES = [
  { color: '#FFF3B0', tilt: '-1.5deg' },
  { color: '#D8F1E4', tilt: '1deg' },
  { color: '#FFE1DA', tilt: '-0.5deg' },
]

function Home() {
  const [content, setContent] = useState(DEFAULT_CONTENT)
  const [services, setServices] = useState([])

  useEffect(() => {
    apiRequest('/content')
      .then((data) => setContent(data))
      .catch(() => {})

    apiRequest('/services')
      .then((data) => setServices(data))
      .catch(() => {})
  }, [])

  const featured = services.filter((service) => service.is_featured)
  const shownServices = (featured.length > 0 ? featured : services).slice(0, 3)

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <p className="hero-small">hello, we teach by building.</p>
          <h1>{content.home_heading}</h1>
          <p className="hero-intro">{content.home_intro}</p>
          <Link to="/services" className="btn btn-dark btn-big">see our services</Link>
        </div>

        <div className="hero-photo">
          <div className="photo-placeholder">your class photo</div>
        </div>
      </section>

      {shownServices.length > 0 && (
        <section className="services">
          <h2>What we teach</h2>
          <div className="services-grid">
            {shownServices.map((service, index) => {
              const style = NOTE_STYLES[index % NOTE_STYLES.length]
              return (
                <div
                  key={service.id}
                  className="sticky-note"
                  style={{ background: style.color, transform: `rotate(${style.tilt})` }}
                >
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}

export default Home