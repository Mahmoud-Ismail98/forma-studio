import { motion } from 'framer-motion';
import { Zap, Clock, TrendingUp, Heart } from 'lucide-react';

const cards = [
  { icon: <Zap size={24} />, title: 'A brand that converts', desc: 'A cutting-edge web presence that commands attention and builds lasting trust.' },
  { icon: <Clock size={24} />, title: 'Reclaim your time', desc: 'Eliminate errors and recover valuable hours by automating repetitive tasks.' },
  { icon: <TrendingUp size={24} />, title: 'Scalability without chaos', desc: 'Build processes ready to scale without the immediate need for additional headcount.' },
  { icon: <Heart size={24} />, title: 'True partnership', desc: 'Interconnected tools and a dedicated team supporting you before, during, and after launch.' },
];

const ValueProp = () => (
  <section id="services" className="value-section">
    <div className="container">
      <div className="value-grid">
        <div className="value-left">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}>
            Your business is ready to scale, <br />
            <em className="accent-red">but is your tech stack holding you back?</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.15, ease: [0.33, 1, 0.68, 1] }}>
            Companies lose countless hours to manual processes, human errors, and a digital presence that doesn't reflect their true value.
          </motion.p>
          <motion.blockquote
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}>
            We build tailor-made solutions: websites, apps, and automations that streamline operations, renew your brand and make your business faster and more predictable.
          </motion.blockquote>
        </div>
        <div className="value-cards">
          {cards.map((c, i) => (
            <motion.div key={i} className="value-card"
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}>
              <div className="value-card-icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ValueProp;
