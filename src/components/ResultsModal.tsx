import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { TimerOption, Avatar } from '../types';

interface ResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRetry: () => void;
  onNextLesson?: () => void;
  onOpenCertificate: () => void;
  stats: {
    wpm: number;
    rawWpm: number;
    accuracy: number;
    correctChars: number;
    incorrectChars: number;
    totalCharsTyped: number;
    maxStreak: number;
    timeRemaining: number;
    durationSeconds: TimerOption;
  };
  userName: string;
  userAvatar: Avatar;
  newBadgesUnlocked: string[];
  themeCardBg?: string;
  isArtistic?: boolean;
}

export const ResultsModal: React.FC<ResultsModalProps> = ({
  isOpen,
  onClose,
  onRetry,
  onNextLesson,
  onOpenCertificate,
  stats,
  userName,
  userAvatar,
  newBadgesUnlocked,
  themeCardBg,
  isArtistic = true,
}) => {
  useEffect(() => {
    if (isOpen) {
      // Trigger festive confetti explosion!
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.55 },
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Calculate Star Rating (1 - 5 stars)
  let stars = 1;
  if (stats.wpm >= 45 && stats.accuracy >= 95) stars = 5;
  else if (stats.wpm >= 30 && stats.accuracy >= 90) stars = 4;
  else if (stats.wpm >= 20 && stats.accuracy >= 85) stars = 3;
  else if (stats.wpm >= 10 && stats.accuracy >= 75) stars = 2;

  // Praise Message
  let praise = 'Great Effort! Keep Practicing!';
  if (stars === 5) praise = '🌟 Unbelievable! Typing Superstar! 🌟';
  else if (stars === 4) praise = '🚀 Lightning Fast! Excellent Job! 🚀';
  else if (stars === 3) praise = '🎉 Awesome Progress! High Five! 🎉';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 20 }}
        className={`w-full max-w-lg p-6 md:p-8 rounded-3xl flex flex-col gap-6 relative overflow-hidden ${
          isArtistic
            ? 'bg-[#FFFDFB] text-[#2D2926] border-[3px] border-[#2D2926] shadow-[12px_12px_0px_0px_#2D2926]'
            : themeCardBg || 'bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950 border-2 border-indigo-500/40 text-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.8)]'
        }`}
      >
        {/* Glow Accent */}
        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-amber-400/20 blur-3xl pointer-events-none" />

        {/* Header Title */}
        <div className="text-center flex flex-col items-center gap-2">
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${userAvatar.bgGradient} flex items-center justify-center text-4xl shadow-md border-2 ${isArtistic ? 'border-[#2D2926]' : 'border-white/30'}`}>
            {userAvatar.emoji}
          </div>

          <h2 className={`text-2xl md:text-3xl font-black ${
            isArtistic
              ? 'text-[#FF6B35]'
              : 'bg-gradient-to-r from-amber-300 via-orange-300 to-pink-400 bg-clip-text text-transparent'
          }`}>
            {praise}
          </h2>

          <p className={`text-sm font-bold ${isArtistic ? 'text-[#2D2926]/80' : 'text-slate-200'}`}>
            Way to go, <span className={isArtistic ? 'text-[#FF6B35] font-black' : 'text-amber-300 font-extrabold'}>{userName}</span>!
          </p>

          {/* Star Rating Display */}
          <div className="flex items-center justify-center gap-2 my-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <motion.span
                key={s}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: s * 0.08 }}
                className={`text-3xl md:text-4xl ${
                  s <= stars
                    ? 'text-amber-400 drop-shadow-[0_4px_12px_rgba(245,158,11,0.6)]'
                    : isArtistic ? 'text-[#2D2926]/15' : 'text-slate-800'
                }`}
              >
                ★
              </motion.span>
            ))}
          </div>
        </div>

        {/* Unlocked New Badges Notice */}
        {newBadgesUnlocked.length > 0 && (
          <div className={`p-3.5 rounded-2xl flex items-center gap-3 ${
            isArtistic
              ? 'bg-[#FF6B35]/15 border-2 border-[#2D2926] shadow-[3px_3px_0px_0px_#2D2926]'
              : 'bg-purple-900/40 border border-purple-400/50 text-white shadow-lg'
          }`}>
            <span className="text-3xl animate-bounce">🎖️</span>
            <div>
              <div className={`font-black text-xs uppercase tracking-wider ${isArtistic ? 'text-[#2D2926]' : 'text-purple-300'}`}>New Badge Unlocked!</div>
              <div className={`text-sm font-extrabold ${isArtistic ? 'text-[#FF6B35]' : 'text-amber-300'}`}>{newBadgesUnlocked.join(', ')}</div>
            </div>
          </div>
        )}

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* WPM Card */}
          <div className={`p-4 rounded-2xl text-center transition-all ${
            isArtistic
              ? 'bg-[#F7F2EE] border-2 border-[#2D2926] shadow-[3px_3px_0px_0px_#2D2926]'
              : 'bg-slate-800/80 border border-indigo-400/20 shadow-md'
          }`}>
            <div className={`text-xs font-black uppercase tracking-wider ${isArtistic ? 'text-[#2D2926]/70' : 'text-indigo-200'}`}>Typing Speed</div>
            <div className={`text-3xl font-black font-mono my-0.5 ${isArtistic ? 'text-[#FF6B35]' : 'text-amber-300'}`}>
              {stats.wpm} <span className="text-xs font-bold opacity-80">WPM</span>
            </div>
            <div className={`text-[11px] font-medium ${isArtistic ? 'text-[#2D2926]/60' : 'text-slate-400'}`}>Raw: {stats.rawWpm} WPM</div>
          </div>

          {/* Accuracy Card */}
          <div className={`p-4 rounded-2xl text-center transition-all ${
            isArtistic
              ? 'bg-[#F7F2EE] border-2 border-[#2D2926] shadow-[3px_3px_0px_0px_#2D2926]'
              : 'bg-slate-800/80 border border-indigo-400/20 shadow-md'
          }`}>
            <div className={`text-xs font-black uppercase tracking-wider ${isArtistic ? 'text-[#2D2926]/70' : 'text-indigo-200'}`}>Accuracy</div>
            <div className={`text-3xl font-black font-mono my-0.5 ${isArtistic ? 'text-emerald-600' : 'text-emerald-400'}`}>
              {stats.accuracy}%
            </div>
            <div className={`text-[11px] font-medium ${isArtistic ? 'text-[#2D2926]/60' : 'text-slate-400'}`}>{stats.correctChars} Correct / {stats.incorrectChars} Errors</div>
          </div>

          {/* Streak Card */}
          <div className={`p-4 rounded-2xl text-center transition-all ${
            isArtistic
              ? 'bg-[#F7F2EE] border-2 border-[#2D2926] shadow-[3px_3px_0px_0px_#2D2926]'
              : 'bg-slate-800/80 border border-indigo-400/20 shadow-md'
          }`}>
            <div className={`text-xs font-black uppercase tracking-wider ${isArtistic ? 'text-[#2D2926]/70' : 'text-indigo-200'}`}>Max Streak</div>
            <div className={`text-2xl font-black font-mono my-0.5 ${isArtistic ? 'text-amber-600' : 'text-orange-400'}`}>
              {stats.maxStreak} <span className="text-base">🔥</span>
            </div>
          </div>

          {/* Timer Card */}
          <div className={`p-4 rounded-2xl text-center transition-all ${
            isArtistic
              ? 'bg-[#F7F2EE] border-2 border-[#2D2926] shadow-[3px_3px_0px_0px_#2D2926]'
              : 'bg-slate-800/80 border border-indigo-400/20 shadow-md'
          }`}>
            <div className={`text-xs font-black uppercase tracking-wider ${isArtistic ? 'text-[#2D2926]/70' : 'text-indigo-200'}`}>Challenge Timer</div>
            <div className={`text-2xl font-black font-mono my-0.5 ${isArtistic ? 'text-indigo-600' : 'text-cyan-300'}`}>
              {stats.durationSeconds / 60} Min
            </div>
          </div>
        </div>

        {/* Modal Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-2">
          {onNextLesson && (
            <button
              onClick={() => {
                onNextLesson();
                onClose();
              }}
              className={`w-full ${onNextLesson ? 'sm:w-1/3' : 'sm:w-1/2'} py-3.5 rounded-2xl text-sm font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 ${
                isArtistic
                  ? 'bg-[#10B981] hover:bg-[#059669] text-white border-2 border-[#2D2926] shadow-[3px_3px_0px_0px_#2D2926]'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
              }`}
            >
              <span>➡️</span> Next
            </button>
          )}

          <button
            onClick={onRetry}
            className={`w-full ${onNextLesson ? 'sm:w-1/3' : 'sm:w-1/2'} py-3.5 rounded-2xl text-sm font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 ${
              isArtistic
                ? 'bg-[#FF6B35] hover:bg-[#E85520] text-white border-2 border-[#2D2926] shadow-[3px_3px_0px_0px_#2D2926]'
                : 'bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.3)]'
            }`}
          >
            <span>🔄</span> Try Again
          </button>

          <button
            onClick={onOpenCertificate}
            className={`w-full ${onNextLesson ? 'sm:w-1/3' : 'sm:w-1/2'} py-3.5 rounded-2xl text-sm font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 ${
              isArtistic
                ? 'bg-[#8B5CF6] hover:bg-[#7C3AED] text-white border-2 border-[#2D2926] shadow-[3px_3px_0px_0px_#2D2926]'
                : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-[0_0_20px_rgba(147,51,234,0.3)] border border-purple-400/30'
            }`}
          >
            <span>📜</span> Certificate
          </button>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-xl text-lg font-bold cursor-pointer transition-all ${
            isArtistic
              ? 'text-[#2D2926] hover:bg-[#2D2926]/10'
              : 'text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          ✕
        </button>
      </motion.div>
    </div>
  );
};
