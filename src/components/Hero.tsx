import { useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';

const wipe: Variants = {
  hidden: { y: '115%' },
  visible: (i: number) => ({
    y: '0%',
    transition: { duration: 1.05, delay: 0.5 + i * 0.12, ease: [0.33, 1, 0.68, 1] }
  })
};

const lines = ['Design that', 'moves', 'people forward.'];

const Hero = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const shapeY  = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const textY   = useTransform(scrollYProgress, [0, 1], ['0%', '55%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg)', minHeight: '100vh' }}>
      <div className="hero" style={{ position: 'relative', zIndex: 2 }}>
        {/* LEFT */}
        <motion.div className="hero-left" style={{ y: textY, opacity }}>
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Product Design Studio
          </motion.div>

          <h1 className="hero-title">
            {lines.map((line, i) => (
              <span key={i} className="reveal-wrap" style={{ display: 'block' }}>
                <motion.span
                  style={{ display: 'inline-block', color: i === 1 ? 'var(--teal)' : 'var(--white)' }}
                  custom={i} variants={wipe} initial="hidden" animate="visible"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1, ease: [0.33, 1, 0.68, 1] }}
          >
            We shape digital products that captivate users, elevate brands, and scale businesses — from first pixel to final launch.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.3, ease: [0.33, 1, 0.68, 1] }}
          >
            <button className="btn-primary">View Our Work</button>
            <button className="btn-ghost">How We Work →</button>
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <div className="hero-right">
          <motion.div className="hero-shape" style={{ y: shapeY }}
            animate={{ rotate: 360, borderRadius: ['44% 56% 38% 62% / 50% 30% 70% 50%', '62% 38% 56% 44% / 70% 50% 30% 50%', '44% 56% 38% 62% / 50% 30% 70% 50%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="hero-mockup"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.33, 1, 0.68, 1] }}
          >
            <div className="hero-mockup-bar">
              <div className="hero-mockup-dot" style={{ background: '#ff5f57' }} />
              <div className="hero-mockup-dot" style={{ background: '#febc2e' }} />
              <div className="hero-mockup-dot" style={{ background: '#28c840' }} />
            </div>
            <img src="https://picsum.photos/600/420?random=50" alt="Product preview" />
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div className="hero-scroll-hint"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
        <span>Scroll to explore</span>
        <motion.div
          style={{ width: 24, height: 40, border: '1.5px solid rgba(255,255,255,0.2)', borderRadius: 12, display: 'flex', justifyContent: 'center', paddingTop: 6 }}
          animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}>
          <motion.div
            style={{ width: 3, height: 8, background: 'var(--teal)', borderRadius: 3 }}
            animate={{ opacity: [1, 0, 1], y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
