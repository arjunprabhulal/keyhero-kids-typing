import React from 'react';
import { motion } from 'motion/react';
import { Badge } from '../types';

interface BadgesModalProps {
  isOpen: boolean;
  onClose: () => void;
  badges: Badge[];
  themeCardBg?: string;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({
  isOpen,
  onClose,
  badges,
  themeCardBg = 'bg-slate-900 border-slate-800 text-slate-100',
}) => {
  if (!isOpen) return null;

  const unlockedCount = badges.filter((b) => b.unlocked).length;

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
            <span className="text-3xl">🎖️</span>
            <div>
              <h2 className="text-2xl font-black bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text text-transparent">
                TypeFast Badges & Trophies
              </h2>
              <p className="text-xs text-slate-400">
                Unlocked <span className="text-amber-400 font-bold">{unlockedCount}</span> of {badges.length} achievements
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-full hover:bg-white/10 text-lg cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto pr-1 max-h-[55vh] scrollbar-thin">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-3.5 rounded-2xl border flex items-center gap-3.5 transition-all ${
                badge.unlocked
                  ? 'bg-purple-950/30 border-purple-500/50 shadow-md ring-1 ring-purple-500/30'
                  : 'bg-black/30 border-white/5 opacity-50 grayscale'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl shrink-0 shadow-inner">
                {badge.icon}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="font-bold text-sm text-slate-100 truncate">{badge.title}</h4>
                  {badge.unlocked ? (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-black text-[9px] uppercase">
                      Unlocked
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-semibold text-[9px]">
                      Locked
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{badge.description}</p>
                <p className="text-[10px] text-amber-400/80 font-mono mt-1">Goal: {badge.requirement}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
