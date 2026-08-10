import React, { useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import EnvelopeModal from './components/EnvelopeModal';
import ConfessionCard from './components/ConfessionCard';

export default function App() {
  const [isLetterOpened, setIsLetterOpened] = useState(false);
  const [targetName, setTargetName] = useState('Ryan');

  return (
    <main className="min-h-screen w-full relative overflow-hidden flex flex-col justify-center items-center font-['Poppins']">
      {/* Background Animated Floating Hearts */}
      <FloatingHearts />

      {/* Main Content View Switcher */}
      {!isLetterOpened ? (
        <EnvelopeModal
          onOpen={() => setIsLetterOpened(true)}
          targetName={targetName}
          setTargetName={setTargetName}
        />
      ) : (
        <ConfessionCard targetName={targetName} />
      )}

      {/* Subtle Footer Branding */}
      <footer className="fixed bottom-3 left-0 right-0 z-10 text-center text-[11px] text-pink-400 font-medium pointer-events-none">
        Cupid Digital Web Confession • Created with ❤️ by Fatih
      </footer>
    </main>
  );
}
