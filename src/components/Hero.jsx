import React from 'react';
import { ArrowRight, Bot } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        
        <div className="hero-content animate-fade-in">
          <div className="hero-badge">
            <span className="pulse-dot"></span>
            Transformación Digital Inteligente
          </div>
          
          <h1 className="hero-title">
            Potencia tu Empresa con <br/>
            <span className="text-gradient">Inteligencia Artificial</span>
          </h1>
          
          <p className="hero-subtitle">
            Implementamos automatizaciones, agentes personalizados y soluciones de IA que reducen costos y multiplican tus resultados de negocio.
          </p>
          
          <div className="hero-cta-group">
            <a href="#contacto" className="btn btn-primary btn-lg">
              Agenda una Consultoría Gratuita <ArrowRight size={18} />
            </a>
            <a href="#servicios" className="btn btn-outline btn-lg">
              Explorar Soluciones
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glowing-orb">
            <div className="orb-icon">
              <Bot size={48} color="#fff" strokeWidth={1.5} />
            </div>
          </div>
          <div className="floating-elements">
             {/* Decorative floating points to match reference image */}
             <div className="particle p1"></div>
             <div className="particle p2"></div>
             <div className="particle p3"></div>
             <div className="particle p4"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
