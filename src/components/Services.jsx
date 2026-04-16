import React from 'react';
import { MousePointerClick, TrendingUp, Sparkles, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import './Services.css';

const servicesData = [
  {
    icon: <MousePointerClick className="service-icon" />,
    title: 'Landing Pages que Convierten',
    desc: 'La página de destino perfecta para tus campañas de ads. Rapidez, diseño persuasivo y métricas conectadas para multiplicar las ventas de tu servicio o producto.'
  },
  {
    icon: <Sparkles className="service-icon purple-gradient" />,
    title: 'E-commerce & Tiendas Modernas',
    desc: 'Superamos las limitaciones visuales para construir una vitrina digital que tus clientes amen recorrer. Configuración completa de pasarela de pagos integrada.'
  },
  {
    icon: <TrendingUp className="service-icon orange-gradient" />,
    title: 'Automatización n8n + IA',
    desc: 'Ahorra sueldos en administración. Flujos de e-mail marketing, auto-respuestas de IA en WhatsApp, e inserciones en hojas de cálculo totalmente en piloto automático.'
  },
  {
    icon: <Code2 className="service-icon" />,
    title: 'Sistemas a la Medida (MVP)',
    desc: '¿Tienes una idea para una app o plataforma? Desarrollamos la versión viable con tecnología moderna en pocas semanas para que salgas al mercado sin perder tiempo.'
  }
];

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="section-title">Catálogo Coda <span className="text-gradient-n8n">Machine</span></h2>
          <p className="section-subtitle">Soluciones de software pensadas empáticamente para escalar tu facturación.</p>
        </motion.div>

        <div className="services-grid">
          {servicesData.map((service, index) => (
            <motion.div 
              key={index} 
              className="service-card glass-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5, background: 'rgba(30, 35, 45, 0.8)' }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={`service-icon-wrapper w-${index}`}>
                {service.icon}
              </div>
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-text">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
