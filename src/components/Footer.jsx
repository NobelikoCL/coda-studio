import React from 'react';
import { motion } from 'framer-motion';
import LogoMark from './LogoMark';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <motion.div 
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="logo-container">
              <LogoMark size={28} />
              <span className="logo-text" style={{marginLeft: '0.4rem'}}>
                CODA<span className="logo-accent">STUDIO</span>
              </span>
            </div>
            <p className="footer-desc">
              Impulsamos el crecimiento de emprendedores con webs de alta gama y sistemas n8n automatizados.
            </p>
          </motion.div>
          
          <motion.div 
            className="footer-links"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="footer-title">Explorar</h4>
            <a href="#services">Páginas Web</a>
            <a href="#why-us">Automatizaciones</a>
            <a href="#methodology">Cómo trabajamos</a>
          </motion.div>

          <motion.div 
            className="footer-contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="footer-title">Hablemos de tu idea</h4>
            <a href="mailto:hola@codastudio.com">hola@codastudio.com</a>
            <p>Hecho con precisión para creadores.</p>
          </motion.div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} CODA STUDIO. All rights reserved.</p>
          <motion.div 
            className="badge-tech"
            whileHover={{ scale: 1.05, borderColor: '#FF664A', color: '#FF664A' }}
          >
             Powered by React & n8n
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
