import React, { useState } from 'react';
import { glueWords, categoryLabels } from '../data/glueWords';
import type { GlueCategory, GlueWord } from '../types';
import { audioManager } from '../utils/audio';
import { Search, Volume2, Sparkles, Info } from 'lucide-react';

export const Library: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<GlueCategory | 'all'>('all');
  const [playingWord, setPlayingWord] = useState<string | null>(null);

  // フィルタリング
  const filteredWords = glueWords.filter((item) => {
    const matchesSearch =
      item.written.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.spoken.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.katakana.includes(searchTerm) ||
      item.example.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // 音声再生
  const handlePlayExample = async (item: GlueWord) => {
    setPlayingWord(item.written);
    await audioManager.speak(item.exampleReduced, { rate: 0.95 });
    setPlayingWord(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* ヘッダー */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-full text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>英語の隙間にねじ込まれる「約40の接着剤」完全網羅</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white">
          接着剤（グルーワード）ライブラリ
        </h1>
        <p className="text-slate-400 text-sm md:text-base leading-relaxed">
          ネイティブがビートを守るために超高速で潰して発音する音の正体です。
          意味の核ではないため「聞き取れなくて当たり前」であり、「形を知っておくだけ」で脳のパニックが完全に消えます。
        </p>
      </div>

      {/* 検索 & フィルター */}
      <div className="space-y-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="接着剤を検索（例: gonna, want to, was, to, 助動詞...）"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* カテゴリピル */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-950 text-slate-400 hover:text-slate-200'
            }`}
          >
            すべて ({glueWords.length})
          </button>

          {Object.entries(categoryLabels).map(([key, label]) => {
            const count = glueWords.filter((w) => w.category === key).length;
            const isSelected = selectedCategory === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedCategory(key as GlueCategory)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200'
                }`}
              >
                {label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* 接着剤カードグリッド */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredWords.map((item, index) => {
          const isPlaying = playingWord === item.written;
          return (
            <div
              key={index}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4 shadow-lg group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                    {categoryLabels[item.category]}
                  </span>
                  <button
                    onClick={() => handlePlayExample(item)}
                    className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                      isPlaying
                        ? 'bg-rose-500 border-rose-400 text-white animate-pulse'
                        : 'bg-slate-800 hover:bg-indigo-600 border-slate-700 text-indigo-300 hover:text-white'
                    }`}
                    title="例文の発音を再生"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-black text-white">
                      {item.written}
                    </span>
                    <span className="text-sm font-mono text-rose-400 font-bold">
                      → {item.spoken}
                    </span>
                  </div>
                  <div className="text-xs text-amber-300 font-bold">
                    発音目安: {item.katakana}
                  </div>
                </div>
              </div>

              {/* 例文 */}
              <div className="pt-3 border-t border-slate-800/80 space-y-1">
                <p className="text-xs font-mono text-slate-300">
                  {item.exampleReduced}
                </p>
                <p className="text-[11px] text-slate-500">
                  （原本: {item.example}）
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* フッター豆知識 */}
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
        <span>
          <strong>ワンポイント：</strong> これらの接着剤は文字通りの発音ではなく「曖昧母音（シュワ /ə/）」や前後の子音との融合（同化）によって極限まで圧縮されます。無理に聞き取ろうとせず、前後のビート単語に集中しましょう！
        </span>
      </div>
    </div>
  );
};
