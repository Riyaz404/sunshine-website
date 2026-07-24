'use client';

import { motion } from 'framer-motion';
import GlassCard from '@/components/common/GlassCard';

export default function About() {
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

  const values = [
    {
      title: 'Integrity',
      description: 'Transparent dealings and ethical practices in all transactions',
    },
    {
      title: 'Excellence',
      description: 'Premium quality service delivery beyond expectations',
    },
    {
      title: 'Innovation',
      description: 'Cutting-edge technology in real estate solutions',
    },
    {
      title: 'Community',
      description: 'Building lasting relationships with clients and stakeholders',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-muted">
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
              About <span className="text-accent">Sunshine Real Estate & Marketing</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Established in 2019, we bring over 20 years of experience in real estate sales and marketing to every project we represent.
            </p>
          </motion.div>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
            {/* Left Column */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-3xl font-bold font-heading text-foreground">Our Story</h3>
              <p className="text-foreground/70 leading-relaxed">
                Sunshine Real Estate & Marketing is a well-established real estate marketing firm founded in 2019, backed by professionals with over 20 years of industry experience in real estate sales and marketing.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                We combine modern technology-driven marketing with proven conventional sales strategies to deliver consistent results for developers, channel partners, and investors across Hyderabad.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-bold hover:shadow-lg transition-all duration-300 w-fit"
              >
                Learn Our Journey
              </motion.button>
            </motion.div>

            {/* Right Column - Mission & Vision */}
            <motion.div variants={itemVariants} className="space-y-6">
              <GlassCard className="p-8">
                <h4 className="text-xl font-bold font-heading text-accent mb-4">Our Mission</h4>
                <p className="text-foreground/80">
                  To not just market real estate, but to build trust, deliver results, and shape a future of growth for every client we serve.
                </p>
              </GlassCard>
              <GlassCard className="p-8">
                <h4 className="text-xl font-bold font-heading text-accent mb-4">Our Motto</h4>
                <p className="text-foreground/80">
                  Connecting the right properties with the right people through innovation, trust, and transparency.
                </p>
              </GlassCard>
            </motion.div>
          </div>

          {/* Core Values */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-3xl font-bold font-heading text-center text-foreground mb-12">
              Our Core <span className="text-accent">Values</span>
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              {values.map((value, i) => (
                <GlassCard key={i} index={i} className="text-center p-8">
                  <h4 className="text-xl font-bold text-accent mb-3">{value.title}</h4>
                  <p className="text-foreground/70">{value.description}</p>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
