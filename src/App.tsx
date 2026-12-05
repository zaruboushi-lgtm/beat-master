import { useState } from 'react';
import type { Page, Level, ChunkPage, MainAppMode } from './types';
import { Navbar } from './components/Navbar';

// Beat Master 画面
import { Home } from './pages/Home';
import { Learn } from './pages/Learn';
import { Practice } from './pages/Practice';
import { Library } from './pages/Library';
import { Progress } from './pages/Progress';

// Chunk Master 画面
import { ChunkList } from './pages/chunk/ChunkList';
import { ChunkQuiz } from './pages/chunk/ChunkQuiz';
import { CinemaMode } from './pages/chunk/CinemaMode';

export function App() {
  const [appMode, setAppMode] = useState<MainAppMode>('beat');
  const [beatPage, setBeatPage] = useState<Page>('home');
  const [chunkPage, setChunkPage] = useState<ChunkPage>('list');
  const [selectedPracticeLevel, setSelectedPracticeLevel] = useState<Level>(1);

  const handleSelectBeatLevel = (level: Level) => {
    setSelectedPracticeLevel(level);
    setBeatPage('practice');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-white">
      {/* 統合ナビゲーションバー */}
      <Navbar
        appMode={appMode}
        onSelectAppMode={setAppMode}
        beatPage={beatPage}
        onSelectBeatPage={setBeatPage}
        chunkPage={chunkPage}
        onSelectChunkPage={setChunkPage}
      />

      {/* メインコンテンツエリア */}
      <main className="flex-1 pb-16">
        {appMode === 'beat' ? (
          <>
            {beatPage === 'home' && (
              <Home 
                onNavigate={setBeatPage} 
                onSelectLevel={handleSelectBeatLevel} 
              />
            )}
            {beatPage === 'learn' && (
              <Learn 
                onNavigate={setBeatPage} 
                onSelectLevel={handleSelectBeatLevel} 
              />
            )}
            {beatPage === 'practice' && (
              <Practice initialLevel={selectedPracticeLevel} />
            )}
            {beatPage === 'library' && <Library />}
            {beatPage === 'progress' && <Progress />}
          </>
        ) : (
          <>
            {chunkPage === 'list' && (
              <ChunkList onNavigateChunkPage={setChunkPage} />
            )}
            {chunkPage === 'quiz' && <ChunkQuiz />}
            {chunkPage === 'cinema' && <CinemaMode />}
          </>
        )}
      </main>

      {/* フッター */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-500">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Beat Master & Chunk Master — 英語リスニング完全攻略プラットフォーム</span>
          <span>Stress-Timing (リズム) × Chunks (音の塊)</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
