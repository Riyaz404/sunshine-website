'use client';

import { motion } from 'framer-motion';
import { WHY_CHOOSE_US } from '@/lib/constants';
import AnimatedCounter from '@/components/common/AnimatedCounter';
import GlassCard from '@/components/common/GlassCard';

export default function WhyChooseUs() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section id="why-us" className="py-20 bg-gradient-to-b from-muted to-background">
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
              Why Choose <span className="text-accent">Sunshine Real Estate & Marketing?</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Trusted by developers, channel partners, and buyers for transparent execution and dependable growth.
            </p>
          </motion.div>

          {/* Statistics Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {WHY_CHOOSE_US.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.6,
                  ease: 'easeOut',
                }}
              >
                <GlassCard index={i} className="text-center p-8 h-full flex flex-col justify-center">
                  <div className="mb-4">
                    <AnimatedCounter
                      value={parseInt(item.value)}
                      suffix={item.unit ? ` ${item.unit}` : ''}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-foreground/70 text-sm">{item.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Additional Benefits */}
          <motion.div
            variants={itemVariants}
            className="grid md:grid-cols-2 gap-8"
          >
            <GlassCard className="p-8">
              <h3 className="text-2xl font-bold font-heading text-foreground mb-4">
                Expert <span className="text-accent">Knowledge</span>
              </h3>
              <ul className="space-y-3">
                {[
                  'In-depth market analysis and trends',
                  'Strategic property recommendations',
                  'Legal compliance expertise',
                  'Investment ROI optimization',
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-accent font-bold text-lg">✓</span>
                    <span className="text-foreground/80">{benefit}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard className="p-8">
              <h3 className="text-2xl font-bold font-heading text-foreground mb-4">
                Superior <span className="text-accent">Service</span>
              </h3>
              <ul className="space-y-3">
                {[
                  '24/7 dedicated client support',
                  'Transparent and ethical practices',
                  'Hassle-free transaction process',
                  'Ongoing relationship management',
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-accent font-bold text-lg">✓</span>
                    <span className="text-foreground/80">{benefit}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
