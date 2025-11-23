'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <footer ref={ref} className="bg-black border-t border-white/10 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 lg:gap-20 mb-16">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl sm:text-3xl font-black text-[#f5f5f5] uppercase tracking-wider mb-4">
              EzeeClothing
            </h3>
            <p className="text-[#f5f5f5]/60 text-sm leading-relaxed">
              Premium menswear for the modern gentleman. Crafted with precision, designed for life.
            </p>
          </motion.div>

          {/* Shop Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-sm font-mono text-[#f5f5f5] uppercase tracking-widest mb-4">
              Shop
            </h4>
            <ul className="space-y-3">
              {['New Arrivals', 'Ethnic Wear', 'Formal Suits', 'Accessories', 'Festive Collection', 'Sale'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="text-[#f5f5f5]/60 hover:text-[#4a4e4d] transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Customer Service */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-sm font-mono text-[#f5f5f5] uppercase tracking-widest mb-4">
              Support
            </h4>
            <ul className="space-y-3">
              {['Contact Us', 'Shipping Info', 'Returns', 'Size Guide', 'FAQ', 'Track Order'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[#f5f5f5]/60 hover:text-[#4a4e4d] transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-sm font-mono text-[#f5f5f5] uppercase tracking-widest mb-4">
              Newsletter
            </h4>
            <p className="text-[#f5f5f5]/60 text-sm mb-4">
              Subscribe for exclusive drops and updates
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent border border-[#333333] text-[#f5f5f5] px-4 py-3.5 text-sm focus:border-[#4a4e4d] focus:outline-none transition-all duration-300 placeholder:text-[#f5f5f5]/30"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#f5f5f5] text-[#0a0a0a] py-3.5 px-6 font-bold text-sm uppercase tracking-[0.15em] hover:bg-[#4a4e4d] hover:text-[#f5f5f5] transition-all duration-400"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="pt-8 border-t border-white/5"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-[#f5f5f5]/40 text-xs font-mono">
              © 2025 EzeeClothing. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-6">
              {['Instagram', 'Twitter', 'Facebook', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-[#f5f5f5]/40 hover:text-[#4a4e4d] transition-colors text-xs font-mono uppercase"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
