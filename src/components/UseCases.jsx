import React from 'react';
import './UseCases.css';

const cases = [
  {
    category: 'Soporte al Cliente',
    title: 'Resolución 24/7 con Agentes Autónomos',
    desc: 'Empresa de e-commerce redujo el tiempo de respuesta de 4 horas a 3 segundos, manejando el 80% de las consultas sin intervención humana.',
    metric: '+80%',
    metricDesc: 'Consultas resueltas'
  },
  {
    category: 'Ventas B2B',
    title: 'Cualificación Automática de Leads',
    desc: 'Agencia inmobiliaria implementó un sistema que pre-califica prospectos por WhatsApp y agenda reuniones solo con clientes de alto valor.',
    metric: '3X',
    metricDesc: 'Reuniones agendadas'
  },
  {
    category: 'Operaciones',
    title: 'Extracción de Datos en Documentos',
    desc: 'Firma legal automatizó la lectura y clasificación de contratos, ahorrando cientos de horas mensuales a su equipo de paralegales.',
    metric: '-90%',
    metricDesc: 'Tiempo administrativo'
  }
];

const UseCases = () => {
  return (
    <section id="casos" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Casos de Uso Reales</h2>
          <p className="section-subtitle">Ejemplos concretos de cómo la Inteligencia Artificial está transformando industrias hoy mismo.</p>
        </div>

        <div className="cases-grid">
          {cases.map((c, index) => (
            <div key={index} className="case-card">
              <div className="case-category">{c.category}</div>
              <h3 className="case-title">{c.title}</h3>
              <p className="case-desc">{c.desc}</p>
              
              <div className="case-metric-box">
                <div className="case-metric">{c.metric}</div>
                <div className="case-metric-desc">{c.metricDesc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
