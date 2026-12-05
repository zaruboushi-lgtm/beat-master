import { create } from 'zustand';
import type { ChunkLevel } from '../types';
import { chunkData } from '../data/chunks';

interface ChunkProgressState {
  masteredChunkIds: string[];
  viewMode: 'grid' | 'list';
  filterLevel: ChunkLevel | 0; // 0 = All
  quizScore: { correct: number; total: number };
  
  // アクション
  toggleMastered: (id: string) => void;
  markAsMastered: (id: string) => void;
  setViewMode: (mode: 'grid' | 'list') => void;
  setFilterLevel: (level: ChunkLevel | 0) => void;
  recordQuizResult: (correctCount: number, totalCount: number) => void;
  resetProgress: () => void;
  
  // 計算ゲッター
  getOverallProgressPercent: () => number;
  getLevelProgressPercent: (level: ChunkLevel) => { mastered: number; total: number; percent: number };
}

const STORAGE_KEY = 'chunk-master-progress-v1';

const loadFromStorage = (): { masteredChunkIds?: string[]; viewMode?: 'grid' | 'list' } => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
};

const saveToStorage = (masteredChunkIds: string[], viewMode: 'grid' | 'list') => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ masteredChunkIds, viewMode }));
  } catch {
    // ignore
  }
};

const saved = loadFromStorage();

export const useChunkStore = create<ChunkProgressState>((set, get) => ({
  masteredChunkIds: saved.masteredChunkIds ?? ['c1-01', 'c1-02'], // 初期例
  viewMode: saved.viewMode ?? 'grid',
  filterLevel: 0,
  quizScore: { correct: 0, total: 0 },

  toggleMastered: (id: string) => {
    set((state) => {
      const exists = state.masteredChunkIds.includes(id);
      const updated = exists
        ? state.masteredChunkIds.filter((item) => item !== id)
        : [...state.masteredChunkIds, id];
      saveToStorage(updated, state.viewMode);
      return { masteredChunkIds: updated };
    });
  },

  markAsMastered: (id: string) => {
    set((state) => {
      if (state.masteredChunkIds.includes(id)) return state;
      const updated = [...state.masteredChunkIds, id];
      saveToStorage(updated, state.viewMode);
      return { masteredChunkIds: updated };
    });
  },

  setViewMode: (mode) => {
    set({ viewMode: mode });
    saveToStorage(get().masteredChunkIds, mode);
  },

  setFilterLevel: (level) => {
    set({ filterLevel: level });
  },

  recordQuizResult: (correct, total) => {
    set((state) => ({
      quizScore: {
        correct: state.quizScore.correct + correct,
        total: state.quizScore.total + total,
      },
    }));
  },

  resetProgress: () => {
    set({
      masteredChunkIds: [],
      quizScore: { correct: 0, total: 0 },
    });
    localStorage.removeItem(STORAGE_KEY);
  },

  getOverallProgressPercent: () => {
    const total = chunkData.length;
    if (total === 0) return 0;
    const mastered = get().masteredChunkIds.length;
    return Math.min(100, Math.round((mastered / total) * 100));
  },

  getLevelProgressPercent: (level: ChunkLevel) => {
    const chunksInLevel = chunkData.filter((c) => c.level === level);
    const total = chunksInLevel.length;
    if (total === 0) return { mastered: 0, total: 0, percent: 0 };
    const mastered = chunksInLevel.filter((c) => get().masteredChunkIds.includes(c.id)).length;
    const percent = Math.round((mastered / total) * 100);
    return { mastered, total, percent };
  },
}));
