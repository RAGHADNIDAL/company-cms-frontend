import { Routes, Route, Link } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Profile from './pages/Profile'
import ChangePassword from './pages/ChangePassword'
import AdminOverview from './pages/AdminOverview'
import AdminContent from './pages/AdminContent'
import AdminServices from './pages/AdminServices'
import AdminUsers from './pages/AdminUsers'
import AdminMessages from './pages/AdminMessages'

function App() {
  return (
    <>
        <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link> |{' '}
        <Link to="/services">Services</Link> | <Link to="/contact">Contact</Link> |{' '}
        <Link to="/login">Login</Link> | <Link to="/signup">Sign up</Link>
      </nav>

      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* User pages */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/password" element={<ChangePassword />} />

        {/* Admin pages */}
        <Route path="/admin" element={<AdminOverview />} />
        <Route path="/admin/content" element={<AdminContent />} />
        <Route path="/admin/services" element={<AdminServices />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/messages" element={<AdminMessages />} />
      </Routes>
    </>
  )
}

export default App