import React from 'react';
import type { Page, ChunkPage, MainAppMode } from '../types';
import { useProgressStore } from '../store/progressStore';
import { useChunkStore } from '../store/chunkStore';
import { 
  Headphones, 
  BookOpen, 
  Target, 
  Layers, 
  BarChart3, 
  Flame, 
  Zap, 
  Film, 
  Grid 
} from 'lucide-react';

interface NavbarProps {
  appMode: MainAppMode;
  onSelectAppMode: (mode: MainAppMode) => void;
  beatPage: Page;
  onSelectBeatPage: (page: Page) => void;
  chunkPage: ChunkPage;
  onSelectChunkPage: (page: ChunkPage) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  appMode,
  onSelectAppMode,
  beatPage,
  onSelectBeatPage,
  chunkPage,
  onSelectChunkPage,
}) => {
  const { streak, totalXP } = useProgressStore();
  const { getOverallProgressPercent } = useChunkStore();

  const chunkPercent = getOverallProgressPercent();

  // Beat Master用サブナビ
  const beatNavItems: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'ホーム', icon: <Headphones className="w-3.5 h-3.5" /> },
    { id: 'learn', label: '仕組み解説', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'practice', label: 'ビート特訓', icon: <Target className="w-3.5 h-3.5" /> },
    { id: 'library', label: '接着剤40種', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'progress', label: '学習進捗', icon: <BarChart3 className="w-3.5 h-3.5" /> },
  ];

  // Chunk Master用サブナビ
  const chunkNavItems: { id: ChunkPage; label: string; icon: React.ReactNode }[] = [
    { id: 'list', label: 'チャンク一覧', icon: <Grid className="w-3.5 h-3.5" /> },
    { id: 'quiz', label: 'テストモード', icon: <Target className="w-3.5 h-3.5" /> },
    { id: 'cinema', label: '洋画シネマ', icon: <Film className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 pt-[env(safe-area-inset-top)]">
      {/* 最上部：2大メソッド切替タブ（Beat Master ⇄ Chunk Master） */}
      <div className="bg-slate-950/90 border-b border-slate-800/80 px-4 py-1.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-1.5 p-0.5 bg-slate-900 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => onSelectAppMode('beat')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                appMode === 'beat'
                  ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>🥁 Beat Master</span>
              <span className="text-[10px] opacity-80 font-normal">（リズム編）</span>
            </button>

            <button
              onClick={() => onSelectAppMode('chunk')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                appMode === 'chunk'
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>🧩 Chunk Master</span>
              <span className="text-[10px] opacity-80 font-normal">（音の塊編）</span>
            </button>
          </div>

          {/* 右上：統計バッジ */}
          <div className="flex items-center gap-2">
            {appMode === 'beat' ? (
              <>
                <div className="flex items-center gap-1 px-2.5 py-0.8 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 text-xs font-bold">
                  <Flame className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{streak}日連続</span>
                </div>
                <div className="hidden sm:flex items-center gap-1 px-2.5 py-0.8 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-bold">
                  <Zap className="w-3 h-3 fill-indigo-400 text-indigo-400" />
                  <span>{totalXP} XP</span>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-xs font-bold font-mono">
                <span>チャンク習得率: {chunkPercent}%</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* メインナビゲーションバー */}
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* ロゴ */}
        <div 
          onClick={() => {
            if (appMode === 'beat') onSelectBeatPage('home');
            else onSelectChunkPage('list');
          }}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm shadow transition-transform group-hover:scale-105 ${
            appMode === 'beat' 
              ? 'bg-gradient-to-tr from-rose-500 to-indigo-600 text-white' 
              : 'bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white'
          }`}>
            <span>{appMode === 'beat' ? '🥁' : '🧩'}</span>
          </div>
          <div>
            <div className="font-extrabold text-sm md:text-base tracking-tight text-white">
              {appMode === 'beat' ? 'Beat Master' : 'Chunk Master'}
            </div>
          </div>
        </div>

        {/* サブナビゲーション */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-950/60 p-1 rounded-xl border border-slate-800/80">
          {appMode === 'beat'
            ? beatNavItems.map((item) => {
                const isActive = beatPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectBeatPage(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })
            : chunkNavItems.map((item) => {
                const isActive = chunkPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectChunkPage(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
        </nav>
      </div>

      {/* モバイル用ナビゲーションタブ */}
      <div className="flex md:hidden border-t border-slate-800/80 bg-slate-950 px-2 py-1 justify-around">
        {appMode === 'beat'
          ? beatNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectBeatPage(item.id)}
                className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-bold cursor-pointer ${
                  beatPage === item.id ? 'text-rose-400' : 'text-slate-500'
                }`}
              >
                {item.icon}
                <span className="mt-0.5">{item.label}</span>
              </button>
            ))
          : chunkNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectChunkPage(item.id)}
                className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-bold cursor-pointer ${
                  chunkPage === item.id ? 'text-cyan-400' : 'text-slate-500'
                }`}
              >
                {item.icon}
                <span className="mt-0.5">{item.label}</span>
              </button>
            ))}
      </div>
    </header>
  );
};
