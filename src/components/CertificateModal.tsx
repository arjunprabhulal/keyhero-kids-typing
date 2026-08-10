import React from 'react';
import { motion } from 'motion/react';
import { Avatar, TimerOption } from '../types';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  userAvatar: Avatar;
  stats: {
    wpm: number;
    accuracy: number;
    durationSeconds: TimerOption;
  };
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  userName,
  userAvatar,
  stats,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const todayStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-3xl bg-slate-900 border-2 border-amber-400 rounded-3xl p-6 md:p-10 shadow-2xl relative text-slate-100 flex flex-col items-center text-center gap-6"
      >
        {/* Print Styles Override */}
        <style>{`
          @media print {
            body * { visibility: hidden; }
            #printable-certificate, #printable-certificate * { visibility: visible; }
            #printable-certificate { position: absolute; left: 0; top: 0; width: 100%; }
          }
        `}</style>

        {/* Certificate Printable Area */}
        <div
          id="printable-certificate"
          className="w-full bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 border-8 border-amber-400/80 rounded-2xl p-6 md:p-10 relative flex flex-col items-center shadow-inner"
        >
          {/* Certificate Gold Ribbon Top */}
          <div className="w-20 h-20 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-4xl shadow-xl font-black mb-3 border-4 border-amber-300">
            🥇
          </div>

          <span className="uppercase tracking-widest text-xs font-bold text-amber-400">
            Official TypeFast Award
          </span>

          <h1 className="text-3xl md:text-5xl font-black font-serif bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-300 bg-clip-text text-transparent my-2">
            Certificate of Typing Achievement
          </h1>

          <p className="text-sm md:text-base text-slate-300">This certifies that</p>

          <div className="flex items-center gap-2 my-3 px-6 py-2 rounded-2xl bg-white/5 border border-amber-400/30">
            <span className="text-3xl">{userAvatar.emoji}</span>
            <span className="text-2xl md:text-4xl font-extrabold text-amber-300 font-sans">{userName}</span>
          </div>

          <p className="text-sm md:text-base text-slate-300 max-w-lg leading-relaxed">
            has successfully mastered the keyboard and achieved extraordinary typing speed and accuracy in the TypeFast Challenge!
          </p>

          {/* Certificate Stats Bar */}
          <div className="grid grid-cols-3 gap-4 my-6 w-full max-w-md bg-black/40 p-4 rounded-2xl border border-white/10">
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-bold">Speed Record</div>
              <div className="text-2xl font-black text-amber-400 font-mono">{stats.wpm} WPM</div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-bold">Accuracy</div>
              <div className="text-2xl font-black text-emerald-400 font-mono">{stats.accuracy}%</div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-bold">Challenge</div>
              <div className="text-2xl font-black text-indigo-400 font-mono">{stats.durationSeconds / 60} Min</div>
            </div>
          </div>

          {/* Date & Signature Row */}
          <div className="flex items-center justify-between w-full max-w-lg pt-4 border-t border-white/20 text-xs text-slate-400">
            <div>
              <div className="font-bold text-white">{todayStr}</div>
              <div>Date Awarded</div>
            </div>
            <div className="text-right">
              <div className="font-serif italic font-bold text-amber-300 text-sm">TypeFast Typing Master ⌨️</div>
              <div>Authorized Badge</div>
            </div>
          </div>
        </div>

        {/* Modal Buttons */}
        <div className="flex items-center gap-3 w-full justify-end">
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-md transition-all cursor-pointer flex items-center gap-1.5"
          >
            <span>🖨️</span> Print / Save Certificate
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 cursor-pointer"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};
