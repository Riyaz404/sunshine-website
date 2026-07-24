'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CONTACT_INFO, NAV_LINKS, SOCIAL_LINKS } from '@/lib/constants';

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-4 mb-4">
              <Image
                src="/Sunshine Logo Final-01-01 (1).png"
                alt="Sunshine Real Estate & Marketing Logo"
                width={72}
                height={72}
                className="rounded-full shadow-md"
              />
              <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
                <span className="text-white block">Sunshine</span>
                <span className="text-white block">Real Estate & Marketing</span>
              </h3>
            </div>
            <p className="text-white/90 text-sm leading-relaxed">
              Building trust, delivering value, and creating growth through transparent real estate marketing solutions in Hyderabad.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.slice(0, 4).map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-accent transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link href="#services" className="text-primary-foreground/80 hover:text-accent transition-colors duration-300 text-sm">Residential</Link></li>
              <li><Link href="#services" className="text-primary-foreground/80 hover:text-accent transition-colors duration-300 text-sm">Commercial</Link></li>
              <li><Link href="#services" className="text-primary-foreground/80 hover:text-accent transition-colors duration-300 text-sm">Investments</Link></li>
              <li><Link href="#services" className="text-primary-foreground/80 hover:text-accent transition-colors duration-300 text-sm">Consultation</Link></li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="text-primary-foreground/80">
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-accent transition-colors duration-300">
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="text-primary-foreground/80">
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-accent transition-colors duration-300">
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="text-primary-foreground/80">
                {CONTACT_INFO.address}
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 py-8" />

        {/* Bottom Footer */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-white/90 text-sm">
            © 2024 Sunshine Real Estate & Marketing. All rights reserved.
          </p>
          
          {/* Social Links */}
          <div className="flex gap-6 mt-4 md:mt-0">
            {SOCIAL_LINKS.map((link) => (
              <motion.a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="text-primary-foreground/70 hover:text-accent transition-colors duration-300 text-xl"
                aria-label={link.platform}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
