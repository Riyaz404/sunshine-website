'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQ } from '@/lib/constants';
import GlassCard from '@/components/common/GlassCard';

export default function FAQSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="faq" className="py-20 bg-gradient-to-b from-background to-muted">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-foreground">
              Frequently Asked <span className="text-accent">Questions</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Find answers to common questions about our services and properties
            </p>
          </motion.div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {FAQ.map((item, i) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                custom={i}
              >
                <GlassCard
                  index={i % 3}
                  className="cursor-pointer p-0 overflow-hidden"
                  onClick={() =>
                    setExpandedId(expandedId === item.id ? null : item.id)
                  }
                >
                  <motion.div className="p-6 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-foreground flex-1">
                      {item.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: expandedId === item.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-accent text-2xl flex-shrink-0 ml-4"
                    >
                      ▼
                    </motion.div>
                  </motion.div>

                  <AnimatePresence>
                    {expandedId === item.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-foreground/10 px-6 py-4"
                      >
                        <p className="text-foreground/70 leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Still have questions? */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <p className="text-foreground/70 mb-4">Still have questions?</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-bold hover:shadow-lg transition-all duration-300"
            >
              Contact Our Team
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
