'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { TEAM_MEMBERS } from '@/lib/constants';
import GlassCard from '@/components/common/GlassCard';

export default function Leadership() {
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
    <section id="team" className="py-20 bg-gradient-to-b from-background to-muted">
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
              Our <span className="text-accent">Team</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Meet the professionals behind Sunshine Real Estate & Marketing and our channel-led success model.
            </p>
          </motion.div>

          {/* Team Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.6,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -10 }}
              >
                <GlassCard index={i % 3} className="overflow-hidden">
                  {/* Member Image Placeholder */}
                  <div className="relative h-48 bg-gradient-to-br from-accent/30 to-primary/30 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
                    <div className="text-6xl">👤</div>
                  </div>

                  {/* Member Info */}
                  <h3 className="text-xl font-bold font-heading text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-accent font-semibold text-sm mb-3">{member.position}</p>
                  <p className="text-foreground/70 text-sm leading-relaxed">{member.bio}</p>

                  {/* Social Links */}
                  <div className="flex gap-3 mt-4 pt-4 border-t border-foreground/10">
                    {['LinkedIn', 'Twitter', 'Email'].map((social, j) => (
                      <motion.button
                        key={j}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-accent hover:text-primary transition-colors duration-300 text-xs font-semibold"
                      >
                        {social}
                      </motion.button>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Team Culture Statement */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <GlassCard className="p-8 md:p-12">
              <h3 className="text-2xl font-bold font-heading text-foreground mb-4">
                Building Trust. Delivering Value. Creating Growth.
              </h3>
              <p className="text-foreground/70 leading-relaxed max-w-2xl mx-auto">
                Our team combines industry experience, channel partner strength, and transparent execution to create long-term value for developers, investors, and buyers alike.
              </p>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
