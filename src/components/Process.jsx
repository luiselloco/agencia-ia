import React from 'react';
import { Search, PenTool, Code, Zap } from 'lucide-react';
import './Process.css';

const steps = [
  {
    icon: <Search size={28} />,
    title: 'Diagnóstico',
    desc: 'Auditamos tus procesos actuales para descubrir cuellos de botella y oportunidades claras de automatización.'
  },
  {
    icon: <PenTool size={28} />,
    title: 'Diseño de Solución',
    desc: 'Creamos una arquitectura de IA a medida, seleccionando las mejores herramientas para tus necesidades específicas.'
  },
  {
    icon: <Code size={28} />,
    title: 'Implementación',
    desc: 'Desarrollamos e integramos los agentes y flujos de trabajo en tu ecosistema, sin interrumpir tu operación.'
  },
  {
    icon: <Zap size={28} />,
    title: 'Optimización Continua',
    desc: 'Monitoreamos el rendimiento, ajustamos modelos y escalamos las soluciones según el crecimiento de tu empresa.'
  }
];

const Process = () => {
  return (
    <section id="proceso" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Nuestro Proceso</h2>
          <p className="section-subtitle">Una metodología probada para integrar IA de forma segura y rentable en tu negocio.</p>
        </div>

        <div className="process-timeline">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">0{index + 1}</div>
              <div className="step-icon-wrapper">
                {step.icon}
              </div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
