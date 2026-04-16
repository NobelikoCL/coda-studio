import React from 'react';
import { Target, Frame, Settings, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';
import './Methodology.css';

const steps = [
  {
    icon: <Target className="step-icon" />,
    title: 'Definición y Estrategia',
    description: 'Entendemos tu emprendimiento. ¿Qué vendes? ¿Quién es tu cliente? ¿Qué procesos repetitivos te roban horas de tu día?'
  },
  {
    icon: <Frame className="step-icon" />,
    title: 'Diseño UX/UI Premium',
    description: 'Prototipamos la web para que luzca increíble. Nos aseguramos de mantener tu identidad fresca, moderna y atractiva visualmente.'
  },
  {
    icon: <Settings className="step-icon" />,
    title: 'Desarrollo & Configuración (n8n)',
    description: 'Programamos la web con React y configuramos Workflows automáticos de inteligencia de negocios para conectar tu email, CRM o pagos sin mover un dedo.'
  },
  {
    icon: <HeartHandshake className="step-icon" />,
    title: 'Despegue y Análisis',
    description: 'Lanzamos el producto al mundo. Te entregamos documentación sencilla y te enseñamos a operar tu nuevo piloto automático.'
  }
];

const Methodology = () => {
  return (
    <section id="methodology" className="methodology">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="section-title">Tu Proyecto en <span className="text-gradient">4 Pasos</span></h2>
          <p className="section-subtitle">Sin tecnicismos aburridos. Un proceso transparente y de puro impacto.</p>
        </motion.div>

        <div className="timeline">
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2 }}
            >
              <motion.div 
                className="timeline-marker glass-panel"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                {step.icon}
              </motion.div>
              <div className="timeline-content glass-panel">
                <h3 className="timeline-title">
                  <span className="step-number">0{index + 1}.</span> {step.title}
                </h3>
                <p className="timeline-text">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methodology;
