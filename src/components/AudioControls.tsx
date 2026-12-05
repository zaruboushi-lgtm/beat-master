import React, { useState, useEffect } from 'react';
import { 
  Square, 
  FastForward, 
  Music, 
  Volume2, 
  Sparkles, 
  Settings2, 
  Disc3 
} from 'lucide-react';
import { audioManager, type VoiceOption } from '../utils/audio';
import type { Word } from '../types';

interface AudioControlsProps {
  fullSentence: string;
  words: Word[];
  beatWords: string[];
  onPlayStart?: () => void;
  onPlayEnd?: () => void;
}

export const AudioControls: React.FC<AudioControlsProps> = ({
  fullSentence,
  words,
  beatWords,
  onPlayStart,
  onPlayEnd,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeMode, setActiveMode] = useState<'rhythm' | 'metronome' | 'natural' | 'beats-only' | null>(null);
  const [speed, setSpeed] = useState<number>(1.0);
  const [voices, setVoices] = useState<VoiceOption[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string>('');
  const [showVoiceSettings, setShowVoiceSettings] = useState<boolean>(false);

  useEffect(() => {
    const updateVoices = () => {
      const v = audioManager.getAvailableVoices();
      setVoices(v);
      setSelectedVoice(audioManager.getSelectedVoiceName());
    };
    updateVoices();
    audioManager.onVoicesUpdated(updateVoices);
  }, []);

  const handleStop = () => {
    audioManager.stop();
    setIsPlaying(false);
    setActiveMode(null);
    onPlayEnd?.();
  };

  // 1. 🔥【動画の核心】ストレスタイミング・リズム強調再生
  const handlePlayRhythm = async () => {
    if (isPlaying) {
      handleStop();
      return;
    }
    setIsPlaying(true);
    setActiveMode('rhythm');
    onPlayStart?.();

    await audioManager.playStressTimedRhythm(words, {
      bpm: speed === 0.8 ? 76 : speed === 1.2 ? 104 : 88,
      withClick: true,
      onEnd: () => {
        setIsPlaying(false);
        setActiveMode(null);
        onPlayEnd?.();
      },
    });
  };

  // 2. 🥁 メトロノーム同時再生（一定のビートと重なって英文が流れる）
  const handlePlayWithMetronome = async () => {
    if (isPlaying) {
      handleStop();
      return;
    }
    setIsPlaying(true);
    setActiveMode('metronome');
    onPlayStart?.();

    await audioManager.playWithMetronomeOverlay(fullSentence, beatWords.length, {
      rate: speed,
      onEnd: () => {
        setIsPlaying(false);
        setActiveMode(null);
        onPlayEnd?.();
      },
    });
  };

  // 3. 💬 口語リダクション自然再生
  const handlePlayNatural = async () => {
    if (isPlaying) {
      handleStop();
      return;
    }
    setIsPlaying(true);
    setActiveMode('natural');
    onPlayStart?.();

    await audioManager.speak(fullSentence, {
      rate: speed,
      applyNaturalReductions: true,
      onEnd: () => {
        setIsPlaying(false);
        setActiveMode(null);
        onPlayEnd?.();
      },
    });
  };

  // 4. ビート骨格のみ
  const handlePlayBeatsOnly = async () => {
    if (isPlaying) {
      handleStop();
      return;
    }
    setIsPlaying(true);
    setActiveMode('beats-only');
    onPlayStart?.();

    for (let i = 0; i < beatWords.length; i++) {
      audioManager.playBeatClick(880, 0.08);
      await new Promise((r) => setTimeout(r, 80));
      await audioManager.speak(beatWords[i], {
        rate: 0.9,
        pitch: 1.15,
        applyNaturalReductions: false,
      });
      await new Promise((r) => setTimeout(r, 400));
    }

    setIsPlaying(false);
    setActiveMode(null);
    onPlayEnd?.();
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
      {/* 上部：メイン再生アクション */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* ① ストレスタイミング・リズム強調再生（推奨） */}
          <button
            onClick={handlePlayRhythm}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-sm transition-all cursor-pointer shadow-lg active:scale-95 ${
              isPlaying && activeMode === 'rhythm'
                ? 'bg-rose-500 text-white shadow-rose-500/40 ring-2 ring-rose-300 animate-pulse'
                : 'bg-gradient-to-r from-rose-500 to-indigo-600 hover:from-rose-400 hover:to-indigo-500 text-white shadow-rose-500/20'
            }`}
          >
            {isPlaying && activeMode === 'rhythm' ? (
              <>
                <Square className="w-4 h-4 fill-white" />
                <span>停止</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>リズム強調で聴く 🥁</span>
              </>
            )}
          </button>

          {/* ② メトロノーム同時再生 */}
          <button
            onClick={handlePlayWithMetronome}
            title="メトロノームのビート音と重ねて全体を再生します"
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs md:text-sm border transition-all cursor-pointer active:scale-95 ${
              isPlaying && activeMode === 'metronome'
                ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-400/40 animate-pulse'
                : 'bg-slate-800/90 hover:bg-slate-700/90 border-slate-700 text-amber-300'
            }`}
          >
            {isPlaying && activeMode === 'metronome' ? (
              <Square className="w-3.5 h-3.5 fill-amber-300" />
            ) : (
              <Disc3 className="w-4 h-4 text-amber-400" />
            )}
            <span>ビート同期メトロノーム ⏱️</span>
          </button>

          {/* ③ 口語自然再生 */}
          <button
            onClick={handlePlayNatural}
            title="口語リダクション（縮約形）を適用した自然な英語音声です"
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-bold text-xs md:text-sm border transition-all cursor-pointer active:scale-95 ${
              isPlaying && activeMode === 'natural'
                ? 'bg-indigo-500/20 border-indigo-400 text-indigo-300'
                : 'bg-slate-800/80 hover:bg-slate-700/80 border-slate-700 text-slate-300'
            }`}
          >
            {isPlaying && activeMode === 'natural' ? (
              <Square className="w-3.5 h-3.5 fill-indigo-300" />
            ) : (
              <Volume2 className="w-4 h-4 text-indigo-400" />
            )}
            <span>通常再生</span>
          </button>

          {/* ④ ビート骨格のみ */}
          <button
            onClick={handlePlayBeatsOnly}
            className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
              isPlaying && activeMode === 'beats-only'
                ? 'bg-slate-700 border-slate-500 text-white'
                : 'bg-slate-950/60 hover:bg-slate-800/60 border-slate-800 text-slate-400'
            }`}
          >
            <Music className="w-3.5 h-3.5" />
            <span>骨格のみ</span>
          </button>
        </div>

        {/* コントロール（速度・ボイス設定） */}
        <div className="flex items-center gap-2">
          {/* 速度切り替え */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <span className="text-slate-500 px-1 font-medium flex items-center gap-1">
              <FastForward className="w-3 h-3" />
            </span>
            {[0.8, 1.0, 1.2].map((r) => (
              <button
                key={r}
                onClick={() => {
                  setSpeed(r);
                  if (isPlaying) handleStop();
                }}
                className={`px-2 py-0.8 rounded-lg font-bold transition-all cursor-pointer ${
                  speed === r
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {r}x
              </button>
            ))}
          </div>

          {/* ボイス設定ボタン */}
          <button
            onClick={() => setShowVoiceSettings((prev) => !prev)}
            title="音声ボイスの選択（Natural音声への切り替え）"
            className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ボイス選択ドロップダウン（設定展開時） */}
      {showVoiceSettings && (
        <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs animate-fade-in">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="font-bold">TTSボイス選択:</span>
            <span className="text-slate-500">
              （NaturalやOnlineとつく音声が最も自然でおすすめです）
            </span>
          </div>

          <select
            value={selectedVoice}
            onChange={(e) => {
              setSelectedVoice(e.target.value);
              audioManager.setSelectedVoice(e.target.value);
            }}
            className="bg-slate-900 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-xl font-medium focus:outline-none focus:border-indigo-500 cursor-pointer max-w-xs"
          >
            {voices.map((v, i) => (
              <option key={i} value={v.name}>
                {v.isNatural ? '✨ ' : ''}{v.name} ({v.lang})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* ガイド注記 */}
      <div className="pt-2 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
          <span className="text-slate-300 font-medium">
            <strong className="text-rose-400">リズム強調</strong>：ビート語を高く長く、間の接着剤を超高速（1.35x）で潰して発声
          </span>
        </div>
        <div className="text-[11px] text-slate-500">
          英語の「ストレスタイミング」を体感できます
        </div>
      </div>
    </div>
  );
};
