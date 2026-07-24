'use client';

import { motion } from 'framer-motion';
import GlassCard from '@/components/common/GlassCard';

export default function CTA() {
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
    <section className="py-20 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <GlassCard className="p-12 md:p-16 text-center">
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold font-heading mb-6 text-foreground"
            >
              Ready to Find Your Perfect Property?
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto"
            >
              Join hundreds of satisfied clients and channel partners who trust Sunshine Real Estate & Marketing for premium projects, transparent deals, and dependable execution.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-accent text-accent-foreground rounded-lg font-bold text-lg hover:shadow-2xl transition-all duration-300"
              >
                Schedule Consultation
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-foreground rounded-lg font-bold text-lg hover:bg-white/20 transition-all duration-300"
              >
                Browse Properties
              </motion.button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={itemVariants}
              className="mt-12 pt-12 border-t border-foreground/10 grid md:grid-cols-3 gap-8"
            >
              {[
                { value: '500+', label: 'Residential Flats Sold' },
                { value: '5,000+', label: 'Plots Sold' },
                { value: '10+ Lakh', label: 'Verified Buyer Database' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-3xl font-bold text-accent mb-2">{stat.value}</p>
                  <p className="text-foreground/70">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
