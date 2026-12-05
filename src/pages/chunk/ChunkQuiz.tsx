import React, { useState, useEffect } from 'react';
import { chunkData } from '../../data/chunks';
import type { ChunkItem, ChunkLevel, QuizMode, ListeningSubMode } from '../../types';
import { audioManager } from '../../utils/audio';
import { SpeakingVisualizer } from '../../components/chunk/SpeakingVisualizer';
import { useChunkStore } from '../../store/chunkStore';
import confetti from 'canvas-confetti';
import { 
  Headphones, 
  Mic, 
  RotateCcw, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  Volume2, 
  Keyboard, 
  ListOrdered 
} from 'lucide-react';

export const ChunkQuiz: React.FC = () => {
  const [quizMode, setQuizMode] = useState<QuizMode>('listening');
  const [listeningSubMode, setListeningSubMode] = useState<ListeningSubMode>('choice');
  const [selectedLevel, setSelectedLevel] = useState<ChunkLevel | 0>(0);
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [typingInput, setTypingInput] = useState<string>('');
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [scoreCount, setScoreCount] = useState<number>(0);

  const { markAsMastered, recordQuizResult } = useChunkStore();

  // 対象問題リスト（10問）
  const [questionList, setQuestionList] = useState<ChunkItem[]>([]);
  // 4択選択肢（現在の問題用）
  const [choiceOptions, setChoiceOptions] = useState<string[]>([]);

  // クイズの初期化・出題生成
  const initQuiz = () => {
    const pool = selectedLevel === 0
      ? chunkData
      : chunkData.filter((c) => c.level === selectedLevel);
    
    // シャッフルして最大10問を抽出
    const shuffled = [...pool].sort(() => 0.5 - Math.random()).slice(0, 10);
    setQuestionList(shuffled);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setTypingInput('');
    setIsAnswered(false);
    setIsCorrect(false);
    setQuizFinished(false);
    setScoreCount(0);
  };

  useEffect(() => {
    initQuiz();
  }, [selectedLevel, quizMode, listeningSubMode]);

  const currentChunk = questionList[currentQuestionIndex];

  // 4択選択肢の生成
  useEffect(() => {
    if (!currentChunk) return;
    const correct = currentChunk.chunk;
    const others = chunkData
      .filter((c) => c.chunk !== correct)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map((c) => c.chunk);
    
    const all = [correct, ...others].sort(() => 0.5 - Math.random());
    setChoiceOptions(all);
  }, [currentChunk]);

  // 音声再生（巨大丸型ボタン）
  const handlePlayQuestionAudio = async () => {
    if (!currentChunk || isPlayingAudio) return;
    setIsPlayingAudio(true);
    audioManager.playBeatClick(880, 0.06);
    await audioManager.speak(currentChunk.chunk, {
      rate: 0.95,
      applyNaturalReductions: true,
      onEnd: () => setIsPlayingAudio(false),
    });
  };

  // 4択の回答選択
  const handleSelectChoice = (option: string) => {
    if (isAnswered || !currentChunk) return;
    setSelectedAnswer(option);
    setIsAnswered(true);

    const correct = option === currentChunk.chunk;
    setIsCorrect(correct);

    if (correct) {
      audioManager.playSuccessSound();
      setScoreCount((prev) => prev + 1);
      markAsMastered(currentChunk.id);
    } else {
      audioManager.playMistakeSound();
    }
  };

  // タイピング送信
  const handleTypingSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isAnswered || !currentChunk || !typingInput.trim()) return;
    setIsAnswered(true);

    const cleanInput = typingInput.trim().toLowerCase();
    const cleanTarget = currentChunk.chunk.trim().toLowerCase();
    const correct = cleanInput === cleanTarget;
    setIsCorrect(correct);

    if (correct) {
      audioManager.playSuccessSound();
      setScoreCount((prev) => prev + 1);
      markAsMastered(currentChunk.id);
    } else {
      audioManager.playMistakeSound();
    }
  };

  // 次の問題へ
  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < questionList.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setTypingInput('');
      setIsAnswered(false);
      setIsCorrect(false);
    } else {
      setQuizFinished(true);
      recordQuizResult(scoreCount + (isCorrect ? 1 : 0), questionList.length);
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  if (!currentChunk) {
    return (
      <div className="text-center py-12 text-slate-400">
        該当するチャンクがありません。
      </div>
    );
  }

  // クイズ完了画面
  if (quizFinished) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12 text-center space-y-6 animate-fade-in">
        <div className="p-8 bg-slate-900 border border-cyan-500/30 rounded-3xl space-y-4 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-cyan-500/20 text-cyan-400 mx-auto flex items-center justify-center text-3xl">
            🏆
          </div>
          <h2 className="text-2xl font-black text-white">テスト完了！</h2>
          <p className="text-slate-400 text-sm">
            音の塊（チャンク）の定着度がアップしました！
          </p>

          <div className="py-4">
            <div className="text-4xl font-black text-cyan-300 font-mono">
              {scoreCount} / {questionList.length}
            </div>
            <div className="text-xs text-slate-500 font-bold uppercase mt-1">正解スコア</div>
          </div>

          <button
            onClick={initQuiz}
            className="w-full py-3.5 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-cyan-600/30 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>もう一度挑戦する</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6 animate-fade-in">
      {/* 最上部モード切替タブ（動画画面のUI完全再現） */}
      <div className="bg-slate-900 border border-slate-800 p-2 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-xl">
        {/* メインモード（リスニング / 発音） */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setQuizMode('listening')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              quizMode === 'listening'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Headphones className="w-3.5 h-3.5" />
            <span>リスニング</span>
          </button>

          <button
            onClick={() => setQuizMode('speaking')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              quizMode === 'speaking'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>発音</span>
          </button>
        </div>

        {/* リスニング時のサブタブ（4択 / タイピング） */}
        {quizMode === 'listening' && (
          <div className="flex items-center gap-1 text-xs">
            <button
              onClick={() => setListeningSubMode('choice')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                listeningSubMode === 'choice'
                  ? 'bg-slate-800 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <ListOrdered className="w-3.5 h-3.5" />
              <span>4択</span>
            </button>
            <button
              onClick={() => setListeningSubMode('typing')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                listeningSubMode === 'typing'
                  ? 'bg-slate-800 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>タイピング</span>
            </button>
          </div>
        )}

        {/* レベル選択 */}
        <select
          value={selectedLevel}
          onChange={(e) => setSelectedLevel(Number(e.target.value) as ChunkLevel | 0)}
          className="bg-slate-950 border border-slate-800 text-slate-300 text-xs px-2.5 py-1.5 rounded-xl font-bold cursor-pointer focus:outline-none focus:border-cyan-500"
        >
          <option value={0}>全レベル</option>
          <option value={1}>Lv.1</option>
          <option value={2}>Lv.2</option>
          <option value={3}>Lv.3</option>
          <option value={4}>Lv.4</option>
          <option value={5}>Lv.5</option>
        </select>
      </div>

      {/* プログレスバー & 問題番号 */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span className="font-mono font-bold text-white">
          第 {currentQuestionIndex + 1} 問 / {questionList.length} 問
        </span>
        <span className="text-cyan-400 font-bold">
          正解: {scoreCount}
        </span>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          1. リスニングモード（4択 または タイピング）
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {quizMode === 'listening' ? (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-8 shadow-2xl text-center">
          {/* 中央：巨大な青色円形音声再生ボタン（動画画面の象徴的UI！） */}
          <div className="py-4 flex flex-col items-center justify-center space-y-3">
            <button
              onClick={handlePlayQuestionAudio}
              className={`w-24 h-24 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-2xl active:scale-95 ${
                isPlayingAudio
                  ? 'bg-cyan-500 text-white ring-8 ring-cyan-500/30 scale-105 animate-pulse'
                  : 'bg-gradient-to-tr from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white shadow-cyan-600/40 hover:scale-105'
              }`}
              title="音声を再生する"
            >
              <Volume2 className="w-10 h-10" />
            </button>
            <p className="text-xs text-slate-400 font-medium">
              ボタンを押して塊（チャンク）の発音を聴いてください
            </p>
          </div>

          {/* 4択ボタン（2×2） */}
          {listeningSubMode === 'choice' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {choiceOptions.map((option, idx) => {
                const isSelected = selectedAnswer === option;
                const isThisCorrect = option === currentChunk.chunk;

                let btnStyle = 'bg-slate-950/80 border-slate-800 text-slate-200 hover:border-cyan-500/60 hover:bg-slate-800/60';

                if (isAnswered) {
                  if (isThisCorrect) {
                    btnStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-300 ring-2 ring-emerald-500/40 font-bold';
                  } else if (isSelected && !isThisCorrect) {
                    btnStyle = 'bg-rose-950/60 border-rose-500 text-rose-300 line-through';
                  } else {
                    btnStyle = 'bg-slate-950/40 border-slate-900 text-slate-600 opacity-50';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSelectChoice(option)}
                    className={`p-4 rounded-2xl border text-base font-bold transition-all cursor-pointer flex items-center justify-center gap-2 min-h-[64px] active:scale-98 ${btnStyle}`}
                  >
                    <span>{option}</span>
                    {isAnswered && isThisCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    )}
                    {isAnswered && isSelected && !isThisCorrect && (
                      <XCircle className="w-4 h-4 text-rose-400" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            // タイピング（ディクテーション）形式
            <form onSubmit={handleTypingSubmit} className="max-w-md mx-auto space-y-3">
              <input
                type="text"
                disabled={isAnswered}
                placeholder="聞き取った英語をタイプ..."
                value={typingInput}
                onChange={(e) => setTypingInput(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-center text-lg font-mono text-white focus:outline-none focus:border-cyan-500 disabled:opacity-60"
                autoFocus
              />
              {!isAnswered && (
                <button
                  type="submit"
                  disabled={!typingInput.trim()}
                  className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  回答を確定
                </button>
              )}
            </form>
          )}

          {/* 回答後の解説・例文カード */}
          {isAnswered && (
            <div className="p-5 rounded-2xl bg-slate-950/90 border border-slate-800 text-left space-y-3 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-black text-white flex items-center gap-2">
                    <span>{currentChunk.chunk}</span>
                    <span className="text-xs font-mono text-cyan-400">{currentChunk.phonetic}</span>
                  </div>
                  <div className="text-xs text-slate-300">{currentChunk.meaning}</div>
                </div>

                <button
                  onClick={handleNextQuestion}
                  className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-black shadow-lg shadow-cyan-600/30 flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
                >
                  <span>次へ進む</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs text-cyan-300 bg-cyan-950/40 p-2.5 rounded-xl border border-cyan-500/20">
                <strong>音声変化：</strong> {currentChunk.soundPoint}
              </div>

              <div className="text-[11px] text-slate-400 space-y-1">
                <span className="font-bold text-slate-500 uppercase">例文:</span>
                <div>{currentChunk.examples[0]?.en}</div>
                <div className="text-slate-500">{currentChunk.examples[0]?.ja}</div>
              </div>
            </div>
          )}
        </div>
      ) : (
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        // 2. 発音テストモード（マイク＆リアルタイム波形）
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        <div className="space-y-4">
          <SpeakingVisualizer
            targetChunk={currentChunk.chunk}
            phonetic={currentChunk.phonetic}
            onSuccess={() => {
              markAsMastered(currentChunk.id);
              setScoreCount((prev) => prev + 1);
            }}
          />

          <div className="flex justify-end">
            <button
              onClick={handleNextQuestion}
              className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-black shadow-lg shadow-purple-600/30 flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
            >
              <span>次のチャンクへ</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
