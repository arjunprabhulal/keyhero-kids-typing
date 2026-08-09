export type SwitchProfile = 'thocky_yellow' | 'clicky_blue' | 'linear_red' | 'tactile_brown' | 'bubble_pop';

export type GameMode = 'timed' | 'practice';

export type TimerOption = 60 | 120 | 180 | 300; // 1, 2, 3, 5 minutes

export type LessonCategory = 'home_row' | 'top_row' | 'bottom_row' | 'jokes' | 'animals' | 'space_stories' | 'math_code';

export interface Lesson {
  id: string;
  title: string;
  category: LessonCategory;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  text: string;
  icon: string;
}

export interface Avatar {
  id: string;
  name: string;
  emoji: string;
  color: string;
  bgGradient: string;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  avatarId: string;
  wpm: number;
  accuracy: number;
  timerSeconds: TimerOption;
  mode: GameMode;
  categoryTitle?: string;
  date: string;
  isUser?: boolean;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirement: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface TypingStats {
  wpm: number;
  rawWpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalCharsTyped: number;
  streak: number;
  maxStreak: number;
  timeRemaining: number;
  durationSeconds: number;
}

export type ThemeId = 'artistic' | 'cosmic' | 'candy' | 'jungle' | 'cyber';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  shortName: string;
  isLight: boolean;
  bgClass: string;
  cardBg: string;
  accentColor: string;
  textColor: string;
  borderClass: string;
  keyboardBg: string;
}
