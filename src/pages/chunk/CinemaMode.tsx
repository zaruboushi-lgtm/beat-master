import React, { useState } from 'react';
import { cinemaLessons } from '../../data/cinemaLessons';
import type { CinemaLesson, CinemaSubtitle } from '../../types';
import { audioManager } from '../../utils/audio';
import { 
  Play, 
  Square, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Film, 
  Eye, 
  EyeOff, 
  BookOpen 
} from 'lucide-react';

export const CinemaMode: React.FC = () => {
  const [selectedLesson, setSelectedLesson] = useState<CinemaLesson>(cinemaLessons[0]);
  const [currentSubtitleIndex, setCurrentSubtitleIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showTranslation, setShowTranslation] = useState<boolean>(true);
  const [isRepeatMode, setIsRepeatMode] = useState<boolean>(false);

  const currentSubtitle: CinemaSubtitle = selectedLesson.subtitles[currentSubtitleIndex];

  // セリフの音声再生
  const playSubtitleAudio = async (sub: CinemaSubtitle) => {
    if (isPlaying) {
      audioManager.stop();
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);
    audioManager.playBeatClick(880, 0.05);

    await audioManager.speak(sub.en, {
      rate: 0.95,
      applyNaturalReductions: true,
      onEnd: () => {
        setIsPlaying(false);
        if (isRepeatMode) {
          setTimeout(() => playSubtitleAudio(sub), 500);
        }
      },
    });
  };

  // 前のセリフ
  const handlePrev = () => {
    audioManager.stop();
    setIsPlaying(false);
    if (currentSubtitleIndex > 0) {
      setCurrentSubtitleIndex((prev) => prev - 1);
    }
  };

  // 次のセリフ
  const handleNext = () => {
    audioManager.stop();
    setIsPlaying(false);
    if (currentSubtitleIndex + 1 < selectedLesson.subtitles.length) {
      setCurrentSubtitleIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fade-in">
      {/* プレミアムヘッダー */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <Film className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black bg-gradient-to-r from-cyan-400 via-indigo-300 to-white bg-clip-text text-transparent">
                D&apos;s PREMIUM LIBRARY
              </span>
              <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 text-[10px] font-black tracking-wider uppercase border border-cyan-500/30">
                洋画英語
              </span>
            </div>
            <p className="text-xs text-slate-400">
              海外ドラマ・洋画の名シーンからネイティブの生きたチャンクを抽出
            </p>
          </div>
        </div>

        {/* 和訳トグル */}
        <button
          onClick={() => setShowTranslation((prev) => !prev)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
            showTranslation
              ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300'
              : 'bg-slate-900 border-slate-800 text-slate-500'
          }`}
        >
          {showTranslation ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{showTranslation ? '和訳を表示中' : '和訳を隠す'}</span>
        </button>
      </div>

      {/* メイングリッド（左: レッスン選択、中央: プレイヤー&解説、右: セリフ一覧） */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 左カラム: レッスン一覧 (3カラム) */}
        <div className="lg:col-span-3 space-y-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            レッスン一覧
          </div>
          <div className="space-y-2">
            {cinemaLessons.map((lesson) => {
              const isSelected = selectedLesson.id === lesson.id;
              return (
                <div
                  key={lesson.id}
                  onClick={() => {
                    setSelectedLesson(lesson);
                    setCurrentSubtitleIndex(0);
                    audioManager.stop();
                    setIsPlaying(false);
                  }}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-cyan-950/40 border-cyan-500/60 ring-1 ring-cyan-500/40 text-white shadow-lg'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{lesson.thumbnail}</span>
                    <span className="text-xs font-bold line-clamp-1">{lesson.movieTitle}</span>
                  </div>
                  <div className="text-[11px] font-medium text-slate-300 line-clamp-1">
                    {lesson.title}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 中央カラム: プレイヤー & セリフ解説 (6カラム) */}
        <div className="lg:col-span-6 space-y-4">
          {/* シネマスクリーン風カード */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-bold text-cyan-400">{selectedLesson.movieTitle}</span>
              <span className="font-mono">
                セリフ {currentSubtitleIndex + 1} / {selectedLesson.subtitles.length}
              </span>
            </div>

            {/* セリフメイン表示 */}
            <div className="py-6 text-center space-y-3 min-h-[140px] flex flex-col justify-center">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {currentSubtitle.speaker}
              </div>
              <h2 className="text-xl md:text-2xl font-black text-white leading-relaxed">
                {currentSubtitle.en}
              </h2>
              {showTranslation && (
                <p className="text-sm md:text-base text-cyan-300 font-medium">
                  {currentSubtitle.ja}
                </p>
              )}
            </div>

            {/* 再生コントロールバー */}
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
              <button
                onClick={handlePrev}
                disabled={currentSubtitleIndex === 0}
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                title="前のセリフ"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {/* メイン再生 */}
                <button
                  onClick={() => playSubtitleAudio(currentSubtitle)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm transition-all cursor-pointer shadow-lg active:scale-95 ${
                    isPlaying
                      ? 'bg-rose-500 text-white shadow-rose-500/30 animate-pulse'
                      : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-600/30'
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <Square className="w-4 h-4 fill-white" />
                      <span>停止</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white" />
                      <span>このセリフを聴く</span>
                    </>
                  )}
                </button>

                {/* リピート切替 */}
                <button
                  onClick={() => setIsRepeatMode((prev) => !prev)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                    isRepeatMode
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-1 ring-amber-400'
                      : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-300'
                  }`}
                  title="A-B リピート再生"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleNext}
                disabled={currentSubtitleIndex + 1 === selectedLesson.subtitles.length}
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                title="次のセリフ"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 語法・ニュアンス解説カード（動画のUI完全再現！） */}
          <div className="bg-slate-900 border border-cyan-500/30 rounded-3xl p-5 md:p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
              <BookOpen className="w-4 h-4" />
              <span>プロのセリフ深掘り解説</span>
            </div>

            {currentSubtitle.usage && (
              <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 px-2 py-0.5 rounded bg-cyan-950">
                  語法
                </span>
                <p className="text-xs text-slate-200 leading-relaxed pt-1">
                  {currentSubtitle.usage}
                </p>
              </div>
            )}

            {currentSubtitle.nuance && (
              <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 px-2 py-0.5 rounded bg-amber-950">
                  ニュアンス
                </span>
                <p className="text-xs text-slate-200 leading-relaxed pt-1">
                  {currentSubtitle.nuance}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 右カラム: セリフ一覧（リアルタイム追従リスト） (3カラム) */}
        <div className="lg:col-span-3 space-y-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            セリフ一覧（タップで移動）
          </div>
          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {selectedLesson.subtitles.map((sub, idx) => {
              const isActive = currentSubtitleIndex === idx;
              return (
                <div
                  key={sub.id}
                  onClick={() => {
                    setCurrentSubtitleIndex(idx);
                    audioManager.stop();
                    setIsPlaying(false);
                  }}
                  className={`p-3 rounded-2xl border text-xs transition-all cursor-pointer ${
                    isActive
                      ? 'bg-cyan-950/50 border-cyan-400 text-white ring-1 ring-cyan-500/40 shadow-lg'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-[10px] text-cyan-400">{sub.speaker}</span>
                    <span className="text-[9px] text-slate-600 font-mono">#{sub.id}</span>
                  </div>
                  <div className="font-medium line-clamp-2 text-slate-200">{sub.en}</div>
                  {showTranslation && (
                    <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{sub.ja}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
