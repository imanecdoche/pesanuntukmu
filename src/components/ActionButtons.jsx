import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Send, CheckCircle2 } from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import CustomAlertDialog from './CustomAlertDialog';

export default function ActionButtons({ targetName }) {
  const [rejectCount, setRejectCount] = useState(0);
  const [btnPosition, setBtnPosition] = useState({ x: 0, y: 0 });
  const [isAccepted, setIsAccepted] = useState(false);
  const [activeAlert, setActiveAlert] = useState({ isOpen: false, message: '' });

  const nameToUse = targetName || 'Ryan';

  // 5 Pesan Alert Acak sesuai spesifikasi prompt
  const alertMessages = [
    `Eits ${nameToUse}, gaboleh nolak dong! 😜`,
    `Yakin nih ${nameToUse} mau nolak Fatih? Pikir-pikir lagi deh~ 🥺`,
    `Tombol nolak-nya rusak khusus buat ${nameToUse} nih 😛`,
    `Dibilang gaboleh nolak tetep dipencet juga! 😆`,
    `Pokoknya ${nameToUse} tetep gaboleh nolak! Mending pencet tombol IYA aja ❤️`
  ];

  const handleRejectClick = () => {
    sounds.playRejectBoing();
    setRejectCount((prev) => prev + 1);

    // Pick random message
    const randomMsg = alertMessages[Math.floor(Math.random() * alertMessages.length)];
    
    // Tampilkan Custom Interactive UI Dialog
    setActiveAlert({ isOpen: true, message: randomMsg });

    // Pindahkan tombol secara acak untuk efek gemas
    const randomX = Math.floor(Math.random() * 160) - 80;
    const randomY = Math.floor(Math.random() * 80) - 40;
    setBtnPosition({ x: randomX, y: randomY });
  };

  const handleRejectHover = () => {
    // Efek dodge saat hover kalau sudah sering ditekan
    if (rejectCount >= 2) {
      const randomX = Math.floor(Math.random() * 180) - 90;
      const randomY = Math.floor(Math.random() * 100) - 50;
      setBtnPosition({ x: randomX, y: randomY });
    }
  };

  const handleAccept = () => {
    sounds.playCelebration();
    setIsAccepted(true);

    // Confetti explosion
    try {
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#D90429', '#E63556', '#FFB703', '#FFFFFF', '#FF4D6D']
      });
    } catch (e) {
      // fallback if confetti script context error
    }

    // Format WhatsApp URL persis seperti spesifikasi
    const waUrl = "https://wa.me/6282111500190?text=Iyauu%20Fatih%2C%20aku%20mau%20jadi%20pacar%20kamu!%20%E2%9D%A4%EF%B8%8F%E2%9C%A8%20Makasih%20ya%20udah%20bikin%20website%20sesweet%20ini%20buat%20Ryan%20%F0%9F%98%8D";

    // Redirect setelah selebrasi singkat
    setTimeout(() => {
      window.location.href = waUrl;
    }, 1800);
  };

  return (
    <div className="w-full flex flex-col items-center">
      <AnimatePresence>
        {isAccepted ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full bg-pink-100/90 border border-[#E63556]/40 p-4 rounded-2xl text-center shadow-lg"
          >
            <CheckCircle2 className="w-10 h-10 text-[#D90429] mx-auto mb-2 animate-bounce" />
            <h4 className="text-base font-bold text-[#D90429] mb-1">
              Yayy! Makasih yaa {nameToUse}! ❤️✨
            </h4>
            <p className="text-xs text-gray-600 mb-3">
              Mengarahkan langsung ke WhatsApp Fatih...
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D90429] bg-white px-3 py-1.5 rounded-full shadow-xs">
              <Send className="w-3.5 h-3.5 animate-pulse" />
              <span>Membuka WhatsApp Fatih (6282111500190)</span>
            </div>
          </motion.div>
        ) : (
          <div className="w-full flex flex-col gap-3">
            {/* Tombol IYA AKU MAU ❤️ */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleAccept}
              style={{
                // Skala tombol IYA membesar seiring penolakan
                transform: `scale(${1 + Math.min(rejectCount * 0.08, 0.4)})`
              }}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#D90429] to-[#E63556] hover:from-[#C92242] hover:to-[#D90429] text-white font-bold text-base shadow-lg shadow-[#D90429]/30 flex items-center justify-center gap-2 transition-all cursor-pointer border border-pink-300/30"
            >
              <Heart className="w-5 h-5 fill-white animate-heartbeat" />
              <span>IYA AKU MAU ❤️</span>
            </motion.button>

            {/* Tombol ENGGA 😜 */}
            <motion.button
              animate={{ x: btnPosition.x, y: btnPosition.y }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              onClick={handleRejectClick}
              onMouseEnter={handleRejectHover}
              className="w-full py-2.5 px-4 rounded-xl bg-gray-100 hover:bg-pink-50 text-gray-600 hover:text-[#D90429] font-semibold text-sm border border-gray-200 transition-colors cursor-pointer select-none"
            >
              ENGGA 😜
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* Sub-text footer hint */}
      {rejectCount > 0 && !isAccepted && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[11px] text-[#D90429] font-medium mt-3 text-center"
        >
          {rejectCount >= 3 ? "Tuh kan, tombol penolakan-nya udah mogok! 😋" : "Tekan tombol IYA aja deh biar Fatih seneng! ❤️"}
        </motion.p>
      )}

      {/* Custom Interactive Dialog UI */}
      <CustomAlertDialog
        isOpen={activeAlert.isOpen}
        message={activeAlert.message}
        onClose={() => setActiveAlert({ isOpen: false, message: '' })}
      />
    </div>
  );
}
