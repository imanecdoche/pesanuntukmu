import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Volume2, VolumeX } from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import ActionButtons from './ActionButtons';

export default function ConfessionCard({ targetName }) {
  const [isMuted, setIsMuted] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const nameToUse = targetName.trim() || 'Ryan';

  const toggleSound = () => {
    sounds.muted = !isMuted;
    setIsMuted(!isMuted);
    if (!isMuted) {
      sounds.playPop();
    } else {
      sounds.playChime();
    }
  };

  const confessionSteps = [
    {
      title: `Hai ${nameToUse} 🥰`,
      text: "Hey, My heart has been whispering something to me, and I think it's finally time to tell you...... (>_<..)",
      emoji: "🥺"
    },
    {
      title: "Jujur Dari Hati...",
      text: "I just can't stop thinking about how amazing you are. You're honestly so attractive, but........ it's more than that.",
      emoji: "💖"
    },
    {
      title: "Pesan Khusus Fatih ❤️",
      text: `Fatih bikin website khusus ini cuma buat bilang ke ${nameToUse} kalau kamu itu sosok yang sangat spesial dan berharga banget!`,
      emoji: "💖"
    },
    {
      title: "Sensasi Berada di Dekatmu 🌸",
      text: `Setiap kali Fatih di dekat ${nameToUse}, rasanya tenang dan selalu berhasil bikin senyum-senyum sendiri tanpa alasan.`,
      emoji: "🥰"
    },
    {
      title: "Harapan Tulus Fatih 🕊️",
      text: `Fatih mau jadi orang yang selalu ada buat nemenin hari-hari kamu, nemenin baik waktu bahagia maupun waktu lagi capek.`,
      emoji: "🥺"
    },
    {
      title: "Sesuatu Yang Spesial 💝",
      text: `Kehadiran ${nameToUse} itu bener-bener berharga banget buat Fatih, dan Fatih serius pengen jalanin hari-hari ke depan sama kamu.`,
      emoji: "💘"
    }
  ];

  useEffect(() => {
    // Auto advance through initial steps for a storytelling feel
    const timer = setTimeout(() => {
      if (activeStep < confessionSteps.length - 1) {
        setActiveStep((prev) => prev + 1);
        sounds.playChime();
      }
    }, 4500);

    return () => clearTimeout(timer);
  }, [activeStep, confessionSteps.length]);

  return (
    <div className="relative z-10 flex items-center justify-center p-4 min-h-screen">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="card-container"
      >
        {/* Sound Toggle Button */}
        <button
          onClick={toggleSound}
          className="absolute top-4 right-4 p-2 rounded-full bg-pink-50 hover:bg-pink-100 text-[#E63556] transition-colors cursor-pointer"
          title={isMuted ? "Nyalakan Efek Suara" : "Matikan Efek Suara"}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-pulse" />}
        </button>

        {/* Animated Heart Icon Header */}
        <div className="relative my-2 mt-4">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#E63556]/20 to-[#D90429]/10 flex items-center justify-center border border-[#E63556]/30 shadow-inner"
          >
            <span className="text-4xl select-none">
              {confessionSteps[activeStep].emoji}
            </span>
          </motion.div>
        </div>

        {/* Dynamic Confession Story Card */}
        <div className="w-full min-h-[140px] my-3 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="text-left bg-pink-50/60 p-4 rounded-2xl border border-pink-100/80 shadow-xs"
            >
              <h3 className="text-sm font-bold text-[#D90429] mb-1">
                {confessionSteps[activeStep].title}
              </h3>
              <p className="text-sm text-[#2B2B2B] leading-relaxed font-normal italic">
                "{confessionSteps[activeStep].text}"
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Step Indicator Dots */}
        <div className="flex gap-1.5 mb-5">
          {confessionSteps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveStep(idx);
                sounds.playPop();
              }}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                activeStep === idx ? 'w-6 bg-[#D90429]' : 'w-2 bg-pink-200 hover:bg-pink-300'
              }`}
            />
          ))}
        </div>

        {/* Question Prompt */}
        <div className="w-full pt-2 mb-4 border-t border-pink-100">
          <p className="text-base font-bold text-[#D90429] mb-1">
            {nameToUse}, mau gak jadi pacar Fatih? 🥺❤️
          </p>
          <p className="text-xs text-gray-500">
            Jawab jujur dari hati kamu yaa...
          </p>
        </div>

        {/* Interactive Action Buttons */}
        <ActionButtons targetName={nameToUse} />
      </motion.div>
    </div>
  );
}
