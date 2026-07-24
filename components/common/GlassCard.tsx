'use client';

import { motion, MotionProps } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassCardProps extends MotionProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  index?: number;
}

export default function GlassCard({
  children,
  className = '',
  hover = true,
  index = 0,
  ...motionProps
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.1,
        duration: 0.6,
        ease: 'easeOut',
      }}
      whileHover={hover ? { y: -5, scale: 1.02 } : undefined}
      className={`bg-background/30 backdrop-blur-xl border border-white/20 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 ${className}`}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}
