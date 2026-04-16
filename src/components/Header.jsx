import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import LogoMark from './LogoMark';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`header ${scrolled ? 'glass-panel scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container header-content">
        <div className="logo-container">
          <LogoMark size={32} />
          <span className="logo-text" style={{marginLeft: '0.4rem'}}>
            CODA<span className="logo-accent">STUDIO</span>
          </span>
        </div>
        
        <nav className="desktop-nav">
          <a href="#services" className="nav-link">Servicios Web</a>
          <a href="#why-us" className="nav-link">Beneficios</a>
          <a href="#methodology" className="nav-link">Proceso</a>
        </nav>

        <div className="cta-container">
          <motion.a 
            href="#contact" 
            className="btn-secondary btn-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Comenzar Proyecto
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
