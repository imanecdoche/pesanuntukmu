import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Lock, ArrowRight } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export default function EnvelopeModal({ onOpen, targetName, setTargetName }) {
  const [isOpen, setIsOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleOpenClick = () => {
    sounds.playChime();
    setIsOpen(true);
    setTimeout(() => {
      onOpen();
    }, 900);
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (!targetName.trim()) {
      setErrorMsg('Tulis nama kamu dulu yaa~ 🥺');
      return;
    }
    handleOpenClick();
  };

  return (
    <div className="relative z-10 flex items-center justify-center p-4 min-h-screen">
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        className="card-container"
      >

        {/* Envelope Icon Container */}
        <div className="relative mb-4 cursor-pointer group" onClick={handleOpenClick}>
          <motion.div
            animate={isOpen ? { scale: 1.15, rotate: 10 } : { y: [0, -6, 0] }}
            transition={isOpen ? { duration: 0.4 } : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-24 h-24 rounded-full bg-pink-100 flex items-center justify-center border-2 border-[#E63556]/30 shadow-md group-hover:scale-105 transition-transform"
          >
            <span className="text-5xl select-none">
              {isOpen ? '💌' : '✉️'}
            </span>
          </motion.div>
          {!isOpen && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 bg-[#D90429] text-white p-1.5 rounded-full shadow-lg"
            >
              <Heart className="w-4 h-4 fill-white animate-heartbeat" />
            </motion.div>
          )}
        </div>

        {/* Title as in design.md */}
        <h2 className="text-[#D90429] text-2xl font-bold mb-1 tracking-tight">
          Please Enter Your Name
        </h2>
        <p className="text-xs text-gray-500 mb-6">
          Ada pesan rahasia manis yang menunggumu ✨
        </p>

        {/* Form Input Section */}
        <form onSubmit={handleNameSubmit} className="w-full flex flex-col items-center">
          <div className="w-full relative mb-3">
            <input
              type="text"
              value={targetName}
              onChange={(e) => {
                setTargetName(e.target.value);
                setErrorMsg('');
              }}
              placeholder="Ryan"
              className="w-full py-2.5 px-5 rounded-full border-[1.5px] border-[#C8B6B6] text-center text-base focus:outline-none focus:border-[#E63556] focus:ring-2 focus:ring-[#E63556]/20 transition-all font-medium placeholder-gray-400"
            />
          </div>

          {errorMsg && (
            <p className="text-xs text-red-500 mb-3 font-medium">
              {errorMsg}
            </p>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#D90429] hover:bg-[#C92242] text-white font-semibold text-base shadow-lg shadow-[#D90429]/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>Buka Pesan Cinta 💌</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </form>

        {/* Sender Info Footer */}
        <div className="mt-6 pt-4 border-t border-gray-100 w-full flex justify-between items-center text-xs text-gray-400">
          <span>Dari: <strong className="text-[#D90429] font-semibold">Fatih</strong></span>
          <span>Untuk: <strong className="text-[#D90429] font-semibold">{targetName || 'Ryan'}</strong></span>
        </div>
      </motion.div>
    </div>
  );
}
