import React from 'react';
import type { Sentence, Word } from '../types';
import { Check, X, Sparkles, HelpCircle } from 'lucide-react';

interface InteractiveSentenceProps {
  sentence: Sentence;
  selectedIndices: number[];
  onToggleWord: (index: number) => void;
  isSubmitted: boolean;
  isBlindMode?: boolean; // 耳先行モード（提出前は英文を伏せる）
}

export const InteractiveSentence: React.FC<InteractiveSentenceProps> = ({
  sentence,
  selectedIndices,
  onToggleWord,
  isSubmitted,
  isBlindMode = false,
}) => {
  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
      {/* ブラインドモード時のマスク */}
      {isBlindMode && !isSubmitted && (
        <div className="mb-6 p-6 bg-slate-950/80 border border-indigo-500/30 rounded-xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            耳先行トレーニング
          </div>
          <p className="text-sm text-slate-300 font-medium">
            テキストは見ずに、まず音声を聞いて「高く・長く・はっきり」飛び込んできた単語を頭の中でカウントしてください！
          </p>
          <p className="text-xs text-slate-500 mt-1">
            （準備ができたら下の単語一覧からビートを選択）
          </p>
        </div>
      )}

      {/* 単語タップUI */}
      <div className="flex flex-wrap items-end justify-center gap-2 md:gap-3 py-6 min-h-[140px]">
        {sentence.words.map((word: Word, index: number) => {
          const isSelected = selectedIndices.includes(index);
          const isBeat = word.isBeat;

          let cardStyle = 'bg-slate-800/80 text-slate-200 border-slate-700 hover:border-slate-500';
          let statusBadge = null;

          if (isSubmitted) {
            if (isBeat && isSelected) {
              // 正解（ビートを見事に当てた）
              cardStyle = 'bg-rose-500/20 border-rose-500 text-rose-300 ring-2 ring-rose-500/50 scale-105';
              statusBadge = <Check className="w-3.5 h-3.5 text-rose-400 stroke-[3]" />;
            } else if (isBeat && !isSelected) {
              // 見逃したビート
              cardStyle = 'bg-rose-950/50 border-rose-500/60 text-rose-400 border-dashed';
              statusBadge = <span className="text-[10px] text-rose-400 font-bold">正解ビート</span>;
            } else if (!isBeat && isSelected) {
              // 間違えて接着剤を選んでしまった
              cardStyle = 'bg-slate-800/40 border-red-500/70 text-slate-400 line-through';
              statusBadge = <X className="w-3.5 h-3.5 text-red-400 stroke-[3]" />;
            } else {
              // 正しくスルーできた接着剤
              cardStyle = 'bg-slate-950/50 border-slate-800/80 text-slate-500 scale-90 opacity-70';
            }
          } else if (isSelected) {
            // 選択中の状態
            cardStyle = 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-600/30 scale-105';
          }

          return (
            <div key={index} className="flex flex-col items-center gap-1.5 transition-all">
              <button
                type="button"
                disabled={isSubmitted}
                onClick={() => onToggleWord(index)}
                className={`relative group px-3.5 py-2.5 rounded-xl border font-bold text-base md:text-xl transition-all cursor-pointer active:scale-95 flex items-center gap-1.5 ${cardStyle}`}
              >
                <span>{word.text}</span>
                {statusBadge}

                {/* ビートマーク（提出後にビートだった場合） */}
                {isSubmitted && isBeat && (
                  <span className="absolute -top-2.5 -right-2 px-1.5 py-0.2 bg-rose-500 text-white text-[9px] rounded-full font-black uppercase shadow">
                    BEAT
                  </span>
                )}
              </button>

              {/* 提出後のグルーワード（接着剤）リダクション表示 */}
              {isSubmitted && !isBeat && (
                <div className="flex flex-col items-center">
                  <span className="text-[10px] text-slate-500 font-medium">
                    {word.reduction ? `→ ${word.reduction}` : '接着剤'}
                  </span>
                  <span className="text-[9px] text-slate-600">
                    （聞き流す）
                  </span>
                </div>
              )}

              {/* 提出後のビートワードの高さ表示 */}
              {isSubmitted && isBeat && (
                <div className="flex items-center gap-1 text-[11px] font-bold text-rose-400">
                  <span>🥁 高く・長く</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 日本語訳（提出後またはタップで表示） */}
      {isSubmitted && (
        <div className="mt-6 pt-6 border-t border-slate-800 text-center animate-fade-in">
          <p className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-1">
            日本語の意味
          </p>
          <p className="text-lg md:text-xl text-slate-200 font-medium">
            {sentence.translation}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-slate-950/80 rounded-xl border border-slate-800 text-xs text-slate-400">
            <HelpCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>
              英語ネイティブは <strong className="text-rose-400">赤色（ビート）</strong> だけを繋げて意味を即座に掴んでいます。
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
