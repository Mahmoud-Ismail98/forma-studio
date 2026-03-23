import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const projects = [
  { tag: 'SaaS', title: 'Orbit Analytics',  img: 'https://picsum.photos/900/600?random=30' },
  { tag: 'Mobile App', title: 'Bloom Health',   img: 'https://picsum.photos/900/600?random=31' },
  { tag: 'E-Commerce', title: 'Terrain Goods',  img: 'https://picsum.photos/900/600?random=32' },
  { tag: 'Web Platform', title: 'Paletto Design', img: 'https://picsum.photos/900/600?random=33' },
  { tag: 'Fintech', title: 'Vault Finance',   img: 'https://picsum.photos/900/600?random=34' },
];

const Card = ({ p, wide, delay }: { p: typeof projects[0]; wide: boolean; delay: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  return (
    <motion.div ref={ref} className={`p-card ${wide ? 'wide' : 'narrow'}`}
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1, delay, ease: [0.33, 1, 0.68, 1] }}>
      <motion.img src={p.img} alt={p.title} style={{ y: imgY }} />
      <div className="p-card-overlay">
        <div className="p-tag">{p.tag}</div>
        <div className="p-title">{p.title}</div>
      </div>
    </motion.div>
  );
};

const Work = () => (
  <section id="work" className="portfolio-section">
    <div className="wrap">
      <motion.p className="section-label"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}>
        Selected Work
      </motion.p>
      <motion.h2 className="section-heading"
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}>
        Products we're <span className="teal">proud to ship.</span>
      </motion.h2>

      <div className="portfolio-grid">
        <Card p={projects[0]} wide={true}  delay={0}    />
        <Card p={projects[1]} wide={false} delay={0.12} />
        <Card p={projects[2]} wide={false} delay={0}    />
        <Card p={projects[3]} wide={true}  delay={0.12} />
        <Card p={projects[4]} wide={false} delay={0}    />
        {/* Filler card */}
        <motion.div className="p-card wide"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1, delay: 0.12, ease: [0.33, 1, 0.68, 1] }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--teal-dim)' }}>
          <p style={{ color: 'var(--teal)', fontSize: '1.1rem', fontWeight: 700 }}>
            More coming soon →
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Work;
