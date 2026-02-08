import { Link } from 'react-router-dom'
import { Gem } from 'lucide-react'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/books" className="logo">
          <Gem size={28} />
          <span>PageVault</span>
        </Link>
      </div>
      <div className="navbar-links">
        <Link to="/books">Browse</Link>
        <Link to="/subjects">Collections</Link>
      </div>
    </nav>
  )
}

export default Navbar
