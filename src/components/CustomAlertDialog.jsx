import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export default function CustomAlertDialog({ isOpen, message, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs select-none">
        <motion.div
          initial={{ scale: 0.7, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border-2 border-pink-200 text-center relative overflow-hidden"
        >
          {/* Top Heart Icon */}
          <div className="mx-auto w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mb-4 border border-pink-200">
            <Heart className="w-8 h-8 text-[#D90429] fill-[#D90429] animate-pulse" />
          </div>

          {/* Close Button */}
          <button
            onClick={() => {
              sounds.playPop();
              onClose();
            }}
            className="absolute top-3.5 right-3.5 p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Dialog Message */}
          <h3 className="text-base font-bold text-[#2B2B2B] mb-5 leading-snug px-2">
            {message}
          </h3>

          {/* Action Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              sounds.playPop();
              onClose();
            }}
            className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-[#D90429] to-[#E63556] hover:from-[#C92242] hover:to-[#D90429] text-white font-bold text-sm shadow-md shadow-[#D90429]/20 transition-all cursor-pointer"
          >
            Oke Deh ❤️
          </motion.button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
