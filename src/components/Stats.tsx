import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { n: 120, s: '+', label: 'Products Shipped' },
  { n: 40,  s: '+', label: 'Global Clients'   },
  { n: 98,  s: '%', label: 'Client Retention'  },
  { n: 7,   s: '+', label: 'Design Awards'     },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  useEffect(() => {
    if (!inView) return;
    let v = 0;
    const step = Math.ceil(target / 50);
    const t = setInterval(() => { v = Math.min(v + step, target); setVal(v); if (v >= target) clearInterval(t); }, 28);
    return () => clearInterval(t);
  }, [inView, target]);
  return <span ref={ref}>{val}{suffix}</span>;
};

const Stats = () => (
  <div className="stats-strip">
    <div className="stats-strip-inner wrap">
      {stats.map((s, i) => (
        <motion.div key={i} className="strip-stat"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}>
          <div className="strip-num"><Counter target={s.n} suffix={s.s} /></div>
          <div className="strip-label">{s.label}</div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default Stats;
