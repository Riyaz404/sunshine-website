'use client';

import { motion } from 'framer-motion';
import { INVESTMENT_CORRIDORS } from '@/lib/constants';
import GlassCard from '@/components/common/GlassCard';

export default function Investments() {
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
    <section id="investments" className="py-20 bg-background">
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
              Investment <span className="text-accent">Opportunities</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Explore high-growth investment corridors with proven returns and strategic development potential
            </p>
          </motion.div>

          {/* Investment Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {INVESTMENT_CORRIDORS.map((corridor, i) => (
              <motion.div
                key={corridor.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.6,
                  ease: 'easeOut',
                }}
              >
                <GlassCard index={i} className="p-8 h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold font-heading text-foreground mb-1">
                        {corridor.name}
                      </h3>
                      <p className="text-foreground/60 text-sm">{corridor.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-accent">{corridor.roi}</p>
                      <p className="text-foreground/60 text-xs">Average ROI</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4 pb-4 border-b border-foreground/10">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground/70">Available Properties</span>
                      <span className="font-bold text-foreground">{corridor.properties}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground/70">Market Status</span>
                      <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-bold">
                        {corridor.status}
                      </span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full px-4 py-2 bg-accent text-accent-foreground rounded-lg font-bold hover:shadow-lg transition-all duration-300"
                  >
                    View Details
                  </motion.button>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Investment Benefits */}
          <motion.div
            variants={itemVariants}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                title: 'Consistent Growth',
                description: 'Proven track record of 18-25% annual appreciation across all segments',
                icon: '📈',
              },
              {
                title: 'Low Risk',
                description: 'Backed by location analysis and market fundamentals in established areas',
                icon: '🛡️',
              },
              {
                title: 'Full Support',
                description: 'End-to-end investment guidance and property management services included',
                icon: '🤝',
              },
            ].map((benefit, i) => (
              <GlassCard key={i} index={i} className="text-center p-8">
                <div className="text-4xl mb-3">{benefit.icon}</div>
                <h4 className="text-lg font-bold text-foreground mb-2">{benefit.title}</h4>
                <p className="text-foreground/70 text-sm">{benefit.description}</p>
              </GlassCard>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
