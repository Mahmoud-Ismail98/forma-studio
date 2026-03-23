import { motion } from 'framer-motion';

const steps = [
  { title: 'Discovery & Strategy', desc: 'We dive deep into your goals, users, and market. We map out the product vision, define success metrics, and craft a clear roadmap before any pixel lands on a canvas.', tag: 'Week 1–2' },
  { title: 'UX Research & Wireframing', desc: 'User journeys, information architecture, and low-fidelity wireframes are tested and validated. We build for people first — aesthetics come second.', tag: 'Week 2–3' },
  { title: 'Visual Design & Prototyping', desc: 'High-fidelity designs with your brand identity, motion specifications, and an interactive prototype that stakeholders can click through before development starts.', tag: 'Week 3–5' },
  { title: 'Development & QA', desc: 'Pixel-perfect front-end engineering with React and TypeScript, responsive across all viewports, tested on real devices and browsers with Lighthouse scores above 90.', tag: 'Week 5–8' },
  { title: 'Launch & Growth', desc: 'We don\'t disappear at launch. We monitor analytics, iterate based on real user data, and keep your product evolving as your business grows.', tag: 'Ongoing' },
];

const Process = () => (
  <section id="process" className="process-section">
    <div className="wrap">
      <motion.p className="section-label"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}>
        How We Work
      </motion.p>
      <motion.h2 className="section-heading"
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}>
        A process built on clarity, <span className="teal">not chaos.</span>
      </motion.h2>

      <div className="process-steps">
        {steps.map((s, i) => (
          <motion.div key={i} className="process-step"
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: [0.33, 1, 0.68, 1] }}>
            <div className="step-num">{String(i + 1).padStart(2, '0')}</div>
            <div className="step-body">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="step-tag">{s.tag}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
