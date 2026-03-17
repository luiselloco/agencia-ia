import React from 'react';
import { Cpu, MessageSquare, LineChart, Blocks } from 'lucide-react';
import './Services.css';

const servicesList = [
  {
    icon: <Cpu size={32} />,
    title: 'Automatizaciones con IA',
    description: 'Optimizamos tus flujos de trabajo repetitivos mediante automatizaciones inteligentes, ahorrando horas valiosas a tu equipo.'
  },
  {
    icon: <MessageSquare size={32} />,
    title: 'Agentes Personalizados',
    description: 'Desarrollamos asistentes virtuales avanzados que atienden a tus clientes 24/7 en múltiples canales como WhatsApp, Web y Redes Sociales.'
  },
  {
    icon: <LineChart size={32} />,
    title: 'Consultoría Estratégica',
    description: 'Analizamos tu negocio para identificar oportunidades clave donde la inteligencia artificial puede escalar tus ventas y reducir costos.'
  },
  {
    icon: <Blocks size={32} />,
    title: 'Integraciones de Sistemas',
    description: 'Conectamos herramientas de IA con tu CRM, ERP o sistemas actuales para crear un ecosistema tecnológico unificado y potente.'
  }
];

const Services = () => {
  return (
    <section id="servicios" className="section bg-darker">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Nuestros Servicios</h2>
          <p className="section-subtitle">Soluciones de Inteligencia Artificial orientadas a resultados tangibles y medibles para tu negocio.</p>
        </div>

        <div className="services-grid">
          {servicesList.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
