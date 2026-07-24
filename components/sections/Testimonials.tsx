'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TESTIMONIALS } from '@/lib/constants';
import GlassCard from '@/components/common/GlassCard';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    if (!autoRotate) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoRotate]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-foreground">
              What Our <span className="text-accent">Clients Say</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Real experiences from satisfied clients across Hyderabad
            </p>
          </motion.div>

          {/* Testimonials Carousel */}
          <div
            className="relative h-64 md:h-56 flex items-center justify-center"
            onMouseEnter={() => setAutoRotate(false)}
            onMouseLeave={() => setAutoRotate(true)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <GlassCard className="h-full flex flex-col justify-between p-8">
                  <div>
                    <div className="flex gap-1 mb-4">
                      {[...Array(TESTIMONIALS[current].rating)].map((_, i) => (
                        <span key={i} className="text-accent text-xl">★</span>
                      ))}
                    </div>
                    <p className="text-foreground/80 text-lg italic mb-4">
                      &quot;{TESTIMONIALS[current].content}&quot;
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{TESTIMONIALS[current].name}</p>
                    <p className="text-foreground/60 text-sm">{TESTIMONIALS[current].role}</p>
                  </div>
                </GlassCard>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Dots */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-3 mt-12"
          >
            {TESTIMONIALS.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => {
                  setCurrent(i);
                  setAutoRotate(false);
                }}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === current ? 'bg-accent w-8' : 'bg-foreground/30'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </motion.div>

          {/* Testimonials Grid */}
          <motion.div
            variants={itemVariants}
            className="grid md:grid-cols-3 gap-6 mt-16"
          >
            {TESTIMONIALS.map((testimonial, i) => (
              <GlassCard key={testimonial.id} index={i % 3} className="p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-accent text-lg">★</span>
                  ))}
                </div>
                <p className="text-foreground/70 text-sm mb-3">{testimonial.content}</p>
                <p className="font-bold text-sm text-foreground">{testimonial.name}</p>
                <p className="text-foreground/60 text-xs">{testimonial.role}</p>
              </GlassCard>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
