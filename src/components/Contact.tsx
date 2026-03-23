import { motion } from 'framer-motion';

const Contact = () => (
  <>
    <section id="contact" style={{ background: 'var(--bg)', padding: '0 4rem' }}>
      <div className="contact-section wrap">
        {/* LEFT */}
        <motion.div className="contact-left"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}>
          <h2>
            Got a project<br />
            in <span className="teal">mind?</span>
          </h2>
          <p>
            We're selective about who we work with — not because we're precious, but because great work demands genuine partnership. Tell us about your project.
          </p>
          <div className="contact-info">
            <a href="mailto:hello@forma.studio">hello@forma.studio</a>
            <a href="tel:+10000000000">+1 (000) 000-0000</a>
          </div>
        </motion.div>

        {/* RIGHT — Form */}
        <motion.form
          className="contact-right"
          onSubmit={(e) => e.preventDefault()}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15, ease: [0.33, 1, 0.68, 1] }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
            <input className="cf-input" type="text" placeholder="Your name" />
            <input className="cf-input" type="email" placeholder="Your email" />
          </div>
          <input className="cf-input" type="text" placeholder="Company / Project" />
          <textarea className="cf-input" placeholder="Tell us about your project..." />
          <motion.button type="submit" className="cf-btn"
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>

    {/* Footer */}
    <footer className="footer wrap">
      <span className="footer-brand">FORMA<span>.</span></span>
      <div className="footer-links">
        <a href="#work">Work</a>
        <a href="#process">Process</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </div>
      <span className="footer-copy">© 2025 Forma Studio. All rights reserved.</span>
    </footer>
  </>
);

export default Contact;
