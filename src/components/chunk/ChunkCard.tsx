import React, { useState } from 'react';
import type { ChunkItem } from '../../types';
import { audioManager } from '../../utils/audio';
import { Play, Volume2, CheckCircle2, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { useChunkStore } from '../../store/chunkStore';

interface ChunkCardProps {
  chunk: ChunkItem;
  viewMode: 'grid' | 'list';
}

const levelColors: Record<number, { bg: string; text: string; border: string }> = {
  1: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  2: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/30' },
  3: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
  4: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30' },
  5: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30' },
};

export const ChunkCard: React.FC<ChunkCardProps> = ({ chunk, viewMode }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const { masteredChunkIds, toggleMastered } = useChunkStore();

  const isMastered = masteredChunkIds.includes(chunk.id);
  const color = levelColors[chunk.level] || levelColors[1];

  const handlePlayChunk = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      audioManager.stop();
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    audioManager.playBeatClick(800, 0.05);
    await audioManager.speak(chunk.chunk, {
      rate: 0.95,
      applyNaturalReductions: true,
      onEnd: () => setIsPlaying(false),
    });
  };

  const handlePlayExample = async (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    audioManager.playBeatClick(750, 0.04);
    await audioManager.speak(text, {
      rate: 0.95,
      applyNaturalReductions: true,
    });
  };

  // リスト表示の場合
  if (viewMode === 'list') {
    return (
      <div
        onClick={() => setIsExpanded((prev) => !prev)}
        className={`bg-slate-900/90 border rounded-2xl p-4 transition-all duration-200 cursor-pointer hover:border-slate-700 shadow-md ${
          isMastered ? 'border-indigo-500/30 bg-slate-900/60' : 'border-slate-800'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase border ${color.bg} ${color.text} ${color.border}`}>
              Lv.{chunk.level}
            </span>
            <div>
              <div className="text-lg font-bold text-white flex items-center gap-2">
                <span>{chunk.chunk}</span>
                <span className="text-xs font-mono text-slate-400 font-normal">
                  {chunk.phonetic}
                </span>
              </div>
              <div className="text-xs text-slate-400 font-medium">
                {chunk.meaning}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePlayChunk}
              className="p-2.5 rounded-full bg-cyan-600 hover:bg-cyan-500 active:scale-95 text-white transition-all shadow-md cursor-pointer"
              title="発音を聴く"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleMastered(chunk.id);
              }}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isMastered
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                  : 'bg-slate-950/60 border-slate-800 text-slate-600 hover:text-slate-400'
              }`}
              title={isMastered ? '習得済み' : '未習得'}
            >
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 展開エリア */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-3 animate-fade-in text-xs">
            <div className="flex items-start gap-2 text-cyan-300 bg-cyan-950/30 p-2.5 rounded-xl border border-cyan-500/20">
              <Sparkles className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-cyan-400" />
              <span><strong>音声変化の急所：</strong> {chunk.soundPoint}</span>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">洋画頻出例文</div>
              {chunk.examples.map((ex, i) => (
                <div key={i} className="flex items-start justify-between gap-2 p-2 bg-slate-950/60 rounded-lg">
                  <div>
                    <div className="text-slate-200 font-medium font-mono">{ex.en}</div>
                    <div className="text-slate-400 text-[11px]">{ex.ja}</div>
                  </div>
                  <button
                    onClick={(e) => handlePlayExample(e, ex.en)}
                    className="p-1 rounded text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // グリッド（2列）表示の場合（動画のメイン画面そのまま）
  return (
    <div
      onClick={() => setIsExpanded((prev) => !prev)}
      className={`bg-slate-900/90 border rounded-2xl p-5 transition-all duration-200 cursor-pointer hover:border-slate-700 shadow-xl flex flex-col justify-between group ${
        isMastered ? 'border-cyan-500/30 bg-slate-900/70' : 'border-slate-800'
      }`}
    >
      <div>
        {/* 上部バッジ & マスター切替 */}
        <div className="flex items-center justify-between mb-3">
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${color.bg} ${color.text} ${color.border}`}>
            Lv.{chunk.level}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleMastered(chunk.id);
            }}
            className={`flex items-center gap-1 px-2 py-0.8 rounded-lg text-[10px] font-bold border transition-all cursor-pointer ${
              isMastered
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                : 'bg-slate-950/60 border-slate-800 text-slate-500 hover:text-slate-300'
            }`}
          >
            <CheckCircle2 className="w-3 h-3" />
            <span>{isMastered ? '習得' : '未収'}</span>
          </button>
        </div>

        {/* チャンク表記 */}
        <div className="space-y-1 mb-3">
          <h3 className="text-xl font-black text-white group-hover:text-cyan-300 transition-colors">
            {chunk.chunk}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400">
              {chunk.phonetic}
            </span>
            <span className="text-[11px] font-bold text-amber-300/90">
              {chunk.katakana}
            </span>
          </div>
          <p className="text-xs text-slate-300 font-medium pt-1">
            {chunk.meaning}
          </p>
        </div>
      </div>

      {/* 下部アクション */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
        <button
          onClick={handlePlayChunk}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 active:scale-95 text-white text-xs font-bold transition-all shadow-md shadow-cyan-600/20 cursor-pointer"
        >
          <Play className="w-3 h-3 fill-white" />
          <span>発音</span>
        </button>

        <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
          <span>{isExpanded ? '閉じる' : '例文・解説'}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </div>
      </div>

      {/* 展開エリア */}
      {isExpanded && (
        <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-3 animate-fade-in text-xs">
          <div className="p-2.5 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-cyan-300">
            <strong>音声変化：</strong> {chunk.soundPoint}
          </div>

          <div className="space-y-1.5">
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">洋画頻出例文</div>
            {chunk.examples.map((ex, i) => (
              <div key={i} className="p-2 bg-slate-950/80 rounded-xl space-y-0.5 relative group/ex">
                <div className="flex justify-between items-start gap-2">
                  <div className="text-slate-200 font-mono text-xs">{ex.en}</div>
                  <button
                    onClick={(e) => handlePlayExample(e, ex.en)}
                    className="p-1 rounded text-slate-500 hover:text-cyan-400 transition-colors"
                  >
                    <Volume2 className="w-3 h-3" />
                  </button>
                </div>
                <div className="text-slate-400 text-[10px]">{ex.ja}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
