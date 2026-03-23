import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "FORMA took our vague idea and turned it into a product our users genuinely love. The attention to interaction detail is unlike anything I've seen from an agency.",
    name: 'Sarah Chen', role: 'CEO, Orbit Analytics',
    avatar: 'https://picsum.photos/100/100?random=60'
  },
  {
    quote: "Every design decision came with clear reasoning rooted in user behaviour. We shipped 3 weeks early and our conversion rate jumped 40% at launch.",
    name: 'Marcus Webb', role: 'Founder, Bloom Health',
    avatar: 'https://picsum.photos/100/100?random=61'
  },
  {
    quote: "Working with FORMA felt like having a senior design team embedded in our company. They pushed back when we were wrong and delivered when it mattered.",
    name: 'Priya Nair', role: 'CPO, Vault Finance',
    avatar: 'https://picsum.photos/100/100?random=62'
  },
];

const Testimonials = () => (
  <section id="about" className="testimonials-section">
    <div className="wrap">
      <motion.p className="section-label"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}>
        Client Voices
      </motion.p>
      <motion.h2 className="section-heading"
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}>
        Results speak <span className="teal">louder.</span>
      </motion.h2>

      <div className="testimonials-grid">
        {testimonials.map((t, i) => (
          <motion.div key={i} className="testi-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: i * 0.15, ease: [0.33, 1, 0.68, 1] }}>
            <p className="testi-quote">"{t.quote}"</p>
            <div className="testi-author">
              <img src={t.avatar} alt={t.name} className="testi-avatar" />
              <div>
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
