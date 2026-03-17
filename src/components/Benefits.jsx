import React from 'react';
import { Target, Lightbulb, TrendingUp, Users } from 'lucide-react';
import './Benefits.css';

const benefits = [
  {
    icon: <Target size={24} />,
    title: 'Enfoque en Resultados',
    desc: 'No vendemos humo. Implementamos IA únicamente donde genera un ROI (Retorno de Inversión) claro y medible para tu empresa.'
  },
  {
    icon: <Lightbulb size={24} />,
    title: 'IA Práctica, no Teórica',
    desc: 'Soluciones reales que tu equipo puede empezar a usar desde el primer día, diseñadas para resolver problemas concretos.'
  },
  {
    icon: <TrendingUp size={24} />,
    title: 'Soluciones a Medida',
    desc: 'Entendemos que cada negocio es único. Adaptamos la tecnología a tus flujos de trabajo, no al revés.'
  },
  {
    icon: <Users size={24} />,
    title: 'Acompañamiento Continuo',
    desc: 'Nos convertimos en tu brazo tecnológico. Te capacitamos y damos soporte constante para garantizar el éxito de la adopción.'
  }
];

const Benefits = () => {
  return (
    <section id="beneficios" className="section bg-darker">
      <div className="container">
        <div className="benefits-layout">
          <div className="benefits-text">
            <h2 className="section-title" style={{textAlign: 'left'}}>¿Por qué elegirnos como tu Agencia de IA?</h2>
            <p className="section-subtitle" style={{textAlign: 'left', margin: '0 0 40px 0'}}>
              Nos diferenciamos por nuestro enfoque pragmático. No implementamos tecnología por moda, sino para resolver problemas de negocio y aumentar tu rentabilidad.
            </p>
            <div className="benefits-cta">
              <a href="#contacto" className="btn btn-primary">Descubre el impacto</a>
            </div>
          </div>
          
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-item">
                <div className="benefit-icon">
                  {benefit.icon}
                </div>
                <div>
                  <h4 className="benefit-title">{benefit.title}</h4>
                  <p className="benefit-desc">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
