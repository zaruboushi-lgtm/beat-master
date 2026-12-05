import React from 'react';
import { useChunkStore } from '../../store/chunkStore';
import type { ChunkLevel } from '../../types';
import { X, Award, RotateCcw } from 'lucide-react';

interface ChunkProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChunkProgressModal: React.FC<ChunkProgressModalProps> = ({ isOpen, onClose }) => {
  const { 
    getOverallProgressPercent, 
    getLevelProgressPercent, 
    resetProgress 
  } = useChunkStore();

  if (!isOpen) return null;

  const overallPercent = getOverallProgressPercent();

  const levelInfo: { level: ChunkLevel; name: string; barColor: string }[] = [
    { level: 1, name: 'Lv.1: 超基本・日常会話の骨格', barColor: 'bg-emerald-500' },
    { level: 2, name: 'Lv.2: 洋画頻出・日常会話の定番', barColor: 'bg-cyan-500' },
    { level: 3, name: 'Lv.3: 洋画の主役チャンク', barColor: 'bg-amber-500' },
    { level: 4, name: 'Lv.4: 洋画・ドラマのキー表現', barColor: 'bg-purple-500' },
    { level: 5, name: 'Lv.5: 長尺フレーズ・プロ表現', barColor: 'bg-rose-500' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div 
        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 閉じるボタン */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* ヘッダー */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">チャンク習得進捗</h3>
            <p className="text-xs text-slate-400">音の塊データベースの完成度</p>
          </div>
        </div>

        {/* 総合サークルゲージ */}
        <div className="flex items-center justify-center py-2">
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-cyan-400 transition-all duration-1000 ease-out"
                strokeDasharray={`${overallPercent}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-2xl font-black text-white">{overallPercent}%</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Mastered</span>
            </div>
          </div>
        </div>

        {/* レベル別バー */}
        <div className="space-y-3.5">
          {levelInfo.map((item) => {
            const data = getLevelProgressPercent(item.level);
            return (
              <div key={item.level} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-300">{item.name}</span>
                  <span className="font-mono text-slate-400 font-bold">
                    {data.mastered} / {data.total} ({data.percent}%)
                  </span>
                </div>
                <div className="h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full ${item.barColor} transition-all duration-500 rounded-full`}
                    style={{ width: `${data.percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* リセット */}
        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
          <button
            onClick={() => {
              if (window.confirm('チャンクの進捗をリセットしますか？')) {
                resetProgress();
              }
            }}
            className="text-[11px] text-slate-500 hover:text-rose-400 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>進捗を初期化</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
};
