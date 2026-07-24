'use client';

import { motion } from 'framer-motion';
import { CONTACT_INFO } from '@/lib/constants';

export default function FloatingActions() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0, x: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      'Hi! I\'m interested in learning more about Sunshine Real Estate & Marketing projects.'
    );
    window.open(
      `https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, '')}?text=${message}`,
      '_blank'
    );
  };

  const handleCall = () => {
    window.location.href = `tel:${CONTACT_INFO.phone}`;
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="fixed bottom-6 right-6 z-40 flex flex-col gap-4"
    >
      {/* WhatsApp Button */}
      <motion.button
        variants={itemVariants}
        whileHover={{ scale: 1.1, rotate: 10 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleWhatsApp}
        className="w-14 h-14 bg-green-500 text-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <svg
          className="w-7 h-7"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.782 1.14l-.356.187-3.422.512.524 3.405.381.617a9.9 9.9 0 001.362 3.017c1.075 1.413 2.93 2.998 5.042 3.618l.529.177c1.212.301 2.566.023 3.614-.671.489-.3 1.493-.823 1.821-1.212.327-.389.458-.837.611-1.271.154-.434.26-1.065.045-1.734-.107-.359-.49-.919-1.055-1.329-1.396-1.015-2.318-1.424-3.775-1.98-.865-.351-1.432-.571-2.091-.567-.59.003-1.239.199-1.736.595z" />
        </svg>
      </motion.button>

      {/* Call Button */}
      <motion.button
        variants={itemVariants}
        whileHover={{ scale: 1.1, rotate: -10 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleCall}
        className="w-14 h-14 bg-accent text-accent-foreground rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300"
        aria-label="Call us"
      >
        <svg
          className="w-7 h-7"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      </motion.button>
    </motion.div>
  );
}
