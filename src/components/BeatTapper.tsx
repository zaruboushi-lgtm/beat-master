import React, { useState, useEffect, useRef } from 'react';
import { audioManager } from '../utils/audio';
import { Play } from 'lucide-react';

interface BeatTapperProps {
  beatCount: number; // 2, 3, 4
  beatWords: string[];
}

export const BeatTapper: React.FC<BeatTapperProps> = ({ beatCount, beatWords }) => {
  const [bpm, setBpm] = useState<number>(90);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentBeatIndex, setCurrentBeatIndex] = useState<number>(-1);
  const timerRef = useRef<number | null>(null);

  const startMetronome = () => {
    if (isRunning) {
      stopMetronome();
      return;
    }

    setIsRunning(true);
    let step = 0;
    const intervalMs = (60 / bpm) * 1000;

    audioManager.playBeatClick(880, 0.08);
    setCurrentBeatIndex(0);

    timerRef.current = window.setInterval(() => {
      step = (step + 1) % beatCount;
      setCurrentBeatIndex(step);
      // 1拍目は高めのピッチ、それ以外は通常ピッチ
      const freq = step === 0 ? 880 : 660;
      audioManager.playBeatClick(freq, 0.08);
    }, intervalMs);
  };

  const stopMetronome = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsRunning(false);
    setCurrentBeatIndex(-1);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // ユーザーが手拍子／タップした時
  const handleUserTap = () => {
    audioManager.playBeatClick(1000, 0.05);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">👏</span>
          <div>
            <h4 className="font-bold text-sm text-slate-200">
              ビートメトロノーム・体感ワーク
            </h4>
            <p className="text-xs text-slate-400">
              間の接着剤が何単語増えても、このビート間隔は絶対に崩さない！
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={startMetronome}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              isRunning
                ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white'
            }`}
          >
            <Play className={`w-3.5 h-3.5 ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? 'リズム停止' : 'メトロノーム開始'}</span>
          </button>
        </div>
      </div>

      {/* ビート視覚化（点滅ランプ） */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-4">
        {Array.from({ length: beatCount }).map((_, idx) => {
          const isActive = currentBeatIndex === idx;
          const word = beatWords[idx] || `Beat ${idx + 1}`;

          return (
            <div
              key={idx}
              className={`p-3 rounded-xl border flex flex-col items-center justify-center transition-all duration-75 ${
                isActive
                  ? 'bg-rose-500/30 border-rose-400 text-rose-300 scale-105 shadow-lg shadow-rose-500/20'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400'
              }`}
            >
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                Beat {idx + 1}
              </div>
              <div className="text-lg font-black mt-0.5 tracking-wide">
                {word}
              </div>
              <div
                className={`w-2.5 h-2.5 rounded-full mt-2 transition-all ${
                  isActive ? 'bg-rose-400 scale-125 shadow-glow' : 'bg-slate-700'
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* タップ練習パッド */}
      <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          onClick={handleUserTap}
          className="w-full sm:w-auto flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-700 active:bg-indigo-600 active:scale-98 text-slate-200 hover:text-white rounded-xl border border-slate-700 text-sm font-bold flex items-center justify-center gap-2 transition-all shadow cursor-pointer select-none"
        >
          <span>👏 ここをタップして手拍子（ビートを体に叩き込む）</span>
        </button>

        {/* テンポ変更スライダー */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>テンポ:</span>
          <input
            type="range"
            min="60"
            max="140"
            step="5"
            value={bpm}
            onChange={(e) => {
              setBpm(Number(e.target.value));
              if (isRunning) {
                stopMetronome();
              }
            }}
            className="w-24 accent-indigo-500 cursor-pointer"
          />
          <span className="font-mono font-bold w-12 text-slate-300">{bpm} BPM</span>
        </div>
      </div>
    </div>
  );
};
