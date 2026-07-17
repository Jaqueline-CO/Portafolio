import { useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import '../styles/Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav>
      <div className="navbar-brand">Jaqueline Cruz Obregón</div>

      <button
        className="navbar-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Abrir menú"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
        <li><Link to="/proyectos" onClick={closeMenu}>Proyectos</Link></li>
        <li><Link to="/cv" onClick={closeMenu}>CV</Link></li>
        <li><Link to="/contacto" onClick={closeMenu}>Contacto</Link></li>
      </ul>

      <div className="navbar-theme-desktop">
        <ThemeToggle />
      </div>
    </nav>
  );
}

export default Navbar;