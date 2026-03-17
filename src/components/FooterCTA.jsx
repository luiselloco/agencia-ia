import React from 'react';
import { Mail, Calendar } from 'lucide-react';
import './FooterCTA.css';

const FooterCTA = () => {
  return (
    <footer id="contacto" className="footer-section">
      <div className="container">
        <div className="cta-box">
          <div className="cta-glow"></div>
          <h2 className="cta-title">¿Listo para evolucionar tu negocio con IA?</h2>
          <p className="cta-subtitle">
            Agenda una llamada de descubrimiento de 30 minutos. Analizaremos tu situación actual y te mostraremos exactamente cómo podemos ayudarte a escalar.
          </p>
          
          <div className="cta-buttons">
            <button className="btn btn-primary btn-lg">
              <Calendar size={18} /> Agendar Llamada Ahora
            </button>
            <button className="btn btn-outline btn-lg">
              <Mail size={18} /> Solicitar Información
            </button>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-logo">
            <span className="logo-text" style={{fontSize: '1.2rem'}}>AURA<span className="logo-accent">.ai</span></span>
            <p className="footer-tagline">Transformación Digital Inteligente</p>
          </div>
          <div className="footer-links">
            <a href="#servicios">Servicios</a>
            <a href="#proceso">Proceso</a>
            <a href="#casos">Casos de Uso</a>
          </div>
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} AURA AI Agency. Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterCTA;
