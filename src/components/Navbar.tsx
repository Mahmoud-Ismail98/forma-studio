import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <motion.header
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.33, 1, 0.68, 1] }}
    >
      <a href="#home" className="nav-logo">FORMA<span>.</span></a>
      <nav className="nav-links">
        {['Work', 'Process', 'Services', 'About', 'Contact'].map(l => (
          <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>
        ))}
      </nav>
      <button className="nav-cta">Start a Project</button>
    </motion.header>
  );
};

export default Navbar;
