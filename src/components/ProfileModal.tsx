import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Avatar } from '../types';
import { AVATARS } from '../data/avatarsAndBadges';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentName: string;
  currentAvatar: Avatar;
  onSave: (name: string, avatar: Avatar) => void;
  themeCardBg?: string;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  currentName,
  currentAvatar,
  onSave,
  themeCardBg = 'bg-slate-900 border-slate-800 text-slate-100',
}) => {
  const [nameInput, setNameInput] = useState(currentName);
  const [selectedAvatar, setSelectedAvatar] = useState<Avatar>(currentAvatar);

  if (!isOpen) return null;

  const handleSave = () => {
    const trimmed = nameInput.trim() || 'TypeFast Kid';
    onSave(trimmed, selectedAvatar);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className={`w-full max-w-md p-6 md:p-8 rounded-3xl border shadow-2xl ${themeCardBg} flex flex-col gap-6 relative`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">👤</span>
            <h2 className="text-xl font-bold">Kid Player Profile</h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-full hover:bg-white/10 text-lg cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Player Name Input */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-300">Your TypeFast Name:</label>
          <input
            type="text"
            maxLength={18}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Type your name..."
            className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/20 text-white font-bold placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
          />
        </div>

        {/* Avatar Picker */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-slate-300">Choose Your Avatar Buddy:</label>
          <div className="grid grid-cols-4 gap-2.5">
            {AVATARS.map((av) => {
              const isSelected = selectedAvatar.id === av.id;
              return (
                <button
                  key={av.id}
                  onClick={() => setSelectedAvatar(av)}
                  className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1 transition-all cursor-pointer relative ${
                    isSelected
                      ? 'bg-amber-400/20 border-amber-400 ring-2 ring-amber-400/50 scale-105'
                      : 'bg-black/30 border-white/10 hover:bg-white/5'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${av.bgGradient} flex items-center justify-center text-xl shadow-sm`}>
                    {av.emoji}
                  </div>
                  <span className="text-[10px] font-semibold text-slate-200 line-clamp-1">{av.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm shadow-lg transition-all cursor-pointer"
        >
          Save Profile & Continue
        </button>
      </motion.div>
    </div>
  );
};
