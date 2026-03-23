import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  { q: 'How long does a typical project take?', a: 'Most websites are delivered within 4–8 weeks depending on scope. Complex platforms or full brand identities may take longer. We\'ll give you a precise timeline after our discovery call.' },
  { q: 'Do you work with international clients?', a: 'Absolutely. We work with clients across Europe, the US, and beyond. All communication happens in English and our team is fully distributed.' },
  { q: 'What technologies do you use?', a: 'We primarily work with React, Next.js, TypeScript, and Framer Motion for the frontend. For backends we use Node.js, Supabase, or headless CMS solutions depending on the project.' },
  { q: 'Can you help with ongoing maintenance?', a: 'Yes. We offer retainer agreements for clients who need ongoing support, performance optimization, and feature development after launch.' },
];

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}>
          Frequently <span className="accent-red">Asked.</span>
        </motion.h2>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <motion.div key={i} className="faq-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.33, 1, 0.68, 1] }}>
              <button className={`faq-q ${open === i ? 'open' : ''}`} onClick={() => setOpen(open === i ? null : i)}>
                <span className="faq-q-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="faq-q-text">{faq.q}</span>
                <span className="faq-q-icon">+</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div className="faq-a"
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}>
                    <div className="faq-a-inner">{faq.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
