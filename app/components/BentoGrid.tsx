'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const categories = [
  {
    id: 1,
    title: 'Ethnic Wear',
    subtitle: 'Traditional Elegance',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    id: 2,
    title: 'Formal Suits',
    subtitle: 'Corporate Ready',
    image: 'https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=800&q=80',
    span: 'lg:col-span-1 lg:row-span-1',
  },
  {
    id: 3,
    title: 'Accessories',
    subtitle: 'Complete Your Look',
    image: 'https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=800&q=80',
    span: 'lg:col-span-1 lg:row-span-1',
  },
  {
    id: 4,
    title: 'Festive Collection',
    subtitle: 'Celebration Wear',
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e5?w=800&q=80',
    span: 'lg:col-span-1 lg:row-span-2',
  },
  {
    id: 5,
    title: 'Casual Wear',
    subtitle: 'Everyday Comfort',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80',
    span: 'lg:col-span-2 lg:row-span-1',
  },
];

function CategoryCard({ category, index }: { category: typeof categories[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`${category.span} relative group overflow-hidden cursor-pointer`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          src={category.image}
          alt={category.title}
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent group-hover:from-black/70 transition-all duration-500" />
      </div>

      {/* Content */}
      <div className="relative h-full min-h-[250px] sm:min-h-[300px] lg:min-h-[350px] flex flex-col justify-end p-6 sm:p-8 lg:p-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
        >
          {/* Subtitle */}
          <p className="text-xs sm:text-sm font-mono text-[#f5f5f5]/70 uppercase tracking-widest mb-2 group-hover:text-[#4a4e4d] transition-colors duration-300">
            {category.subtitle}
          </p>

          {/* Title */}
          <h3 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-[#f5f5f5] uppercase tracking-tighter leading-[0.95] mb-4 group-hover:text-[#4a4e4d] transition-colors duration-500">
            {category.title}
          </h3>

          {/* Hover Arrow */}
          <motion.div
            initial={{ x: -10, opacity: 0 }}
            whileHover={{ x: 0, opacity: 1 }}
            className="flex items-center gap-2"
          >
            <span className="text-sm font-mono text-[#f5f5f5] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Explore
            </span>
            <motion.svg
              className="w-6 h-6 text-[#f5f5f5] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>
          </motion.div>
        </motion.div>

        {/* Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-0 left-0 h-1 bg-[#4a4e4d] origin-left"
        />
      </div>
    </motion.div>
  );
}

export default function BentoGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
      <div className="max-w-[1800px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-[#f5f5f5] uppercase tracking-tighter mb-4">
            Shop By
            <br />
            <span className="text-[#4a4e4d]">Category</span>
          </h2>
          <p className="text-base sm:text-lg text-[#f5f5f5]/70 font-light max-w-2xl">
            Curated collections designed for every occasion and style preference
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 auto-rows-auto">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 sm:mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-[#333333] text-[#f5f5f5] font-bold text-sm uppercase tracking-wider hover:border-[#4a4e4d] hover:bg-[#4a4e4d] transition-all duration-300"
          >
            View All Collections
            <motion.svg
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
