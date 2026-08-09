import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { audioEngine } from '../utils/audioEngine';
import { TimerOption, GameMode, Lesson } from '../types';

interface TypingAreaProps {
  lesson: Lesson;
  gameMode: GameMode;
  durationSeconds: TimerOption;
  isActive: boolean;
  onStart: () => void;
  onFinish: (stats: {
    wpm: number;
    rawWpm: number;
    accuracy: number;
    correctChars: number;
    incorrectChars: number;
    totalCharsTyped: number;
    maxStreak: number;
    timeRemaining: number;
    durationSeconds: TimerOption;
  }) => void;
  onStatsUpdate: (stats: {
    wpm: number;
    accuracy: number;
    streak: number;
    maxStreak: number;
    timeRemaining: number;
    activeKey: string;
    lastPressedKey: string | null;
    isError: boolean;
  }) => void;
  themeCardBg?: string;
  isArtistic?: boolean;
}

export const TypingArea: React.FC<TypingAreaProps> = ({
  lesson,
  gameMode,
  durationSeconds,
  isActive,
  onStart,
  onFinish,
  onStatsUpdate,
  themeCardBg = 'bg-slate-900/90 border-slate-800',
  isArtistic = false,
}) => {
  const [charIndex, setCharIndex] = useState(0);
  const [charStates, setCharStates] = useState<('correct' | 'incorrect' | 'untyped')[]>(
    () => new Array(lesson.text.length).fill('untyped')
  );

  const [correctCount, setCorrectCount] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState<number>(durationSeconds);
  const [lastPressedKey, setLastPressedKey] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const targetText = lesson.text;

  // Group characters into word tokens so words wrap naturally as units
  const wordTokens = React.useMemo(() => {
    const words: { char: string; globalIndex: number }[][] = [];
    let currentWord: { char: string; globalIndex: number }[] = [];

    for (let i = 0; i < targetText.length; i++) {
      const char = targetText[i];
      currentWord.push({ char, globalIndex: i });
      if (char === ' ') {
        words.push(currentWord);
        currentWord = [];
      }
    }
    if (currentWord.length > 0) {
      words.push(currentWord);
    }
    return words;
  }, [targetText]);

  const isFinishedRef = useRef(false);

  // Reset state when lesson or duration changes
  const resetState = useCallback(() => {
    isFinishedRef.current = false;
    setCharIndex(0);
    setCharStates(new Array(lesson.text.length).fill('untyped'));
    setCorrectCount(0);
    setErrorCount(0);
    setStreak(0);
    setMaxStreak(0);
    setTimeRemaining(durationSeconds);
    setLastPressedKey(null);
    setIsError(false);
    setHasStarted(false);
    startTimeRef.current = null;
    if (timerRef.current) clearInterval(timerRef.current);
  }, [lesson.text, durationSeconds]);

  useEffect(() => {
    resetState();
  }, [lesson, durationSeconds, gameMode, resetState]);

  // Focus container on mount or click and scroll challenge into view
  const handleFocusAndScroll = useCallback(() => {
    if (containerRef.current) {
      containerRef.current.focus();
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.focus();
    }
  }, []);

  // Finish test calculation
  const finishTest = useCallback(
    (remainingTimeOverride?: number) => {
      if (isFinishedRef.current) return;
      isFinishedRef.current = true;
      setHasStarted(false);

      if (timerRef.current) clearInterval(timerRef.current);
      audioEngine.playFinishFanfare();

      const finalTimeRem = remainingTimeOverride !== undefined ? remainingTimeOverride : timeRemaining;
      const elapsedSeconds = gameMode === 'timed' ? durationSeconds - finalTimeRem : (Date.now() - (startTimeRef.current || Date.now())) / 1000;
      const elapsedMins = Math.max(0.1 / 60, elapsedSeconds / 60);

      const netWpm = Math.round((correctCount / 5) / elapsedMins);
      const totalTyped = correctCount + errorCount;
      const accuracyPct = totalTyped > 0 ? Math.round((correctCount / totalTyped) * 100) : 100;
      const rawWpm = Math.round((totalTyped / 5) / elapsedMins);

      onFinish({
        wpm: Math.max(0, netWpm),
        rawWpm: Math.max(0, rawWpm),
        accuracy: Math.min(100, Math.max(0, accuracyPct)),
        correctChars: correctCount,
        incorrectChars: errorCount,
        totalCharsTyped: totalTyped,
        maxStreak,
        timeRemaining: finalTimeRem,
        durationSeconds,
      });
    },
    [timeRemaining, gameMode, durationSeconds, correctCount, errorCount, maxStreak, onFinish]
  );

  // Timer countdown loop
  useEffect(() => {
    if (hasStarted && gameMode === 'timed' && !isFinishedRef.current) {
      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [hasStarted, gameMode]);

  // Handle timer expiration
  useEffect(() => {
    if (hasStarted && gameMode === 'timed' && timeRemaining === 0 && !isFinishedRef.current) {
      finishTest(0);
    }
  }, [timeRemaining, hasStarted, gameMode, finishTest]);

  // Broadcast stats to parent components (VisualKeyboard, WpmGauge)
  useEffect(() => {
    const elapsedSeconds = startTimeRef.current
      ? (Date.now() - startTimeRef.current) / 1000
      : 1;
    const elapsedMins = Math.max(0.1 / 60, elapsedSeconds / 60);

    const netWpm = Math.round((correctCount / 5) / elapsedMins);
    const totalTyped = correctCount + errorCount;
    const accuracyPct = totalTyped > 0 ? Math.round((correctCount / totalTyped) * 100) : 100;

    const currentTargetChar = targetText[charIndex] || ' ';

    onStatsUpdate({
      wpm: Math.max(0, netWpm),
      accuracy: Math.min(100, Math.max(0, accuracyPct)),
      streak,
      maxStreak,
      timeRemaining,
      activeKey: currentTargetChar,
      lastPressedKey,
      isError,
    });
  }, [
    charIndex,
    correctCount,
    errorCount,
    streak,
    maxStreak,
    timeRemaining,
    lastPressedKey,
    isError,
    targetText,
    onStatsUpdate,
  ]);

  // Keydown Handler
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isActive) return;

    const key = e.key;

    // Prevent default scrolling on Spacebar or Tab
    if (key === ' ' || key === 'Tab' || key === 'Backspace') {
      e.preventDefault();
    }

    // Ignore modifier keys
    if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Tab', 'Escape'].includes(key)) {
      if (key === 'Escape') resetState();
      return;
    }

    // Start timer on first valid key press
    if (!hasStarted) {
      setHasStarted(true);
      startTimeRef.current = Date.now();
      onStart();
      if (containerRef.current) {
        containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    setLastPressedKey(key);

    // Handle Backspace for kid correction!
    if (key === 'Backspace') {
      if (charIndex > 0) {
        audioEngine.playKeyPress('Backspace');
        const newIndex = charIndex - 1;
        setCharIndex(newIndex);
        setCharStates((prev) => {
          const updated = [...prev];
          updated[newIndex] = 'untyped';
          return updated;
        });
        setIsError(false);
      }
      return;
    }

    // Single character input comparison
    if (key.length === 1 && charIndex < targetText.length) {
      const expectedChar = targetText[charIndex];

      if (key === expectedChar) {
        // Correct Key!
        audioEngine.playKeyPress(key);
        setIsError(false);

        setCharStates((prev) => {
          const updated = [...prev];
          updated[charIndex] = 'correct';
          return updated;
        });

        const newCorrect = correctCount + 1;
        const newStreak = streak + 1;
        setCorrectCount(newCorrect);
        setStreak(newStreak);
        if (newStreak > maxStreak) setMaxStreak(newStreak);

        // Play combo chime on milestones
        if (newStreak === 10 || newStreak === 25 || newStreak === 50) {
          audioEngine.playComboSound(newStreak);
        }

        const nextIndex = charIndex + 1;
        setCharIndex(nextIndex);

        // Check if finished entire text!
        if (nextIndex >= targetText.length) {
          finishTest();
        }
      } else {
        // Incorrect Key!
        audioEngine.playErrorSound();
        setIsError(true);

        setCharStates((prev) => {
          const updated = [...prev];
          updated[charIndex] = 'incorrect';
          return updated;
        });

        setErrorCount((prev) => prev + 1);
        setStreak(0); // Break combo

        const nextIndex = charIndex + 1;
        setCharIndex(nextIndex);

        if (nextIndex >= targetText.length) {
          finishTest();
        }
      }
    }
  };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onClick={handleFocusAndScroll}
      onFocus={handleFocusAndScroll}
      className={`relative p-6 md:p-8 rounded-[32px] border scroll-mt-4 md:scroll-mt-6 ${
        isArtistic
          ? 'bg-white border-[3px] border-[#2D2926] shadow-[8px_8px_0px_0px_#2D2926] focus:ring-4 focus:ring-[#FF6B35]/30'
          : `${themeCardBg} shadow-xl focus:ring-4 focus:ring-amber-400/40`
      } focus:outline-none cursor-text min-h-[220px] flex flex-col justify-between select-none transition-all`}
    >
      {/* Start prompt header */}
      {!hasStarted && (
        <div className={`absolute top-3 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border animate-bounce ${
          isArtistic
            ? 'bg-[#FF6B35] text-white border-[#2D2926] shadow-[2px_2px_0px_0px_#2D2926]'
            : 'bg-amber-400/20 text-amber-300 border-amber-400/30'
        }`}>
          <span>⌨️</span> Press any key to start typing!
        </div>
      )}

      {/* Target Lesson Display */}
      <div className="flex flex-wrap items-center font-mono text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed gap-y-2 my-4 max-w-4xl select-none">
        {wordTokens.map((word, wordIdx) => (
          <span key={wordIdx} className="inline-flex items-center font-mono">
            {word.map(({ char, globalIndex: idx }) => {
              const state = charStates[idx];
              const isCurrent = idx === charIndex;

              let charColor = isArtistic ? 'text-[#A69D95]' : 'text-slate-400/80';
              let charBg = '';

              if (state === 'correct') {
                charColor = isArtistic ? 'text-[#FF6B35] font-bold' : 'text-emerald-400 font-bold';
              } else if (state === 'incorrect') {
                charColor = isArtistic
                  ? 'text-rose-600 bg-rose-100 font-bold underline decoration-rose-600 decoration-2'
                  : 'text-rose-400 bg-rose-500/20 font-bold underline decoration-rose-500 decoration-2';
              }

              if (isCurrent) {
                charBg = isArtistic
                  ? 'bg-[#FF6B35]/20 text-[#2D2926] font-bold border-b-2 border-[#FF6B35] rounded-sm animate-pulse'
                  : 'bg-amber-400/30 text-amber-300 font-bold border-b-2 border-amber-400 rounded-sm animate-pulse';
              }

              return (
                <span
                  key={idx}
                  className={`relative inline-block px-0.5 rounded transition-all duration-75 ${charColor} ${charBg}`}
                >
                  {/* Natural monospaced space character */}
                  {char === ' ' ? (
                    <span
                      className={`inline-block rounded transition-all ${
                        state === 'correct'
                          ? isArtistic
                            ? 'bg-[#FF6B35]/20 border-b-2 border-[#FF6B35]'
                            : 'bg-emerald-400/20 border-b-2 border-emerald-400'
                          : state === 'incorrect'
                          ? 'bg-rose-500/30 border-b-2 border-rose-500'
                          : isCurrent
                          ? isArtistic
                            ? 'bg-[#FF6B35]/30 border-b-2 border-[#FF6B35] animate-pulse'
                            : 'bg-amber-400/40 border-b-2 border-amber-400 animate-pulse'
                          : ''
                      }`}
                    >
                      {'\u00A0'}
                    </span>
                  ) : (
                    char
                  )}

                  {/* Cursor Caret Indicator */}
                  {isCurrent && (
                    <motion.span
                      layoutId="caret"
                      className={`absolute left-0 bottom-0 top-0 w-1 rounded-full ${
                        isArtistic ? 'bg-[#FF6B35] shadow-[0_0_8px_#FF6B35]' : 'bg-amber-400 shadow-[0_0_8px_#f59e0b]'
                      }`}
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}
                </span>
              );
            })}
          </span>
        ))}
      </div>

      {/* Footer helper & Restart button */}
      <div className={`flex items-center justify-between pt-4 border-t ${
        isArtistic ? 'border-[#2D2926]/15 text-[#2D2926]/80' : 'border-white/10 text-slate-400'
      } text-xs`}>
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`px-2 py-0.5 rounded font-mono ${
            isArtistic ? 'bg-[#E8E1DA] text-[#2D2926] border border-[#2D2926]' : 'bg-slate-800 text-slate-300 border border-slate-700'
          }`}>
            Backspace
          </span>
          <span>to correct errors</span>
          <span className="mx-1">•</span>
          <span className={`px-2 py-0.5 rounded font-mono ${
            isArtistic ? 'bg-[#E8E1DA] text-[#2D2926] border border-[#2D2926]' : 'bg-slate-800 text-slate-300 border border-slate-700'
          }`}>
            Esc
          </span>
          <span>to restart</span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            resetState();
            containerRef.current?.focus();
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition-colors shadow-sm cursor-pointer ${
            isArtistic
              ? 'bg-[#E8E1DA] hover:bg-[#A69D95] hover:text-white text-[#2D2926] border-2 border-[#2D2926]'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
          }`}
        >
          <span>🔄</span> Restart
        </button>
      </div>
    </div>
  );
};
