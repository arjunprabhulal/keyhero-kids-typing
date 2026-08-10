import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LeaderboardEntry, TimerOption } from '../types';
import { AVATARS } from '../data/avatarsAndBadges';

interface LeaderboardProps {
  isOpen: boolean;
  onClose: () => void;
  entries: LeaderboardEntry[];
  currentTimer: TimerOption;
  themeCardBg?: string;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({
  isOpen,
  onClose,
  entries,
  currentTimer,
  themeCardBg = 'bg-slate-900 border-slate-800 text-slate-100',
}) => {
  const [selectedTimer, setSelectedTimer] = useState<TimerOption>(currentTimer);

  if (!isOpen) return null;

  // Filter and sort entries by highest WPM for selected timer option
  const filteredEntries = entries
    .filter((e) => e.timerSeconds === selectedTimer)
    .sort((a, b) => b.wpm - a.wpm || b.accuracy - a.accuracy);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className={`w-full max-w-2xl p-6 md:p-8 rounded-3xl border shadow-2xl ${themeCardBg} flex flex-col gap-6 max-h-[85vh] overflow-hidden relative`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🏆</span>
            <div>
              <h2 className="text-2xl font-black bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
                TypeFast Hall of Fame
              </h2>
              <p className="text-xs text-slate-400">Top kid typing speed records!</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-full hover:bg-white/10 text-lg cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Timer Filters */}
        <div className="flex items-center justify-center gap-2 bg-black/30 p-1.5 rounded-2xl border border-white/10">
          {[
            { seconds: 60 as TimerOption, label: '1 Min Challenge' },
            { seconds: 120 as TimerOption, label: '2 Mins Challenge' },
            { seconds: 180 as TimerOption, label: '3 Mins Challenge' },
            { seconds: 300 as TimerOption, label: '5 Mins Challenge' },
          ].map((t) => (
            <button
              key={t.seconds}
              onClick={() => setSelectedTimer(t.seconds)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer ${
                selectedTimer === t.seconds
                  ? 'bg-amber-400 text-slate-950 shadow-md font-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Leaderboard Table List */}
        <div className="overflow-y-auto pr-1 flex flex-col gap-2 max-h-[50vh] scrollbar-thin">
          {filteredEntries.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <span className="text-4xl block mb-2">🚀</span>
              <p className="font-semibold text-sm">No scores recorded for {selectedTimer / 60} min challenge yet!</p>
              <p className="text-xs opacity-75 mt-1">Be the very first TypeFast to set a record!</p>
            </div>
          ) : (
            filteredEntries.map((entry, idx) => {
              const avatar = AVATARS.find((a) => a.id === entry.avatarId) || AVATARS[0];
              const rank = idx + 1;

              let rankBadge = <span className="font-bold text-slate-400">#{rank}</span>;
              let rowBorder = 'border-white/5 bg-black/20';

              if (rank === 1) {
                rankBadge = <span className="text-2xl">🥇</span>;
                rowBorder = 'border-amber-400/50 bg-amber-400/10 shadow-md';
              } else if (rank === 2) {
                rankBadge = <span className="text-2xl">🥈</span>;
                rowBorder = 'border-slate-300/40 bg-slate-400/10';
              } else if (rank === 3) {
                rankBadge = <span className="text-2xl">🥉</span>;
                rowBorder = 'border-amber-700/40 bg-amber-800/10';
              }

              return (
                <div
                  key={entry.id || idx}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border ${rowBorder} transition-all ${
                    entry.isUser ? 'ring-2 ring-amber-400/60 font-bold' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 text-center font-mono">{rankBadge}</div>

                    <div
                      className={`w-10 h-10 rounded-2xl bg-gradient-to-r ${avatar.bgGradient} flex items-center justify-center text-xl shadow-sm border border-white/20`}
                    >
                      {avatar.emoji}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-100">{entry.playerName}</span>
                        {entry.isUser && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] uppercase">
                            YOU
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400">{entry.date}</div>
                    </div>
                  </div>

                  {/* WPM & Accuracy */}
                  <div className="text-right">
                    <div className="text-lg font-black font-mono text-amber-400">
                      {entry.wpm} <span className="text-xs font-normal text-slate-400">WPM</span>
                    </div>
                    <div className="text-xs font-mono text-emerald-400 font-semibold">{entry.accuracy}% Accuracy</div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </motion.div>
    </div>
  );
};
