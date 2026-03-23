import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.1, 1, 1, 0.1]);
  const yPos = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section 
      ref={containerRef} 
      className="container"
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10vh 0' }}
    >
      <motion.div style={{ maxWidth: '800px', y: yPos, opacity: textOpacity }}>
        <h2 style={{ fontSize: '1.5rem', color: 'var(--accent-color)', marginBottom: '2rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Who We Are
        </h2>
        <p style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.02em' }}>
          We don't just build websites. We engineer <span style={{ color: '#fff' }}>digital ecosystems</span> that push boundaries, defy conventions, and captivate audiences. Our approach fuses art with code to deliver unmistakable value.
        </p>
      </motion.div>
    </section>
  );
};

export default About;
