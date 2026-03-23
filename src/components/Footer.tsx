import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer 
      className="footer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: 600 }}>Let's build the future, <span className="gradient-text">together.</span></h2>
        
        <button className="glass" style={{
          padding: '1rem 3rem',
          fontSize: '1.2rem',
          fontWeight: 600,
          color: 'var(--text-primary)',
          cursor: 'pointer',
          background: 'var(--accent-color)',
          border: 'none',
          boxShadow: '0 0 30px var(--accent-glow)'
        }}>
          Start a Project
        </button>

        <div style={{ marginTop: '4rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <p>© 2026 Crafted with Passion. All aesthetics preserved.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
