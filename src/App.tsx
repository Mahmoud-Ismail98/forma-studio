import { useScroll, useSpring, motion } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import Navbar       from './components/Navbar.tsx';
import Hero         from './components/Hero.tsx';
import Marquee      from './components/Marquee.tsx';
import Process      from './components/Process.tsx';
import Stats        from './components/Stats.tsx';
import Work         from './components/Work.tsx';
import Testimonials from './components/Testimonials.tsx';
import Services     from './components/Services.tsx';
import Contact      from './components/Contact.tsx';
import './index.css';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 });

  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2, smoothWheel: true }}>
      <motion.div className="progress-bar" style={{ scaleX }} />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Process />
        <Stats />
        <Work />
        <Testimonials />
        <Services />
        <Contact />
      </main>
    </ReactLenis>
  );
}

export default App;
