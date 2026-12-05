import React, { useState, useEffect } from 'react';
import type { Level } from '../types';
import { getSentencesByLevel, getSentenceText, getBeatWords } from '../data/sentences';
import { useProgressStore } from '../store/progressStore';
import { audioManager } from '../utils/audio';
import { InteractiveSentence } from '../components/InteractiveSentence';
import { AudioControls } from '../components/AudioControls';
import { BeatTapper } from '../components/BeatTapper';
import confetti from 'canvas-confetti';
import { 
  ArrowRight, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  EyeOff 
} from 'lucide-react';

interface PracticeProps {
  initialLevel?: Level;
}

export const Practice: React.FC<PracticeProps> = ({ initialLevel = 1 }) => {
  const [currentLevel, setCurrentLevel] = useState<Level>(initialLevel);
  const [sentenceIndex, setSentenceIndex] = useState<number>(0);
  const [selectedWordIndices, setSelectedWordIndices] = useState<number[]>([]);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isBlindMode, setIsBlindMode] = useState<boolean>(initialLevel >= 3);

  const { recordAnswer, levelProgress } = useProgressStore();

  const sentences = getSentencesByLevel(currentLevel);
  const currentSentence = sentences[sentenceIndex] || sentences[0];
  const fullText = getSentenceText(currentSentence);
  const beatWords = getBeatWords(currentSentence);

  // レベル変更時にリセット
  useEffect(() => {
    setSentenceIndex(0);
    setSelectedWordIndices([]);
    setIsSubmitted(false);
    setIsCorrect(null);
    setIsBlindMode(currentLevel >= 3);
  }, [currentLevel]);

  // 単語タップトグル
  const handleToggleWord = (index: number) => {
    if (isSubmitted) return;
    audioManager.playBeatClick(750, 0.04);
    setSelectedWordIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  // 回答判定
  const handleSubmit = () => {
    if (isSubmitted) return;

    // 正解のビート単語インデックス
    const correctBeatIndices = currentSentence.words
      .map((w, idx) => (w.isBeat ? idx : -1))
      .filter((idx) => idx !== -1);

    // 完全一致判定
    const isAllCorrect =
      selectedWordIndices.length === correctBeatIndices.length &&
      correctBeatIndices.every((idx) => selectedWordIndices.includes(idx));

    setIsCorrect(isAllCorrect);
    setIsSubmitted(true);
    recordAnswer(currentLevel, isAllCorrect);

    if (isAllCorrect) {
      audioManager.playSuccessSound();
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
      });
    } else {
      audioManager.playMistakeSound();
    }
  };

  // 次の問題へ
  const handleNext = () => {
    if (sentenceIndex + 1 < sentences.length) {
      setSentenceIndex((prev) => prev + 1);
    } else {
      setSentenceIndex(0);
    }
    setSelectedWordIndices([]);
    setIsSubmitted(false);
    setIsCorrect(null);
  };

  // リトライ
  const handleRetry = () => {
    setSelectedWordIndices([]);
    setIsSubmitted(false);
    setIsCorrect(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* レベル選択タブ */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 p-2 rounded-2xl border border-slate-800">
        <div className="flex flex-wrap items-center gap-1.5">
          {([1, 2, 3, 4] as Level[]).map((lvl) => {
            const isActive = currentLevel === lvl;
            const progress = levelProgress[lvl];
            return (
              <button
                key={lvl}
                onClick={() => setCurrentLevel(lvl)}
                className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <span>
                  {lvl === 4 ? '🔥 ラスボス(4B)' : `Lvl ${lvl} (${lvl + 1}B)`}
                </span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-950/60 font-mono">
                  {progress.completed}/{sentences.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* 耳先行（ブラインド）トグル */}
        <button
          onClick={() => setIsBlindMode((prev) => !prev)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
            isBlindMode
              ? 'bg-rose-500/20 border-rose-500/50 text-rose-300'
              : 'bg-slate-800/80 border-slate-700 text-slate-400'
          }`}
        >
          {isBlindMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{isBlindMode ? '耳先行（文を隠す）: ON' : '文を表示中'}</span>
        </button>
      </div>

      {/* 問題ヘッダー & プログレス */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white uppercase tracking-wider">
            問題 {sentenceIndex + 1} / {sentences.length}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-slate-800 text-indigo-400 font-bold">
            {currentLevel === 1 ? '2ビート' : currentLevel === 4 ? '4ビート（ラスボス）' : '3ビート'}
          </span>
        </div>

        <div className="text-right">
          <span className="text-slate-500">ビート選択数: </span>
          <strong className="text-white font-mono">{selectedWordIndices.length}</strong>
          <span className="text-slate-500"> / {beatWords.length}語</span>
        </div>
      </div>

      {/* 音声コントロール（リズム強調・メトロノーム同期・口語通常再生） */}
      <AudioControls
        fullSentence={fullText}
        words={currentSentence.words}
        beatWords={beatWords}
      />

      {/* インタラクティブ単語選択エリア */}
      <InteractiveSentence
        sentence={currentSentence}
        selectedIndices={selectedWordIndices}
        onToggleWord={handleToggleWord}
        isSubmitted={isSubmitted}
        isBlindMode={isBlindMode}
      />

      {/* 回答アクションボタン群 */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {!isSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={selectedWordIndices.length === 0}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 disabled:opacity-40 disabled:pointer-events-none text-white rounded-xl font-bold text-base shadow-xl shadow-rose-600/20 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>ビートを判定する！</span>
          </button>
        ) : (
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {isCorrect ? (
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-lg">
                  <CheckCircle2 className="w-6 h-6" />
                  <span>完璧！ビートを正確にキャッチできました 🎉 (+15 XP)</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-rose-400 font-bold text-base">
                  <XCircle className="w-5 h-5" />
                  <span>惜しい！赤色部分がビート（意味の核）です。</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleRetry}
                className="flex-1 sm:flex-initial px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-bold text-sm border border-slate-700 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>もう一度</span>
              </button>

              <button
                onClick={handleNext}
                className="flex-1 sm:flex-initial px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>次の問題へ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ビート体感メトロノーム・タッパー（手拍子ワーク） */}
      <div className="pt-4">
        <BeatTapper
          beatCount={beatWords.length}
          beatWords={beatWords}
        />
      </div>
    </div>
  );
};
