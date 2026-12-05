import { create } from 'zustand';
import type { Level, LevelProgress, Achievement } from '../types';

interface ProgressState {
  levelProgress: Record<Level, LevelProgress>;
  streak: number;
  lastPlayedDate: string | null;
  totalXP: number;
  achievements: Achievement[];

  // アクション
  recordAnswer: (level: Level, correct: boolean) => void;
  updateStreak: () => void;
  addXP: (amount: number) => void;
  unlockAchievement: (id: string) => void;
  resetProgress: () => void;
}

const defaultLevelProgress = (): LevelProgress => ({
  completed: 0,
  total: 15,
  correctAnswers: 0,
  attempts: 0,
});

const initialAchievements: Achievement[] = [
  {
    id: 'first-beat',
    title: '初ビート！',
    description: '初めてビートを正解した',
    icon: '🥁',
    unlocked: false,
  },
  {
    id: 'level1-clear',
    title: 'Level 1 突破',
    description: '2ビートの感覚をマスター',
    icon: '⭐',
    unlocked: false,
  },
  {
    id: 'level2-clear',
    title: 'Level 2 突破',
    description: '3ビート（口先行）をクリア',
    icon: '🌟',
    unlocked: false,
  },
  {
    id: 'level3-clear',
    title: 'Level 3 突破',
    description: '3ビート（耳先行）をクリア',
    icon: '🎯',
    unlocked: false,
  },
  {
    id: 'boss-clear',
    title: 'ラスボス討伐！',
    description: 'Level 4（4ビート長文）を完全攻略',
    icon: '👑',
    unlocked: false,
  },
  {
    id: 'glue-master',
    title: '接着剤マスター',
    description: '接着剤ライブラリを学習した',
    icon: '🧪',
    unlocked: false,
  },
  {
    id: 'streak-3',
    title: '3日連続トレーニング',
    description: '毎日コツコツ耳のOSを書き換え中',
    icon: '🔥',
    unlocked: false,
  },
];

const STORAGE_KEY = 'beat-master-progress-v1';

const loadFromStorage = (): Partial<ProgressState> => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

const saveToStorage = (state: ProgressState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      levelProgress: state.levelProgress,
      streak: state.streak,
      lastPlayedDate: state.lastPlayedDate,
      totalXP: state.totalXP,
      achievements: state.achievements,
    }));
  } catch {
    // ignore
  }
};

const savedData = loadFromStorage();

export const useProgressStore = create<ProgressState>((set, get) => ({
  levelProgress: savedData.levelProgress ?? {
    1: defaultLevelProgress(),
    2: defaultLevelProgress(),
    3: defaultLevelProgress(),
    4: defaultLevelProgress(),
  },
  streak: savedData.streak ?? 1,
  lastPlayedDate: savedData.lastPlayedDate ?? null,
  totalXP: savedData.totalXP ?? 0,
  achievements: savedData.achievements ?? initialAchievements,

  recordAnswer: (level, correct) => {
    set((state) => {
      const currentLevelData = state.levelProgress[level] || defaultLevelProgress();
      const newAttempts = currentLevelData.attempts + 1;
      const newCorrect = correct ? currentLevelData.correctAnswers + 1 : currentLevelData.correctAnswers;
      const newCompleted = Math.min(currentLevelData.total, currentLevelData.completed + (correct ? 1 : 0));

      const updated: ProgressState = {
        ...state,
        levelProgress: {
          ...state.levelProgress,
          [level]: {
            ...currentLevelData,
            attempts: newAttempts,
            correctAnswers: newCorrect,
            completed: newCompleted,
            lastPlayed: new Date().toISOString(),
          },
        },
      };

      saveToStorage(updated);
      return updated;
    });

    if (correct) {
      get().unlockAchievement('first-beat');
      get().addXP(15);

      const lvl = get().levelProgress[level];
      if (lvl.completed >= 5) {
        if (level === 1) get().unlockAchievement('level1-clear');
        if (level === 2) get().unlockAchievement('level2-clear');
        if (level === 3) get().unlockAchievement('level3-clear');
        if (level === 4) get().unlockAchievement('boss-clear');
      }
    } else {
      get().addXP(3);
    }

    get().updateStreak();
  },

  updateStreak: () => {
    set((state) => {
      const today = new Date().toDateString();
      const last = state.lastPlayedDate;
      let newStreak = state.streak;

      if (!last) {
        newStreak = 1;
      } else if (last !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        newStreak = (last === yesterday.toDateString()) ? state.streak + 1 : 1;
      }

      const updated = { ...state, streak: newStreak, lastPlayedDate: today };
      saveToStorage(updated as ProgressState);
      return updated;
    });

    if (get().streak >= 3) {
      get().unlockAchievement('streak-3');
    }
  },

  addXP: (amount) => {
    set((state) => {
      const updated = { ...state, totalXP: state.totalXP + amount };
      saveToStorage(updated as ProgressState);
      return updated;
    });
  },

  unlockAchievement: (id) => {
    set((state) => {
      const updated = {
        ...state,
        achievements: state.achievements.map((a) =>
          a.id === id && !a.unlocked
            ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() }
            : a
        ),
      };
      saveToStorage(updated as ProgressState);
      return updated;
    });
  },

  resetProgress: () => {
    const resetState: Partial<ProgressState> = {
      levelProgress: {
        1: defaultLevelProgress(),
        2: defaultLevelProgress(),
        3: defaultLevelProgress(),
        4: defaultLevelProgress(),
      },
      streak: 1,
      lastPlayedDate: null,
      totalXP: 0,
      achievements: initialAchievements,
    };
    set(resetState as ProgressState);
    localStorage.removeItem(STORAGE_KEY);
  },
}));
