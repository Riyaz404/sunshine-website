'use client';

import { motion } from 'framer-motion';
import { SERVICES } from '@/lib/constants';
import GlassCard from '@/components/common/GlassCard';

export default function Services() {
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
    <section id="services" className="py-20 bg-background">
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
              Our <span className="text-accent">Services</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Real estate marketing, sales enablement, and channel-partner support tailored for developers and investors.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, i) => (
              <GlassCard
                key={service.id}
                index={i % 3}
                className="p-8 h-full flex flex-col"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold font-heading text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-foreground/70 text-sm leading-relaxed flex-grow">
                  {service.description}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 text-accent font-bold text-sm hover:text-accent/80 transition-colors duration-300 flex items-center gap-2 self-start"
                >
                  Learn More →
                </motion.button>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
