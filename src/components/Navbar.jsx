import { Link } from 'react-router'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
    <Link to="/" className="navbar-logo">Ebtikar AI</Link>
      <div className="navbar-links">
        <Link to="/">home</Link>
        <Link to="/about">about</Link>
        <Link to="/services">services</Link>
        <Link to="/contact">contact</Link>
      </div>

      <div className="navbar-buttons">
        <Link to="/login" className="btn">log in</Link>
        <Link to="/signup" className="btn btn-dark">sign up</Link>
      </div>
    </nav>
  )
}

export default Navbar