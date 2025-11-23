'use client';

import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-man-in-black-suit-walking-8021/1080p.mp4"
            type="video/mp4"
          />
        </video>
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-center space-y-6 sm:space-y-8 max-w-4xl"
        >
          {/* Season Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="inline-block"
          >
            <span className="px-4 py-2 border border-[var(--primary-light)]/50 text-[var(--primary-light)] text-xs sm:text-sm font-mono tracking-widest uppercase glass rounded-lg">
              New Season
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-5xl sm:text-7xl lg:text-8xl xl:text-[10rem] font-display font-bold text-[var(--text-primary)] uppercase tracking-tighter leading-[0.9] mb-6"
          >
            New Season
            <br />
            <span className="gradient-text inline-block mt-2">/ 2025</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-base sm:text-lg lg:text-xl text-[var(--text-secondary)] font-light max-w-2xl mx-auto"
          >
            Discover premium menswear blending tradition with contemporary style
            <br className="hidden sm:block" />
            Crafted for the modern Indian gentleman
          </motion.p>

          {/* CTA Button with Hover Fill Effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 sm:px-12 py-4 sm:py-5 overflow-hidden"
            >
              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-hover)] rounded-lg" style={{ boxShadow: 'var(--shadow-glow)' }} />
              
              {/* Hover Effect */}
              <motion.div
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute inset-0 bg-gradient-to-r from-[var(--secondary)] to-[var(--secondary-hover)] rounded-lg"
              />
              
              {/* Text */}
              <span className="relative z-10 flex items-center gap-2 text-sm sm:text-base lg:text-lg font-bold tracking-[0.15em] uppercase text-white transition-colors duration-400">
                Shop Collection
                <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5, repeat: Infinity, repeatType: 'reverse' }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs font-mono text-[var(--text-tertiary)] uppercase tracking-wider">
                Scroll
              </span>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <svg
                  className="w-5 h-5 text-[var(--primary-light)]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
