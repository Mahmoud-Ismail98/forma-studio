import { motion, type Variants } from 'framer-motion';
import { Layers, Zap, Smartphone } from 'lucide-react';

const features = [
  {
    icon: <Layers size={32} />,
    title: "Smooth Parallax",
    description: "Immersive depth and motion that keeps users engaged as they scroll."
  },
  {
    icon: <Zap size={32} />,
    title: "Lightning Fast",
    description: "Optimized performance ensuring 60fps animations across all devices."
  },
  {
    icon: <Smartphone size={32} />,
    title: "Responsive Design",
    description: "Flawless aesthetics adapted meticulously for mobile and desktop."
  }
];

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 50 },
  visible: { 
    opacity: 1, 
    scale: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] }
  }
};

const Features = () => {
  return (
    <section className="features-section container">
      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'row', 
          gap: '4rem', 
          alignItems: 'flex-start',
          flexWrap: 'wrap'
        }}
      >
        <div style={{ flex: '1 1 400px', position: 'sticky', top: '25vh' }}>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
          >
            <h2 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
              Uncompromising <br/><span className="accent-text">Quality</span>.
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '500px', lineHeight: 1.6 }}>
              We blend cutting-edge technology with premium design to create unforgettable, elegant digital experiences that leave a lasting impression.
            </p>
          </motion.div>
        </div>

        <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '3rem', paddingTop: '5vh', paddingBottom: '10vh' }}>
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              className="feature-card glass" 
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-150px" }}
              style={{ padding: '4rem 3rem', backdropFilter: 'blur(10px)' }}
            >
              <div className="feature-icon-wrapper" style={{ display: 'inline-flex' }}>
                {feature.icon}
              </div>
              <h3 className="feature-title" style={{ fontSize: '1.8rem', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
                {feature.title}
              </h3>
              <p className="feature-text" style={{ fontSize: '1.1rem' }}>
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
