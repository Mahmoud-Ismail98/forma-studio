import { motion } from 'framer-motion';

const services = [
  { title: 'UX Research & Audit',      desc: 'Data-driven studies to find friction, opportunity, and breakthrough clarity.' },
  { title: 'Product Design',           desc: 'End-to-end design from wireframe to high-fidelity, interactive prototype.' },
  { title: 'Design Systems',           desc: 'Scalable component libraries that keep your product consistent as it grows.' },
  { title: 'Front-End Development',    desc: 'React + TypeScript engineering that brings every design spec to life faithfully.' },
  { title: 'Motion & Microinteractions', desc: 'Intentional animation that guides users and communicates state elegantly.' },
];

const Services = () => (
  <section id="services" className="services-list-section">
    <div className="wrap">
      <motion.p className="section-label"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}>
        What We Do
      </motion.p>
      <motion.h2 className="section-heading"
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}>
        Every touchpoint, <span className="teal">considered.</span>
      </motion.h2>

      <div className="services-list">
        {services.map((s, i) => (
          <motion.div key={i} className="service-row"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}>
            <span className="service-row-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="service-row-title">{s.title}</span>
            <span className="service-row-desc">{s.desc}</span>
            <span className="service-row-arrow">↗</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
