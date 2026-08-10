import { useState, useEffect, useCallback } from 'react';
import {
  GameMode,
  TimerOption,
  LessonCategory,
  Lesson,
  ThemeId,
  Avatar,
  LeaderboardEntry,
  Badge,
  SwitchProfile,
} from './types';
import { LESSONS } from './data/lessons';
import { AVATARS, INITIAL_LEADERBOARD, BADGES, THEMES } from './data/avatarsAndBadges';
import { audioEngine } from './utils/audioEngine';

import { Header } from './components/Header';
import { WpmGauge } from './components/WpmGauge';
import { TypingArea } from './components/TypingArea';
import { VisualKeyboard } from './components/VisualKeyboard';
import { SoundControls } from './components/SoundControls';
import { ResultsModal } from './components/ResultsModal';
import { Leaderboard } from './components/Leaderboard';
import { BadgesModal } from './components/BadgesModal';
import { CertificateModal } from './components/CertificateModal';
import { ProfileModal } from './components/ProfileModal';

export default function App() {
  // 1. Theme State
  const [currentTheme, setCurrentTheme] = useState<ThemeId>(() => {
    return (localStorage.getItem('typefast_theme') as ThemeId) || 'artistic';
  });

  // 2. User Profile State
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem('typefast_username') || 'Super Typer';
  });
  const [userAvatar, setUserAvatar] = useState<Avatar>(() => {
    const savedAvId = localStorage.getItem('typefast_avatar_id');
    return AVATARS.find((a) => a.id === savedAvId) || AVATARS[0];
  });

  // 3. Game Settings State
  const [gameMode, setGameMode] = useState<GameMode>('timed');
  const [timerOption, setTimerOption] = useState<TimerOption>(60);
  const [category, setCategory] = useState<LessonCategory>('jokes');
  const [currentSwitch, setCurrentSwitch] = useState<SwitchProfile>(() => audioEngine.getSwitchProfile());
  const [isMuted, setIsMuted] = useState<boolean>(() => audioEngine.getIsMuted());

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      audioEngine.setMuted(next);
      return next;
    });
  };

  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');

  // Filter lessons by current category and difficulty
  const categoryLessons = LESSONS.filter((l) => l.category === category);
  const activeLessons = difficultyFilter === 'All'
    ? categoryLessons
    : categoryLessons.filter((l) => l.difficulty === difficultyFilter);

  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const currentLesson: Lesson = activeLessons[currentLessonIndex] || activeLessons[0] || categoryLessons[0] || LESSONS[0];

  // 4. Live Stats State (passed from TypingArea to Gauge & Keyboard)
  const [liveStats, setLiveStats] = useState({
    wpm: 0,
    accuracy: 100,
    streak: 0,
    maxStreak: 0,
    timeRemaining: 60,
    activeKey: 'a',
    lastPressedKey: null as string | null,
    isError: false,
  });

  // 5. Test Completion Results
  const [lastResults, setLastResults] = useState<{
    wpm: number;
    rawWpm: number;
    accuracy: number;
    correctChars: number;
    incorrectChars: number;
    totalCharsTyped: number;
    maxStreak: number;
    timeRemaining: number;
    durationSeconds: TimerOption;
  } | null>(null);

  // 6. Badges & Leaderboard State
  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem('typefast_badges');
    return saved ? JSON.parse(saved) : BADGES;
  });

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => {
    const saved = localStorage.getItem('typefast_leaderboard');
    return saved ? JSON.parse(saved) : INITIAL_LEADERBOARD;
  });

  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<string[]>([]);
  const [testedSwitches, setTestedSwitches] = useState<Set<SwitchProfile>>(new Set(['thocky_yellow']));

  // 7. Modals Open/Close State
  const [isResultsOpen, setIsResultsOpen] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [isBadgesOpen, setIsBadgesOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Active theme configuration
  const themeConfig = THEMES.find((t) => t.id === currentTheme) || THEMES[0];

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('typefast_theme', currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    localStorage.setItem('typefast_username', userName);
    localStorage.setItem('typefast_avatar_id', userAvatar.id);
  }, [userName, userAvatar]);

  useEffect(() => {
    localStorage.setItem('typefast_badges', JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    localStorage.setItem('typefast_leaderboard', JSON.stringify(leaderboard));
  }, [leaderboard]);

  // Handler when user switches audio profile
  const handleSwitchChange = (profile: SwitchProfile) => {
    setCurrentSwitch(profile);
    audioEngine.setSwitchProfile(profile);

    const updatedSwitches = new Set(testedSwitches);
    updatedSwitches.add(profile);
    setTestedSwitches(updatedSwitches);

    if (updatedSwitches.size >= 4) {
      unlockBadge('mech_fan');
    }
  };

  // Helper to unlock badges
  const unlockBadge = useCallback((badgeId: string) => {
    let unlockedTitle: string | null = null;
    setBadges((prev) => {
      const existing = prev.find((b) => b.id === badgeId);
      if (existing && !existing.unlocked) {
        unlockedTitle = existing.title;
        return prev.map((b) =>
          b.id === badgeId
            ? { ...b, unlocked: true, unlockedAt: new Date().toLocaleDateString() }
            : b
        );
      }
      return prev;
    });

    if (unlockedTitle) {
      setNewlyUnlockedBadges((n) => [...n, unlockedTitle!]);
    }
  }, []);

  // Check achievements after typing test completes
  const evaluateBadges = useCallback((res: {
    wpm: number;
    accuracy: number;
    maxStreak: number;
    durationSeconds: TimerOption;
  }) => {
    unlockBadge('first_key');
    if (res.maxStreak >= 10) unlockBadge('streak_10');
    if (res.maxStreak >= 30) unlockBadge('streak_30');
    if (res.wpm >= 20) unlockBadge('speed_20');
    if (res.wpm >= 35) unlockBadge('speed_35');
    if (res.wpm >= 50) unlockBadge('speed_50');
    if (res.accuracy >= 95) unlockBadge('accuracy_95');
    if (res.accuracy === 100) unlockBadge('accuracy_100');
    if (res.durationSeconds === 300) unlockBadge('timer_300');
  }, [unlockBadge]);

  // Handle typing test completion
  const handleTestFinish = (results: {
    wpm: number;
    rawWpm: number;
    accuracy: number;
    correctChars: number;
    incorrectChars: number;
    totalCharsTyped: number;
    maxStreak: number;
    timeRemaining: number;
    durationSeconds: TimerOption;
  }) => {
    setLastResults(results);
    setNewlyUnlockedBadges([]);

    // Evaluate badges
    evaluateBadges({
      wpm: results.wpm,
      accuracy: results.accuracy,
      maxStreak: results.maxStreak,
      durationSeconds: results.durationSeconds,
    });

    // Record high score in Leaderboard if valid
    if (results.wpm > 0) {
      const newEntry: LeaderboardEntry = {
        id: `user_${Date.now()}`,
        playerName: userName,
        avatarId: userAvatar.id,
        wpm: results.wpm,
        accuracy: results.accuracy,
        timerSeconds: results.durationSeconds,
        mode: gameMode,
        categoryTitle: currentLesson.title,
        date: 'Just Now',
        isUser: true,
      };

      setLeaderboard((prev) => [newEntry, ...prev]);
    }

    setIsResultsOpen(true);
  };

  const isArtistic = currentTheme === 'artistic';

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans p-3 md:p-6 ${themeConfig.bgClass}`}>
      <div className="max-w-5xl mx-auto flex flex-col gap-5 pb-12">
        {/* Top Header */}
        <Header
          gameMode={gameMode}
          onSelectGameMode={setGameMode}
          timerOption={timerOption}
          onSelectTimer={setTimerOption}
          category={category}
          onSelectCategory={(cat) => {
            if (cat === category) {
              setCurrentLessonIndex((prev) => (prev + 1) % activeLessons.length);
            } else {
              setCategory(cat);
              setCurrentLessonIndex(0);
            }
          }}
          currentTheme={currentTheme}
          onSelectTheme={setCurrentTheme}
          currentSwitch={currentSwitch}
          onSelectSwitch={handleSwitchChange}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          userAvatar={userAvatar}
          userName={userName}
          onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
          onOpenBadges={() => setIsBadgesOpen(true)}
          onOpenProfile={() => setIsProfileOpen(true)}
          themeCardBg={themeConfig.cardBg}
        />

        {/* Difficulty Selection Bar (Separate from Category) */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-2 py-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`text-xs font-bold mr-1 ${isArtistic ? 'text-[#2D2926]/70' : 'text-slate-400'}`}>
              Difficulty:
            </span>
            {(['All', 'Easy', 'Medium', 'Hard'] as const).map((diff) => {
              const count = diff === 'All'
                ? categoryLessons.length
                : categoryLessons.filter((l) => l.difficulty === diff).length;
              if (count === 0 && diff !== 'All') return null;

              const isSel = difficultyFilter === diff;
              const icon = diff === 'Easy' ? '🟢' : diff === 'Medium' ? '🟡' : diff === 'Hard' ? '🔴' : '✨';

              return (
                <button
                  key={diff}
                  onClick={() => {
                    setDifficultyFilter(diff);
                    setCurrentLessonIndex(0);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSel
                      ? isArtistic
                        ? 'bg-[#FF6B35] text-white border-2 border-[#2D2926] shadow-[2px_2px_0px_0px_#2D2926] font-extrabold'
                        : 'bg-amber-400 text-slate-950 font-extrabold shadow-md'
                      : isArtistic
                        ? 'bg-[#F7F2EE] text-[#2D2926] border-2 border-[#2D2926] hover:bg-[#E8E1DA]'
                        : 'bg-black/20 text-slate-300 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  <span>{icon}</span>
                  <span>{diff}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${
                    isSel
                      ? isArtistic ? 'bg-[#2D2926] text-white' : 'bg-slate-950/30 text-slate-900'
                      : isArtistic ? 'bg-[#E8E1DA] text-[#2D2926]' : 'bg-white/10 text-slate-300'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className={`text-xs font-semibold ${isArtistic ? 'text-[#2D2926]/60' : 'text-slate-400'}`}>
            Showing {activeLessons.length} lesson{activeLessons.length === 1 ? '' : 's'}
          </span>
        </div>

        {/* Lesson Title & Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-2">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{currentLesson.icon}</span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                {activeLessons.length > 1 ? (
                  <select
                    value={currentLessonIndex}
                    onChange={(e) => setCurrentLessonIndex(Number(e.target.value))}
                    className={`text-sm md:text-base font-extrabold px-3 py-1.5 rounded-xl border cursor-pointer focus:outline-none ${
                      isArtistic
                        ? 'bg-[#F7F2EE] text-[#2D2926] border-2 border-[#2D2926]'
                        : 'bg-slate-900 text-amber-300 border border-amber-400/30'
                    }`}
                  >
                    {activeLessons.map((les, idx) => (
                      <option key={les.id} value={idx} className="bg-slate-900 text-white font-medium">
                        {idx + 1}. {les.title}
                      </option>
                    ))}
                  </select>
                ) : (
                  <h2 className="font-extrabold text-base md:text-lg">{currentLesson.title}</h2>
                )}

                <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
                  currentLesson.difficulty === 'Easy'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : currentLesson.difficulty === 'Medium'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}>
                  {currentLesson.difficulty === 'Easy' ? '🟢' : currentLesson.difficulty === 'Medium' ? '🟡' : '🔴'} {currentLesson.difficulty}
                </span>
              </div>
            </div>
          </div>

          {activeLessons.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentLessonIndex((prev) => (prev + 1) % activeLessons.length)}
                className={`px-3 py-1.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isArtistic
                    ? 'bg-[#F7F2EE] hover:bg-[#E8E1DA] text-[#2D2926] border-2 border-[#2D2926] shadow-[2px_2px_0px_0px_#2D2926]'
                    : 'bg-black/20 hover:bg-white/10 text-slate-200 border border-white/10'
                }`}
                title="Go to next lesson in sequence"
              >
                <span>➡️</span> Next ({currentLessonIndex + 1}/{activeLessons.length})
              </button>

              <button
                onClick={() => {
                  setCurrentLessonIndex((prev) => {
                    let next = Math.floor(Math.random() * activeLessons.length);
                    if (next === prev && activeLessons.length > 1) {
                      next = (prev + 1) % activeLessons.length;
                    }
                    return next;
                  });
                }}
                className={`px-3 py-1.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isArtistic
                    ? 'bg-[#F7F2EE] hover:bg-[#E8E1DA] text-[#2D2926] border-2 border-[#2D2926] shadow-[2px_2px_0px_0px_#2D2926]'
                    : 'bg-black/20 hover:bg-white/10 text-slate-200 border border-white/10'
                }`}
                title="Pick a random lesson in this category"
              >
                <span>🔀</span> Random
              </button>
            </div>
          )}
        </div>

        {/* Real-Time WPM & Accuracy Meter Bar */}
        <WpmGauge
          wpm={liveStats.wpm}
          accuracy={liveStats.accuracy}
          streak={liveStats.streak}
          maxStreak={liveStats.maxStreak}
          timeRemaining={liveStats.timeRemaining}
          durationSeconds={timerOption}
          isTimedMode={gameMode === 'timed'}
          themeCardBg={themeConfig.cardBg}
          isArtistic={currentTheme === 'artistic'}
        />

        {/* Primary Interactive Typing Area */}
        <TypingArea
          key={`${currentLesson.id}-${timerOption}-${gameMode}`}
          lesson={currentLesson}
          gameMode={gameMode}
          durationSeconds={timerOption}
          isActive={!isResultsOpen && !isLeaderboardOpen && !isBadgesOpen && !isProfileOpen && !isCertificateOpen}
          onStart={() => unlockBadge('first_key')}
          onFinish={handleTestFinish}
          onStatsUpdate={setLiveStats}
          themeCardBg={themeConfig.cardBg}
          isArtistic={currentTheme === 'artistic'}
        />

        {/* Interactive Visual QWERTY Keyboard */}
        <VisualKeyboard
          activeKey={liveStats.activeKey}
          lastPressedKey={liveStats.lastPressedKey}
          isError={liveStats.isError}
          themeCardBg={themeConfig.cardBg}
          isArtistic={currentTheme === 'artistic'}
        />

        {/* Mechanical Switch Sound Engine Controls */}
        <SoundControls
          currentProfile={currentSwitch}
          isMuted={isMuted}
          onSwitchChange={handleSwitchChange}
          onToggleMute={handleToggleMute}
          themeCardBg={themeConfig.cardBg}
          isArtistic={currentTheme === 'artistic'}
        />
      </div>

      {/* Modals */}
      {lastResults && (
        <ResultsModal
          isOpen={isResultsOpen}
          onClose={() => setIsResultsOpen(false)}
          onRetry={() => {
            setIsResultsOpen(false);
          }}
          onNextLesson={() => {
            setIsResultsOpen(false);
            setCurrentLessonIndex((prev) => (prev + 1) % activeLessons.length);
          }}
          onOpenCertificate={() => {
            setIsResultsOpen(false);
            setIsCertificateOpen(true);
          }}
          stats={lastResults}
          userName={userName}
          userAvatar={userAvatar}
          newBadgesUnlocked={newlyUnlockedBadges}
          themeCardBg={themeConfig.cardBg}
          isArtistic={currentTheme === 'artistic'}
        />
      )}

      <Leaderboard
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        entries={leaderboard}
        currentTimer={timerOption}
        themeCardBg={themeConfig.cardBg}
      />

      <BadgesModal
        isOpen={isBadgesOpen}
        onClose={() => setIsBadgesOpen(false)}
        badges={badges}
        themeCardBg={themeConfig.cardBg}
      />

      {lastResults && (
        <CertificateModal
          isOpen={isCertificateOpen}
          onClose={() => setIsCertificateOpen(false)}
          userName={userName}
          userAvatar={userAvatar}
          stats={lastResults}
        />
      )}

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        currentName={userName}
        currentAvatar={userAvatar}
        onSave={(name, av) => {
          setUserName(name);
          setUserAvatar(av);
        }}
        themeCardBg={themeConfig.cardBg}
      />
    </div>
  );
}
