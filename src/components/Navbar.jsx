import { Link } from 'react-router'

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> | <Link to="/about">About</Link> |{' '}
      <Link to="/services">Services</Link> | <Link to="/contact">Contact</Link> |{' '}
      <Link to="/login">Login</Link> | <Link to="/signup">Sign up</Link>
    </nav>
  )
}

export default Navbar