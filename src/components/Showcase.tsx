import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Showcase = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={targetRef} className="showcase-section">
      <div className="showcase-sticky">
        <h2 style={{ 
          position: 'absolute', 
          top: '4rem', 
          left: '4vw', 
          fontSize: 'clamp(3rem, 6vw, 5rem)', 
          zIndex: 10,
          mixBlendMode: 'difference',
          color: '#fff',
          fontWeight: 800,
          letterSpacing: '-0.04em'
        }}>
          Selected Works.
        </h2>
        <motion.div className="showcase-content" style={{ x }}>
          {[1, 2, 3, 4, 5].map((item) => (
            <motion.div 
               key={item} 
               className="showcase-item"
               initial={{ scale: 0.9, opacity: 0.6 }}
               whileInView={{ scale: 1, opacity: 1 }}
               viewport={{ once: false, amount: 0.3 }}
               transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
            >
               <motion.div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: '24px' }}>
                 <motion.img 
                   src={`https://picsum.photos/1000/800?random=${item}`} 
                   alt={`Showcase ${item}`} 
                   loading="lazy"
                   whileHover={{ scale: 1.05 }}
                   transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
                   style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                 />
               </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Showcase;
