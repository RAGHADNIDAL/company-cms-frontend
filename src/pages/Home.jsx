import { Link } from 'react-router'
import './Home.css'

// Sample data: later this will come from FastAPI and PostgreSQL
const content = {
  heading: 'Learn the AI skills you will actually use at work',
  intro: 'Hands-on AI training in Amman. Every program ends with a real project you can show.',
}

const featuredServices = [
  { id: 1, title: '[COURSE 1]', description: '[Short description]', color: '#FFF3B0', tilt: '-1.5deg' },
  { id: 2, title: '[COURSE 2]', description: '[Short description]', color: '#D8F1E4', tilt: '1deg' },
  { id: 3, title: '[COURSE 3]', description: '[Short description]', color: '#FFE1DA', tilt: '-0.5deg' },
]
function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-text">
          <p className="hero-small">hello, we teach by building.</p>
          <h1>{content.heading}</h1>
          <p className="hero-intro">{content.intro}</p>
          <Link to="/services" className="btn btn-dark btn-big">see our services</Link>
        </div>

        <div className="hero-photo">
          <div className="photo-placeholder">your class photo</div>
        </div>
      </section>

      <section className="services">
        <h2>What we teach</h2>
        <div className="services-grid">
          {featuredServices.map((service) => (
            <div
              key={service.id}
              className="sticky-note"
              style={{ background: service.color, transform: `rotate(${service.tilt})` }}
            >
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home