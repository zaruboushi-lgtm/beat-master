import React, { useState } from 'react';
import { chunkData } from '../../data/chunks';
import type { ChunkLevel, ChunkPage } from '../../types';
import { ChunkCard } from '../../components/chunk/ChunkCard';
import { ChunkProgressModal } from '../../components/chunk/ChunkProgressModal';
import { useChunkStore } from '../../store/chunkStore';
import { 
  LayoutGrid, 
  List as ListIcon, 
  Search, 
  Target, 
  Film, 
  Sparkles 
} from 'lucide-react';

interface ChunkListProps {
  onNavigateChunkPage: (page: ChunkPage) => void;
}

export const ChunkList: React.FC<ChunkListProps> = ({ onNavigateChunkPage }) => {
  const { 
    viewMode, 
    setViewMode, 
    filterLevel, 
    setFilterLevel, 
    getOverallProgressPercent 
  } = useChunkStore();

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const overallPercent = getOverallProgressPercent();

  // フィルタリング
  const filteredChunks = chunkData.filter((c) => {
    const matchesLevel = filterLevel === 0 || c.level === filterLevel;
    const matchesSearch =
      c.chunk.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.meaning.includes(searchTerm) ||
      c.katakana.includes(searchTerm);
    return matchesLevel && matchesSearch;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      {/* ヒーローバナー */}
      <div className="bg-gradient-to-br from-cyan-950/60 via-slate-900 to-slate-950 border border-cyan-500/30 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>短期記憶の限界（7個）を突破する「塊リスニング」</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white">
              Chunk Master <span className="text-cyan-400 text-2xl md:text-3xl font-bold">（チャンクマスター）</span>
            </h1>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
              洋画のセリフの約9割は中学英語。聞き取れない原因は「単語力」ではなく「塊の音データの欠如」です。
              頻出チャンクを1つの塊として脳にインストールし、字幕なしで洋画を楽しみましょう！
            </p>
          </div>

          {/* 右上：円形進捗ゲージ（動画画面のUIそのまま） */}
          <div 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-3 bg-slate-900/90 border border-cyan-500/40 p-3.5 rounded-2xl cursor-pointer hover:border-cyan-400 hover:scale-105 transition-all shadow-lg flex-shrink-0"
            title="クリックで詳細進捗を開く"
          >
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-cyan-400"
                  strokeDasharray={`${overallPercent}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute font-mono font-bold text-xs text-white">
                {overallPercent}%
              </span>
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">進捗状況</div>
              <div className="text-xs font-bold text-cyan-300">タップで詳細 →</div>
            </div>
          </div>
        </div>

        {/* クイックアクション導線 */}
        <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-slate-800/80">
          <button
            onClick={() => onNavigateChunkPage('quiz')}
            className="px-5 py-2.5 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white rounded-xl text-xs font-black shadow-lg shadow-cyan-600/25 flex items-center gap-2 cursor-pointer active:scale-95 transition-all"
          >
            <Target className="w-4 h-4" />
            <span>テストモード（4択・タイピング・発音）</span>
          </button>

          <button
            onClick={() => onNavigateChunkPage('cinema')}
            className="px-5 py-2.5 bg-slate-800/90 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer active:scale-95 transition-all"
          >
            <Film className="w-4 h-4 text-cyan-400" />
            <span>洋画シネマモード (D&apos;s PREMIUM) 🎬</span>
          </button>
        </div>
      </div>

      {/* 検索 & フィルターバー */}
      <div className="space-y-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* 検索入力 */}
          <div className="relative w-full sm:max-w-md">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="チャンクを検索（例: leave it up to them, cut him off...）"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs md:text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* 表示形式切替（グリッド ⇄ リスト） */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 self-end sm:self-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'grid' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
              title="グリッド表示"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'list' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
              title="リスト表示"
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* レベルピルタブ（動画のUI完全再現） */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <button
            onClick={() => setFilterLevel(0)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              filterLevel === 0
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                : 'bg-slate-950 text-slate-400 hover:text-slate-200'
            }`}
          >
            All ({chunkData.length})
          </button>

          {([1, 2, 3, 4, 5] as ChunkLevel[]).map((lvl) => {
            const isSelected = filterLevel === lvl;
            const count = chunkData.filter((c) => c.level === lvl).length;
            return (
              <button
                key={lvl}
                onClick={() => setFilterLevel(lvl)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200'
                }`}
              >
                Lv.{lvl} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* チャンクカードリスト */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : 'space-y-3'}>
        {filteredChunks.map((chunk) => (
          <ChunkCard
            key={chunk.id}
            chunk={chunk}
            viewMode={viewMode}
          />
        ))}
      </div>

      {/* 進捗モーダル */}
      <ChunkProgressModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
