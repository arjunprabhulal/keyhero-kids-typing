import React from 'react';
import { motion } from 'motion/react';

interface VisualKeyboardProps {
  activeKey: string; // The target character that should be typed next
  lastPressedKey: string | null;
  isError: boolean;
  themeCardBg?: string;
  isArtistic?: boolean;
}

// Finger mapping for standard touch typing
export interface KeyFingerInfo {
  finger: string;
  hand: 'left' | 'right';
  color: string;
  bgLight: string;
  borderLight: string;
}

const FINGER_MAP: Record<string, KeyFingerInfo> = {
  // Left Pinky
  '`': { finger: 'Left Pinky', hand: 'left', color: 'bg-rose-500', bgLight: 'bg-rose-500/20', borderLight: 'border-rose-400' },
  '1': { finger: 'Left Pinky', hand: 'left', color: 'bg-rose-500', bgLight: 'bg-rose-500/20', borderLight: 'border-rose-400' },
  'q': { finger: 'Left Pinky', hand: 'left', color: 'bg-rose-500', bgLight: 'bg-rose-500/20', borderLight: 'border-rose-400' },
  'a': { finger: 'Left Pinky', hand: 'left', color: 'bg-rose-500', bgLight: 'bg-rose-500/20', borderLight: 'border-rose-400' },
  'z': { finger: 'Left Pinky', hand: 'left', color: 'bg-rose-500', bgLight: 'bg-rose-500/20', borderLight: 'border-rose-400' },

  // Left Ring
  '2': { finger: 'Left Ring', hand: 'left', color: 'bg-pink-500', bgLight: 'bg-pink-500/20', borderLight: 'border-pink-400' },
  'w': { finger: 'Left Ring', hand: 'left', color: 'bg-pink-500', bgLight: 'bg-pink-500/20', borderLight: 'border-pink-400' },
  's': { finger: 'Left Ring', hand: 'left', color: 'bg-pink-500', bgLight: 'bg-pink-500/20', borderLight: 'border-pink-400' },
  'x': { finger: 'Left Ring', hand: 'left', color: 'bg-pink-500', bgLight: 'bg-pink-500/20', borderLight: 'border-pink-400' },

  // Left Middle
  '3': { finger: 'Left Middle', hand: 'left', color: 'bg-purple-500', bgLight: 'bg-purple-500/20', borderLight: 'border-purple-400' },
  'e': { finger: 'Left Middle', hand: 'left', color: 'bg-purple-500', bgLight: 'bg-purple-500/20', borderLight: 'border-purple-400' },
  'd': { finger: 'Left Middle', hand: 'left', color: 'bg-purple-500', bgLight: 'bg-purple-500/20', borderLight: 'border-purple-400' },
  'c': { finger: 'Left Middle', hand: 'left', color: 'bg-purple-500', bgLight: 'bg-purple-500/20', borderLight: 'border-purple-400' },

  // Left Index
  '4': { finger: 'Left Index', hand: 'left', color: 'bg-indigo-500', bgLight: 'bg-indigo-500/20', borderLight: 'border-indigo-400' },
  '5': { finger: 'Left Index', hand: 'left', color: 'bg-indigo-500', bgLight: 'bg-indigo-500/20', borderLight: 'border-indigo-400' },
  'r': { finger: 'Left Index', hand: 'left', color: 'bg-indigo-500', bgLight: 'bg-indigo-500/20', borderLight: 'border-indigo-400' },
  't': { finger: 'Left Index', hand: 'left', color: 'bg-indigo-500', bgLight: 'bg-indigo-500/20', borderLight: 'border-indigo-400' },
  'f': { finger: 'Left Index', hand: 'left', color: 'bg-indigo-500', bgLight: 'bg-indigo-500/20', borderLight: 'border-indigo-400' },
  'g': { finger: 'Left Index', hand: 'left', color: 'bg-indigo-500', bgLight: 'bg-indigo-500/20', borderLight: 'border-indigo-400' },
  'v': { finger: 'Left Index', hand: 'left', color: 'bg-indigo-500', bgLight: 'bg-indigo-500/20', borderLight: 'border-indigo-400' },
  'b': { finger: 'Left Index', hand: 'left', color: 'bg-indigo-500', bgLight: 'bg-indigo-500/20', borderLight: 'border-indigo-400' },

  // Right Index
  '6': { finger: 'Right Index', hand: 'right', color: 'bg-cyan-500', bgLight: 'bg-cyan-500/20', borderLight: 'border-cyan-400' },
  '7': { finger: 'Right Index', hand: 'right', color: 'bg-cyan-500', bgLight: 'bg-cyan-500/20', borderLight: 'border-cyan-400' },
  'y': { finger: 'Right Index', hand: 'right', color: 'bg-cyan-500', bgLight: 'bg-cyan-500/20', borderLight: 'border-cyan-400' },
  'u': { finger: 'Right Index', hand: 'right', color: 'bg-cyan-500', bgLight: 'bg-cyan-500/20', borderLight: 'border-cyan-400' },
  'h': { finger: 'Right Index', hand: 'right', color: 'bg-cyan-500', bgLight: 'bg-cyan-500/20', borderLight: 'border-cyan-400' },
  'j': { finger: 'Right Index', hand: 'right', color: 'bg-cyan-500', bgLight: 'bg-cyan-500/20', borderLight: 'border-cyan-400' },
  'n': { finger: 'Right Index', hand: 'right', color: 'bg-cyan-500', bgLight: 'bg-cyan-500/20', borderLight: 'border-cyan-400' },
  'm': { finger: 'Right Index', hand: 'right', color: 'bg-cyan-500', bgLight: 'bg-cyan-500/20', borderLight: 'border-cyan-400' },

  // Right Middle
  '8': { finger: 'Right Middle', hand: 'right', color: 'bg-teal-500', bgLight: 'bg-teal-500/20', borderLight: 'border-teal-400' },
  'i': { finger: 'Right Middle', hand: 'right', color: 'bg-teal-500', bgLight: 'bg-teal-500/20', borderLight: 'border-teal-400' },
  'k': { finger: 'Right Middle', hand: 'right', color: 'bg-teal-500', bgLight: 'bg-teal-500/20', borderLight: 'border-teal-400' },
  ',': { finger: 'Right Middle', hand: 'right', color: 'bg-teal-500', bgLight: 'bg-teal-500/20', borderLight: 'border-teal-400' },

  // Right Ring
  '9': { finger: 'Right Ring', hand: 'right', color: 'bg-emerald-500', bgLight: 'bg-emerald-500/20', borderLight: 'border-emerald-400' },
  'o': { finger: 'Right Ring', hand: 'right', color: 'bg-emerald-500', bgLight: 'bg-emerald-500/20', borderLight: 'border-emerald-400' },
  'l': { finger: 'Right Ring', hand: 'right', color: 'bg-emerald-500', bgLight: 'bg-emerald-500/20', borderLight: 'border-emerald-400' },
  '.': { finger: 'Right Ring', hand: 'right', color: 'bg-emerald-500', bgLight: 'bg-emerald-500/20', borderLight: 'border-emerald-400' },

  // Right Pinky
  '0': { finger: 'Right Pinky', hand: 'right', color: 'bg-amber-500', bgLight: 'bg-amber-500/20', borderLight: 'border-amber-400' },
  '-': { finger: 'Right Pinky', hand: 'right', color: 'bg-amber-500', bgLight: 'bg-amber-500/20', borderLight: 'border-amber-400' },
  '=': { finger: 'Right Pinky', hand: 'right', color: 'bg-amber-500', bgLight: 'bg-amber-500/20', borderLight: 'border-amber-400' },
  'p': { finger: 'Right Pinky', hand: 'right', color: 'bg-amber-500', bgLight: 'bg-amber-500/20', borderLight: 'border-amber-400' },
  '[': { finger: 'Right Pinky', hand: 'right', color: 'bg-amber-500', bgLight: 'bg-amber-500/20', borderLight: 'border-amber-400' },
  ']': { finger: 'Right Pinky', hand: 'right', color: 'bg-amber-500', bgLight: 'bg-amber-500/20', borderLight: 'border-amber-400' },
  ';': { finger: 'Right Pinky', hand: 'right', color: 'bg-amber-500', bgLight: 'bg-amber-500/20', borderLight: 'border-amber-400' },
  "'": { finger: 'Right Pinky', hand: 'right', color: 'bg-amber-500', bgLight: 'bg-amber-500/20', borderLight: 'border-amber-400' },
  '/': { finger: 'Right Pinky', hand: 'right', color: 'bg-amber-500', bgLight: 'bg-amber-500/20', borderLight: 'border-amber-400' },

  // Thumbs
  ' ': { finger: 'Both Thumbs', hand: 'left', color: 'bg-blue-600', bgLight: 'bg-blue-600/20', borderLight: 'border-blue-400' },
};

