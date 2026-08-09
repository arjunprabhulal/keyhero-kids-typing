import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TimerOption } from '../types';

interface WpmGaugeProps {
  wpm: number;
  accuracy: number;
  streak: number;
  maxStreak: number;
  timeRemaining: number;
  durationSeconds: TimerOption;
  isTimedMode: boolean;
  themeCardBg?: string;
  isArtistic?: boolean;
}

export const WpmGauge: React.FC<WpmGaugeProps> = ({
  wpm,
  accuracy,
  streak,
  maxStreak,
  timeRemaining,
  durationSeconds,
  isTimedMode,
  themeCardBg = 'bg-slate-900/90 border-slate-800',
  isArtistic = false,
}) => {
  // Determine Speed Tier Animal Mascot
  let tierIcon = '🐢';
  let tierLabel = 'Typing Turtle';
  let tierColor = isArtistic ? 'text-[#FF6B35]' : 'text-emerald-400';

  if (wpm >= 60) {
    tierIcon = '🛸';
    tierLabel = 'Warp Speed UFO!';
    tierColor = isArtistic ? 'text-[#FF6B35]' : 'text-cyan-400';
  } else if (wpm >= 40) {
    tierIcon = '🚀';
    tierLabel = 'Rocket Speeder';
    tierColor = isArtistic ? 'text-[#FF6B35]' : 'text-purple-400';
  } else if (wpm >= 25) {
    tierIcon = '🐆';
    tierLabel = 'Cheetah Dash';
    tierColor = isArtistic ? 'text-[#FF6B35]' : 'text-amber-400';
  } else if (wpm >= 15) {
    tierIcon = '🐰';
    tierLabel = 'Speedy Bunny';
    tierColor = isArtistic ? 'text-[#FF6B35]' : 'text-pink-400';
  }

  // Format time remaining
  const mins = Math.floor(timeRemaining / 60);
  const secs = timeRemaining % 60;
  const timeFormatted = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  const isTimeCritical = timeRemaining <= 10 && timeRemaining > 0;

  return (
    <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-[32px] border ${
      isArtistic
        ? 'bg-white border-[3px] border-[#2D2926] shadow-[8px_8px_0px_0px_#2D2926]'
        : `${themeCardBg} shadow-lg`
    }`}>
      {/* 1. Speed WPM Card */}
      <div className={`flex flex-col items-center justify-center p-3 rounded-2xl text-center relative overflow-hidden ${
        isArtistic ? 'bg-[#F7F2EE] border-2 border-[#2D2926]' : 'bg-black/20 border border-white/5'
      }`}>
        <div className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-1 ${
          isArtistic ? 'text-[#2D2926]/70' : 'text-slate-400'
        }`}>
          <span>{tierIcon}</span> WPM Speed
        </div>
        <div className="flex items-baseline gap-1">
          <span className={`text-3xl md:text-4xl font-extrabold font-mono ${
            isArtistic ? 'text-[#FF6B35]' : 'text-amber-400'
          }`}>{wpm}</span>
          <span className={`text-xs ${isArtistic ? 'text-[#2D2926]/70' : 'text-slate-400'}`}>wpm</span>
        </div>
        <span className={`text-[11px] font-bold mt-1 ${tierColor}`}>{tierLabel}</span>
      </div>

      {/* 2. Accuracy Card */}
      <div className={`flex flex-col items-center justify-center p-3 rounded-2xl text-center ${
        isArtistic ? 'bg-[#F7F2EE] border-2 border-[#2D2926]' : 'bg-black/20 border border-white/5'
      }`}>
        <div className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-1 ${
          isArtistic ? 'text-[#2D2926]/70' : 'text-slate-400'
        }`}>
          <span>🎯</span> Accuracy
        </div>
        <div className="flex items-baseline gap-1">
          <span className={`text-3xl md:text-4xl font-extrabold font-mono ${
            isArtistic
              ? accuracy >= 95 ? 'text-[#FF6B35]' : accuracy >= 85 ? 'text-[#2D2926]' : 'text-rose-600'
              : accuracy >= 95 ? 'text-emerald-400' : accuracy >= 85 ? 'text-blue-400' : 'text-rose-400'
          }`}>
            {accuracy}%
          </span>
        </div>
        {/* Progress Bar */}
        <div className={`w-full rounded-full h-2 mt-2 overflow-hidden ${isArtistic ? 'bg-[#E8E1DA] border border-[#2D2926]' : 'bg-slate-800'}`}>
          <div
            className={`h-full transition-all duration-300 ${
              isArtistic
                ? accuracy >= 95 ? 'bg-[#FF6B35]' : accuracy >= 85 ? 'bg-[#2D2926]' : 'bg-rose-500'
                : accuracy >= 95 ? 'bg-emerald-400' : accuracy >= 85 ? 'bg-blue-400' : 'bg-rose-500'
            }`}
            style={{ width: `${Math.min(100, Math.max(0, accuracy))}%` }}
          />
        </div>
      </div>

      {/* 3. Streak Combo Card */}
      <div className={`flex flex-col items-center justify-center p-3 rounded-2xl text-center relative ${
        isArtistic ? 'bg-[#F7F2EE] border-2 border-[#2D2926]' : 'bg-black/20 border border-white/5'
      }`}>
        <div className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-1 ${
          isArtistic ? 'text-[#2D2926]/70' : 'text-slate-400'
        }`}>
          <span>🔥</span> Streak
        </div>
        <div className="flex items-center gap-2">
          <AnimatePresence mode="wait">
            <motion.span
              key={streak}
              initial={{ scale: 1.4, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={`text-3xl md:text-4xl font-extrabold font-mono ${
                isArtistic
                  ? streak >= 10 ? 'text-[#FF6B35]' : 'text-[#2D2926]'
                  : streak >= 25 ? 'text-orange-500' : streak >= 10 ? 'text-amber-400' : 'text-slate-200'
              }`}
            >
              {streak}
            </motion.span>
          </AnimatePresence>
          {streak >= 10 && (
            <motion.span
              animate={{ scale: [1, 1.25, 1], rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="text-xl"
            >
              🔥
            </motion.span>
          )}
        </div>
        <span className={`text-[11px] mt-0.5 ${isArtistic ? 'text-[#2D2926]/70 font-medium' : 'text-slate-400'}`}>
          Best Streak: {maxStreak}
        </span>
      </div>

      {/* 4. Timer / Mode Card */}
      <div className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-colors ${
        isTimeCritical
          ? isArtistic ? 'bg-rose-100 border-2 border-rose-600 animate-pulse' : 'bg-rose-950/40 border-rose-500/50 animate-pulse'
          : isArtistic ? 'bg-[#F7F2EE] border-2 border-[#2D2926]' : 'bg-black/20 border-white/5'
      }`}>
        <div className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-1 ${
          isArtistic ? 'text-[#2D2926]/70' : 'text-slate-400'
        }`}>
          <span>⏱️</span> {isTimedMode ? 'Time Left' : 'Practice Mode'}
        </div>
        {isTimedMode ? (
          <span className={`text-3xl md:text-4xl font-extrabold font-mono ${
            isTimeCritical
              ? 'text-rose-600 font-black'
              : isArtistic ? 'text-[#FF6B35]' : 'text-indigo-400'
          }`}>
            {timeFormatted}
          </span>
        ) : (
          <span className={`text-xl font-bold py-1 ${isArtistic ? 'text-[#FF6B35]' : 'text-emerald-400'}`}>
            ∞ Untimed
          </span>
        )}
        <span className={`text-[11px] mt-0.5 ${isArtistic ? 'text-[#2D2926]/70 font-medium' : 'text-slate-400'}`}>
          {isTimedMode ? `${durationSeconds / 60} Min Challenge` : 'Free Practice'}
        </span>
      </div>
    </div>
  );
};
