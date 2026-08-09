import React, { useState } from 'react';
import { audioEngine } from '../utils/audioEngine';
import { SwitchProfile } from '../types';

interface SoundControlsProps {
  onSwitchChange?: (profile: SwitchProfile) => void;
  themeCardBg?: string;
  isArtistic?: boolean;
}

export const SWITCHES: { id: SwitchProfile; name: string; icon: string; desc: string; color: string }[] = [
  { id: 'thocky_yellow', name: 'Yellow Thock', icon: '🟡', desc: 'Deep warm mechanical thock', color: 'border-yellow-500/50 text-amber-500' },
  { id: 'clicky_blue', name: 'Blue Clicky', icon: '🔵', desc: 'Crisp bright clicky switch', color: 'border-blue-500/50 text-blue-500' },
  { id: 'linear_red', name: 'Red Linear', icon: '🔴', desc: 'Smooth soft linear clack', color: 'border-red-500/50 text-red-500' },
  { id: 'tactile_brown', name: 'Brown Tactile', icon: '🟤', desc: 'Medium tactile bump clack', color: 'border-amber-700/50 text-amber-700' },
  { id: 'bubble_pop', name: 'Bubble Pop', icon: '🫧', desc: 'Fun pop sound for kids', color: 'border-pink-500/50 text-pink-500' },
];

interface SoundControlsProps {
  currentProfile?: SwitchProfile;
  isMuted?: boolean;
  onSwitchChange?: (profile: SwitchProfile) => void;
  onToggleMute?: () => void;
  themeCardBg?: string;
  isArtistic?: boolean;
}

export const SoundControls: React.FC<SoundControlsProps> = ({
  currentProfile: controlledProfile,
  isMuted: controlledMuted,
  onSwitchChange,
  onToggleMute,
  themeCardBg = 'bg-slate-900/90 border-slate-800',
  isArtistic = false,
}) => {
  const [localProfile, setLocalProfile] = useState<SwitchProfile>(audioEngine.getSwitchProfile());
  const [volume, setVolume] = useState<number>(audioEngine.getVolume());
  const [localMuted, setLocalMuted] = useState<boolean>(audioEngine.getIsMuted());

  const activeProfile = controlledProfile !== undefined ? controlledProfile : localProfile;
  const activeMuted = controlledMuted !== undefined ? controlledMuted : localMuted;

  const handleSelectSwitch = (profile: SwitchProfile) => {
    setLocalProfile(profile);
    audioEngine.setSwitchProfile(profile);
    audioEngine.playKeyPress(' '); // Audio preview!
    if (onSwitchChange) onSwitchChange(profile);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    audioEngine.setVolume(newVol);
    if (newVol > 0 && activeMuted) {
      setLocalMuted(false);
      audioEngine.setMuted(false);
      if (onToggleMute) onToggleMute();
    }
  };

  const toggleMute = () => {
    const nextMute = !activeMuted;
    setLocalMuted(nextMute);
    audioEngine.setMuted(nextMute);
    if (!nextMute) audioEngine.playKeyPress(' ');
    if (onToggleMute) onToggleMute();
  };

  return (
    <div className={`p-5 rounded-[32px] border ${
      isArtistic
        ? 'bg-white border-[3px] border-[#2D2926] shadow-[8px_8px_0px_0px_#2D2926]'
        : `${themeCardBg} shadow-xl`
    } flex flex-col gap-4 max-w-4xl mx-auto transition-all`}>
      <div className={`flex flex-wrap items-center justify-between gap-3 border-b pb-3 ${
        isArtistic ? 'border-[#2D2926]/15' : 'border-white/10'
      }`}>
        <div className="flex items-center gap-2">
          <span className="text-xl">🔊</span>
          <h3 className={`font-bold text-base md:text-lg ${isArtistic ? 'text-[#2D2926] font-serif-artistic italic' : ''}`}>
            Mechanical Keyboard Audio Profiles
          </h3>
        </div>

        {/* Volume & Mute Bar */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMute}
            className={`p-2 px-3 rounded-xl border flex items-center justify-center transition-colors cursor-pointer text-xs font-bold ${
              activeMuted
                ? 'bg-rose-500/20 text-rose-500 border-rose-500/40'
                : isArtistic
                  ? 'bg-[#F7F2EE] hover:bg-[#E8E1DA] text-[#2D2926] border-2 border-[#2D2926]'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
            }`}
            title={activeMuted ? 'Unmute' : 'Mute'}
          >
            {activeMuted ? '🔇 Muted' : '🔊 Sound On'}
          </button>

          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl ${
            isArtistic ? 'bg-[#F7F2EE] border-2 border-[#2D2926]' : 'bg-black/20 border border-white/10'
          }`}>
            <span className="text-xs opacity-75">Vol:</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              className={`w-20 md:w-28 cursor-pointer ${isArtistic ? 'accent-[#FF6B35]' : 'accent-amber-400'}`}
            />
            <span className="text-xs font-mono font-bold w-8">{Math.round(volume * 100)}%</span>
          </div>
        </div>
      </div>

      {/* Switch Profiles Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {SWITCHES.map((sw) => {
          const isSelected = activeProfile === sw.id;
          return (
            <button
              key={sw.id}
              onClick={() => handleSelectSwitch(sw.id)}
              className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer relative overflow-hidden ${
                isSelected
                  ? isArtistic
                    ? 'bg-[#FF6B35]/10 border-2 border-[#FF6B35] shadow-[3px_3px_0px_0px_#FF6B35]'
                    : 'bg-amber-400/15 border-amber-400 shadow-md ring-2 ring-amber-400/30'
                  : isArtistic
                    ? 'bg-[#F7F2EE] border-2 border-[#2D2926] hover:bg-[#E8E1DA]'
                    : 'bg-black/20 border-white/10 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{sw.icon}</span>
                {isSelected && (
                  <span className={`px-2 py-0.5 rounded-full font-black text-[10px] uppercase ${
                    isArtistic ? 'bg-[#FF6B35] text-white border border-[#2D2926]' : 'bg-amber-400 text-slate-950'
                  }`}>
                    Active
                  </span>
                )}
              </div>
              <div className="mt-2">
                <div className={`font-bold text-sm ${sw.color}`}>{sw.name}</div>
                <div className={`text-[11px] line-clamp-1 ${isArtistic ? 'text-[#2D2926]/70' : 'text-slate-400'}`}>{sw.desc}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