const KEYBOARD_ROWS = [
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'],
  ['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
  ['Caps', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'Enter'],
  ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'Shift'],
  ['Space'],
];

export const VisualKeyboard: React.FC<VisualKeyboardProps> = ({
  activeKey,
  lastPressedKey,
  isError,
  themeCardBg = 'bg-slate-900/90 border-slate-800',
  isArtistic = false,
}) => {
  const normActiveKey = activeKey === ' ' ? 'Space' : activeKey.toLowerCase();
  const targetFingerInfo = FINGER_MAP[activeKey.toLowerCase()] || FINGER_MAP[' '];

  return (
    <div className={`p-4 md:p-6 rounded-[32px] border ${
      isArtistic
        ? 'bg-white border-[3px] border-[#2D2926] shadow-[8px_8px_0px_0px_#2D2926]'
        : `${themeCardBg} shadow-xl`
    } flex flex-col gap-4 max-w-4xl mx-auto transition-all`}>
      {/* Finger Guidance Banner */}
      <div className={`flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-xs md:text-sm font-medium ${
        isArtistic
          ? 'bg-[#F7F2EE] border-2 border-[#2D2926] text-[#2D2926]'
          : 'bg-black/20 border border-white/10'
      }`}>
        <div className="flex items-center gap-2">
          <span className="text-lg">👉</span>
          <span className="opacity-80">Next Key:</span>
          <span className={`font-extrabold px-2.5 py-0.5 rounded-lg font-mono text-base uppercase tracking-wider shadow-sm animate-pulse ${
            isArtistic
              ? 'bg-[#FF6B35] text-white border border-[#2D2926]'
              : 'bg-amber-400 text-slate-950'
          }`}>
            {activeKey === ' ' ? 'SPACEBAR' : activeKey}
          </span>
        </div>

        {targetFingerInfo && (
          <div className="flex items-center gap-2">
            <span className="opacity-80">Finger to use:</span>
            <span className={`px-3 py-1 rounded-full text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm ${targetFingerInfo.color}`}>
              <span className="w-2 h-2 rounded-full bg-white/90 animate-ping" />
              {targetFingerInfo.finger}
            </span>
          </div>
        )}
      </div>

      {/* Virtual Keyboard Grid */}
      <div className="flex flex-col gap-1.5 md:gap-2 select-none overflow-x-auto pb-1">
        {KEYBOARD_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="flex justify-center gap-1 md:gap-1.5 min-w-[620px]">
            {row.map((k, kIdx) => {
              const charLower = k.toLowerCase();
              const isTarget =
                (k === 'Space' && activeKey === ' ') ||
                (k !== 'Space' && charLower === activeKey.toLowerCase());

              const isPressed =
                lastPressedKey !== null &&
                ((k === 'Space' && lastPressedKey === ' ') ||
                  k.toLowerCase() === lastPressedKey.toLowerCase() ||
                  (k === 'Backspace' && lastPressedKey === 'Backspace') ||
                  (k === 'Enter' && lastPressedKey === 'Enter'));

              const fingerInfo = FINGER_MAP[charLower] || (k === 'Space' ? FINGER_MAP[' '] : null);

              // Width sizing for special keys
              let widthClass = 'w-9 md:w-11';
              if (k === 'Backspace') widthClass = 'w-16 md:w-20 text-[10px] md:text-xs';
              if (k === 'Tab') widthClass = 'w-12 md:w-16 text-[10px] md:text-xs';
              if (k === 'Caps') widthClass = 'w-14 md:w-18 text-[10px] md:text-xs';
              if (k === 'Enter') widthClass = 'w-16 md:w-20 text-[10px] md:text-xs';
              if (k === 'Shift') widthClass = 'w-20 md:w-24 text-[10px] md:text-xs';
              if (k === 'Space') widthClass = 'w-64 md:w-80 text-xs font-semibold tracking-widest';

              // Base colors
              let stateClasses = isArtistic
                ? 'bg-[#F7F2EE] text-[#2D2926] border-2 border-[#2D2926] shadow-[0_4px_0_#2D2926]'
                : 'bg-slate-800/80 text-slate-300 border-slate-700/80 shadow-[0_4px_0_#1e293b]';

              // Home row tactile bump indicators (F and J)
              const isHomeBump = k === 'f' || k === 'j';

              if (isTarget) {
                stateClasses = isArtistic
                  ? 'bg-[#FF6B35] text-white border-2 border-[#2D2926] shadow-[0_4px_0_#2D2926] font-black scale-105 z-10 ring-4 ring-[#FF6B35]/40 animate-pulse'
                  : 'bg-amber-400 text-slate-950 border-amber-300 shadow-[0_4px_0_#d97706] font-black scale-105 z-10 ring-4 ring-amber-400/40 animate-pulse';
              } else if (isPressed && isError) {
                stateClasses = isArtistic
                  ? 'bg-rose-500 text-white border-2 border-[#2D2926] shadow-[0_2px_0_#2D2926] translate-y-1'
                  : 'bg-rose-500 text-white border-rose-400 shadow-[0_2px_0_#9f1239] translate-y-1';
              } else if (isPressed) {
                stateClasses = isArtistic
                  ? 'bg-emerald-500 text-white border-2 border-[#2D2926] shadow-[0_2px_0_#2D2926] translate-y-1 font-bold'
                  : 'bg-emerald-400 text-slate-950 border-emerald-300 shadow-[0_2px_0_#059669] translate-y-1 font-bold';
              } else if (fingerInfo) {
                stateClasses = isArtistic
                  ? 'bg-[#F7F2EE] hover:bg-[#E8E1DA] text-[#2D2926] border-2 border-[#2D2926] shadow-[0_3px_0_#2D2926]'
                  : 'bg-slate-800/90 text-slate-200 border-slate-700/60 shadow-[0_3px_0_#1e293b] hover:bg-slate-700/80';
              }

              return (
                <motion.div
                  key={`${rIdx}-${kIdx}`}
                  whileTap={{ scale: 0.95 }}
                  className={`relative flex items-center justify-center rounded-lg md:rounded-xl h-10 md:h-12 font-mono font-bold uppercase transition-all duration-75 text-xs md:text-sm ${widthClass} ${stateClasses}`}
                >
                  {k === 'Space' ? 'SPACE' : k}

                  {/* Finger color dot indicator on key corner */}
                  {fingerInfo && !isTarget && (
                    <span
                      className={`absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full ${fingerInfo.color} opacity-80`}
                    />
                  )}

                  {/* Tactile bumps for home row F and J */}
                  {isHomeBump && !isTarget && (
                    <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-2 h-0.5 rounded-full ${isArtistic ? 'bg-[#2D2926]' : 'bg-slate-400/70'}`} />
                  )}
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Finger Legend Bar */}
      <div className={`flex flex-wrap items-center justify-center gap-3 pt-2 border-t ${
        isArtistic ? 'border-[#2D2926]/15 text-[#2D2926]/80' : 'border-white/5 text-slate-400'
      } text-[11px]`}>
        <span className="font-semibold">Finger Map:</span>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Pinky</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-pink-500" /> Ring</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Middle</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> Left Index</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-cyan-500" /> Right Index</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Thumb (Space)</div>
      </div>
    </div>
  );
};
