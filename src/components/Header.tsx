import React from 'react';
import { GameMode, TimerOption, LessonCategory, ThemeId, Avatar, SwitchProfile } from '../types';
import { CATEGORY_LABELS, LESSONS } from '../data/lessons';
import { THEMES } from '../data/avatarsAndBadges';
import { SWITCHES } from './SoundControls';

interface HeaderProps {
  gameMode: GameMode;
  onSelectGameMode: (mode: GameMode) => void;
  timerOption: TimerOption;
  onSelectTimer: (timer: TimerOption) => void;
  category: LessonCategory;
  onSelectCategory: (cat: LessonCategory) => void;
  currentTheme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
  currentSwitch?: SwitchProfile;
  onSelectSwitch?: (sw: SwitchProfile) => void;
  isMuted?: boolean;
  onToggleMute?: () => void;
  userAvatar: Avatar;
  userName: string;
  onOpenLeaderboard: () => void;
  onOpenBadges: () => void;
  onOpenProfile: () => void;
  themeCardBg?: string;
}

export const Header: React.FC<HeaderProps> = ({
  gameMode,
  onSelectGameMode,
  timerOption,
  onSelectTimer,
  category,
  onSelectCategory,
  currentTheme,
  onSelectTheme,
  currentSwitch = 'thocky_yellow',
  onSelectSwitch,
  isMuted = false,
  onToggleMute,
  userAvatar,
  userName,
  onOpenLeaderboard,
  onOpenBadges,
  onOpenProfile,
  themeCardBg = 'bg-slate-900/90 border-slate-800',
}) => {
  const activeTheme = THEMES.find((t) => t.id === currentTheme) || THEMES[0];
  const isLight = activeTheme.isLight;
  const isArtistic = currentTheme === 'artistic';

  return (
    <header className={`p-4 md:p-6 rounded-[32px] border ${
      isLight
        ? activeTheme.cardBg
        : `${activeTheme.cardBg || themeCardBg} shadow-xl backdrop-blur-md`
    } flex flex-col gap-4 max-w-5xl mx-auto transition-all`}>
      {/* Top Bar: Brand, Profile & Quick Actions */}
      <div className={`flex flex-wrap items-center justify-between gap-3 ${isLight ? 'border-b-2 border-black/15' : 'border-b border-white/10'} pb-4`}>
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl cursor-pointer transform hover:rotate-6 transition-transform ${
            isLight
              ? 'bg-[#FF6B35] text-white border-2 border-[#2D2926] shadow-[3px_3px_0px_0px_#2D2926]'
              : 'bg-gradient-to-br from-amber-400 via-orange-500 to-pink-500 shadow-lg shadow-orange-500/20'
          }`}>
            ⌨️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className={`text-2xl md:text-3xl font-black tracking-tight ${
                isArtistic
                  ? 'font-serif-artistic italic text-[#FF6B35]'
                  : isLight
                    ? 'text-[#DB2777]'
                    : `bg-gradient-to-r ${activeTheme.accentColor} bg-clip-text text-transparent`
              }`}>
                TypeFast
              </h1>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                isLight
                  ? 'bg-black/10 text-current border border-black/20'
                  : 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
              }`}>
                Kids Edition
              </span>
            </div>
            <p className={`text-xs hidden sm:block ${isLight ? 'opacity-80 font-medium' : 'text-slate-300'}`}>
              Fun mechanical keyboard typing adventure!
            </p>
          </div>
        </div>

        {/* Right Navigation & Profile */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Theme Selector */}
          <div className={`flex items-center gap-1 p-1 rounded-2xl ${
            isLight ? 'bg-black/5 border-2 border-black/20' : 'bg-black/40 border border-white/15'
          }`}>
            {THEMES.map((th) => (
              <button
                key={th.id}
                onClick={() => onSelectTheme(th.id)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currentTheme === th.id
                    ? isLight
                      ? 'bg-[#2D2926] text-white shadow-sm font-black'
                      : 'bg-amber-400 text-slate-950 font-extrabold shadow-sm'
                    : isLight
                      ? 'text-current hover:bg-black/10'
                      : 'text-slate-300 hover:text-white'
                }`}
                title={th.name}
              >
                {th.shortName}
              </button>
            ))}
          </div>

          {/* Leaderboard Button */}
          <button
            onClick={onOpenLeaderboard}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl font-bold text-xs transition-all cursor-pointer ${
              isLight
                ? 'bg-black/5 hover:bg-black/10 text-current border-2 border-black/20 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]'
                : 'bg-slate-800/90 hover:bg-slate-700 text-amber-300 border border-amber-400/30 shadow-sm'
            }`}
          >
            <span>🏆</span> <span className="hidden sm:inline">Leaderboard</span>
          </button>

          {/* Badges Button */}
          <button
            onClick={onOpenBadges}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl font-bold text-xs transition-all cursor-pointer ${
              isLight
                ? 'bg-black/5 hover:bg-black/10 text-current border-2 border-black/20 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]'
                : 'bg-slate-800/90 hover:bg-slate-700 text-purple-300 border border-purple-400/30 shadow-sm'
            }`}
          >
            <span>🎖️</span> <span className="hidden sm:inline">Badges</span>
          </button>

          {/* Kid Profile Badge */}
          <button
            onClick={onOpenProfile}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-2xl font-bold text-xs shadow-md border transition-all transform hover:scale-105 cursor-pointer ${
              isLight
                ? 'bg-[#FF6B35] text-white border-2 border-[#2D2926] shadow-[2px_2px_0px_0px_#2D2926]'
                : `bg-gradient-to-r ${userAvatar.bgGradient} text-white border-white/20`
            }`}
          >
            <span className="text-lg">{userAvatar.emoji}</span>
            <span className="max-w-[80px] truncate">{userName}</span>
            <span className="text-[10px] opacity-75">✏️</span>
          </button>
        </div>
      </div>

      {/* Controls Bar: Mode & Timer Selection */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Game Mode Selector */}
        <div className={`flex items-center gap-2 p-1 rounded-2xl ${
          isLight ? 'bg-black/5 border-2 border-black/20' : 'bg-black/30 border border-white/10'
        }`}>
          <button
            onClick={() => onSelectGameMode('timed')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              gameMode === 'timed'
                ? isLight
                  ? 'bg-[#2D2926] text-white shadow-sm'
                  : 'bg-amber-400 text-slate-950 shadow-md'
                : isLight
                  ? 'text-current hover:bg-black/10'
                  : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>⏱️</span> Timed Challenge
          </button>

          <button
            onClick={() => onSelectGameMode('practice')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              gameMode === 'practice'
                ? isLight
                  ? 'bg-[#2D2926] text-white shadow-sm'
                  : 'bg-amber-400 text-slate-950 shadow-md'
                : isLight
                  ? 'text-current hover:bg-black/10'
                  : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>🎯</span> Free Practice
          </button>
        </div>

        {/* Timer Options (1m, 2m, 3m, 5m) */}
        {gameMode === 'timed' && (
          <div className={`flex items-center gap-1.5 p-1 rounded-2xl ${
            isLight ? 'bg-black/5 border-2 border-black/20' : 'bg-black/30 border border-white/10'
          }`}>
            <span className={`text-xs font-semibold px-2 hidden sm:inline ${
              isLight ? 'opacity-80' : 'text-slate-400'
            }`}>Timer:</span>
            {[
              { seconds: 60 as TimerOption, label: '1m' },
              { seconds: 120 as TimerOption, label: '2m' },
              { seconds: 180 as TimerOption, label: '3m' },
              { seconds: 300 as TimerOption, label: '5m' },
            ].map((t) => (
              <button
                key={t.seconds}
                onClick={() => onSelectTimer(t.seconds)}
                className={`px-2.5 py-1 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                  timerOption === t.seconds
                    ? isLight
                      ? 'bg-[#2D2926] text-white shadow-sm'
                      : 'bg-amber-400 text-slate-950 shadow-sm'
                    : isLight
                      ? 'text-current hover:bg-black/10'
                      : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}

        {/* Mechanical Switch Sound Selector Bar */}
        <div className={`flex items-center gap-1.5 p-1 rounded-2xl ${
          isLight ? 'bg-black/5 border-2 border-black/20' : 'bg-black/30 border border-white/10'
        }`}>
          <span className={`text-xs font-semibold px-2 hidden md:inline flex items-center gap-1 ${
            isLight ? 'opacity-80' : 'text-slate-300'
          }`}>
            <span>🔊 Switch Sound:</span>
          </span>

          <button
            onClick={onToggleMute}
            className={`px-2 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isMuted
                ? 'bg-rose-500/20 text-rose-500 border border-rose-500/40'
                : isLight ? 'hover:bg-black/10 text-current' : 'hover:bg-white/10 text-slate-300'
            }`}
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? '🔇 Off' : '🔊 On'}
          </button>

          {!isMuted && SWITCHES.map((sw) => {
            const isSel = currentSwitch === sw.id;
            return (
              <button
                key={sw.id}
                onClick={() => onSelectSwitch && onSelectSwitch(sw.id)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSel
                    ? isLight
                      ? 'bg-[#2D2926] text-white shadow-sm'
                      : 'bg-amber-400 text-slate-950 shadow-sm'
                    : isLight
                      ? 'text-current hover:bg-black/10'
                      : 'text-slate-300 hover:bg-white/5'
                }`}
                title={`${sw.name} - ${sw.desc}`}
              >
                <span>{sw.icon}</span>
                <span className="hidden lg:inline">{sw.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lesson Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none">
        {Object.entries(CATEGORY_LABELS).map(([catKey, info]) => {
          const isSelected = category === catKey;
          const count = LESSONS.filter((l) => l.category === catKey).length;
          return (
            <button
              key={catKey}
              onClick={() => onSelectCategory(catKey as LessonCategory)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border cursor-pointer ${
                isSelected
                  ? isLight
                    ? 'bg-[#2D2926] text-white border-2 border-[#2D2926] shadow-[3px_3px_0px_0px_rgba(0,0,0,0.2)] font-extrabold scale-105'
                    : 'bg-amber-400 text-slate-950 border-amber-300 shadow-md font-extrabold scale-105'
                  : isLight
                    ? 'bg-black/5 text-current border-2 border-black/15 hover:bg-black/10'
                    : 'bg-black/30 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              <span className="text-base">{info.icon}</span>
              <span>{info.name}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${
                isSelected
                  ? isLight ? 'bg-white/20 text-white' : 'bg-slate-950/30 text-slate-900'
                  : isLight ? 'bg-black/10 text-current' : 'bg-white/10 text-slate-300'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
