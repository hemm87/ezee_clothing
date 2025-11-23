'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sizeChart = [
  { size: 'S', chest: '36-38', waist: '28-30', shoulder: '16-17', length: '27' },
  { size: 'M', chest: '38-40', waist: '30-32', shoulder: '17-18', length: '28' },
  { size: 'L', chest: '40-42', waist: '32-34', shoulder: '18-19', length: '29' },
  { size: 'XL', chest: '42-44', waist: '34-36', shoulder: '19-20', length: '30' },
  { size: 'XXL', chest: '44-46', waist: '36-38', shoulder: '20-21', length: '31' },
];

export default function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-[#0a0a0a] border border-white/10 shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-sm"
          >
            {/* Header */}
            <div className="sticky top-0 bg-[#0a0a0a] border-b border-white/10 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-black text-[#f5f5f5] uppercase tracking-tight">
                Size Guide
              </h2>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors"
              >
                <svg className="w-6 h-6 text-[#f5f5f5]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-8">
              {/* Info */}
              <div className="bg-[#333333]/20 p-4 rounded">
                <p className="text-[#f5f5f5]/80 text-sm leading-relaxed">
                  All measurements are in <span className="font-bold text-[#4a4e4d]">inches (cm)</span>. 
                  For the best fit, measure yourself and compare with the size chart below.
                </p>
              </div>

              {/* Size Chart Table */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-4 px-4 text-[#f5f5f5] font-mono text-sm uppercase tracking-wider">
                        Size
                      </th>
                      <th className="text-left py-4 px-4 text-[#f5f5f5] font-mono text-sm uppercase tracking-wider">
                        Chest
                      </th>
                      <th className="text-left py-4 px-4 text-[#f5f5f5] font-mono text-sm uppercase tracking-wider">
                        Waist
                      </th>
                      <th className="text-left py-4 px-4 text-[#f5f5f5] font-mono text-sm uppercase tracking-wider">
                        Shoulder
                      </th>
                      <th className="text-left py-4 px-4 text-[#f5f5f5] font-mono text-sm uppercase tracking-wider">
                        Length
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sizeChart.map((item, index) => (
                      <motion.tr
                        key={item.size}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <span className="inline-block bg-[#4a4e4d] text-[#f5f5f5] px-3 py-1 rounded font-bold text-sm">
                            {item.size}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-[#f5f5f5]/80">{item.chest}&quot;</td>
                        <td className="py-4 px-4 text-[#f5f5f5]/80">{item.waist}&quot;</td>
                        <td className="py-4 px-4 text-[#f5f5f5]/80">{item.shoulder}&quot;</td>
                        <td className="py-4 px-4 text-[#f5f5f5]/80">{item.length}&quot;</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* How to Measure */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#f5f5f5] uppercase tracking-tight">
                  How to Measure
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#333333]/20 p-4 rounded">
                    <h4 className="font-mono text-[#4a4e4d] text-sm uppercase mb-2">Chest</h4>
                    <p className="text-[#f5f5f5]/70 text-sm">
                      Measure around the fullest part of your chest, keeping the tape horizontal.
                    </p>
                  </div>
                  <div className="bg-[#333333]/20 p-4 rounded">
                    <h4 className="font-mono text-[#4a4e4d] text-sm uppercase mb-2">Waist</h4>
                    <p className="text-[#f5f5f5]/70 text-sm">
                      Measure around your natural waistline, keeping the tape comfortably loose.
                    </p>
                  </div>
                  <div className="bg-[#333333]/20 p-4 rounded">
                    <h4 className="font-mono text-[#4a4e4d] text-sm uppercase mb-2">Shoulder</h4>
                    <p className="text-[#f5f5f5]/70 text-sm">
                      Measure from one shoulder point to the other across the back.
                    </p>
                  </div>
                  <div className="bg-[#333333]/20 p-4 rounded">
                    <h4 className="font-mono text-[#4a4e4d] text-sm uppercase mb-2">Length</h4>
                    <p className="text-[#f5f5f5]/70 text-sm">
                      Measure from the highest point of shoulder to the desired length.
                    </p>
                  </div>
                </div>
              </div>

              {/* Help Note */}
              <div className="border-t border-white/10 pt-6">
                <p className="text-[#f5f5f5]/60 text-sm text-center">
                  Still unsure about sizing? Contact our customer support for personalized assistance.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
