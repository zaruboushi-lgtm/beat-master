import React from 'react';
import { useProgressStore } from '../store/progressStore';
import type { Level } from '../types';
import { 
  BarChart3, 
  Flame, 
  Zap, 
  Award, 
  RotateCcw, 
  Trophy 
} from 'lucide-react';

export const Progress: React.FC = () => {
  const { 
    levelProgress, 
    streak, 
    totalXP, 
    achievements, 
    resetProgress 
  } = useProgressStore();

  const levelNames: Record<Level, string> = {
    1: 'Level 1: 2ビート基礎（口先行）',
    2: 'Level 2: 3ビート展開（口先行）',
    3: 'Level 3: 3ビート実践（耳先行）',
    4: 'Level 4: 4ビート ラスボス（耳先行）',
  };

  const handleReset = () => {
    if (window.confirm('学習記録をリセットしますか？')) {
      resetProgress();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* ヘッダー */}
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-white">学習進捗と実績</h1>
        <p className="text-slate-400 text-sm">
          あなたの耳のOSがどれだけアップデートされたかを可視化しています。
        </p>
      </div>

      {/* サマリーカード */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Flame className="w-6 h-6 fill-amber-400 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">連続学習</div>
            <div className="text-2xl font-black text-white">{streak} 日間</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Zap className="w-6 h-6 fill-indigo-400" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">獲得 XP</div>
            <div className="text-2xl font-black text-white">{totalXP} XP</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">解除した実績</div>
            <div className="text-2xl font-black text-white">
              {achievements.filter((a) => a.unlocked).length} / {achievements.length}
            </div>
          </div>
        </div>
      </div>

      {/* レベル別達成率 */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <h3 className="font-bold text-lg text-white flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-indigo-400" />
          <span>各レベルのクリア状況</span>
        </h3>

        <div className="space-y-5">
          {([1, 2, 3, 4] as Level[]).map((lvl) => {
            const progress = levelProgress[lvl];
            const percent = Math.min(100, Math.round((progress.completed / 15) * 100));
            const accuracy = progress.attempts > 0 
              ? Math.round((progress.correctAnswers / progress.attempts) * 100) 
              : 0;

            return (
              <div key={lvl} className="space-y-2">
                <div className="flex justify-between items-center text-xs md:text-sm">
                  <span className="font-bold text-slate-200">
                    {levelNames[lvl]}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 text-xs">
                      正解率: <strong className="text-indigo-400 font-mono">{accuracy}%</strong>
                    </span>
                    <span className="font-bold text-slate-200 font-mono">
                      {progress.completed} / 15 問完了
                    </span>
                  </div>
                </div>

                <div className="h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-rose-500 to-indigo-500 rounded-full transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 実績バッジ一覧 */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="font-bold text-lg text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span>実績バッジ</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`p-4 rounded-xl border flex items-center gap-3 transition-all ${
                ach.unlocked
                  ? 'bg-slate-950/80 border-amber-500/40 text-slate-200 shadow-md shadow-amber-500/5'
                  : 'bg-slate-950/40 border-slate-800/60 text-slate-500 opacity-60'
              }`}
            >
              <div className="text-3xl">{ach.icon}</div>
              <div>
                <h4 className="font-bold text-sm text-white">{ach.title}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{ach.description}</p>
                {ach.unlocked && (
                  <span className="inline-block mt-1 text-[10px] font-bold text-amber-400">
                    ✓ 解除済み
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* データ初期化 */}
      <div className="pt-4 flex justify-end">
        <button
          onClick={handleReset}
          className="text-xs text-slate-500 hover:text-rose-400 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>学習履歴をリセット</span>
        </button>
      </div>
    </div>
  );
};
