import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="nav-logo">
          <span className="logo-text">AURA<span className="logo-accent">.ai</span></span>
        </div>

        <div className="nav-links desktop-only">
          <a href="#servicios" className="nav-link">Servicios</a>
          <a href="#proceso" className="nav-link">Proceso</a>
          <a href="#beneficios" className="nav-link">Beneficios</a>
          <a href="#casos" className="nav-link">Casos de Uso</a>
        </div>

        <div className="nav-actions desktop-only">
          <a href="#contacto" className="btn btn-outline" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
            ¡Hablemos!
          </a>
        </div>

        <button 
          className="mobile-menu-btn mobile-only"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <a href="#servicios" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Servicios</a>
        <a href="#proceso" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Proceso</a>
        <a href="#beneficios" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Beneficios</a>
        <a href="#casos" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Casos de Uso</a>
        <a href="#contacto" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)} style={{ marginTop: '20px' }}>
          ¡Hablemos!
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
