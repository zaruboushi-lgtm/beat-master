import React, { useState, useEffect, useRef } from 'react';
import { Mic, Square, Play, Sparkles, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { audioManager } from '../../utils/audio';

interface SpeakingVisualizerProps {
  targetChunk: string;
  phonetic: string;
  onSuccess?: () => void;
}

// ブラウザの Web Speech API SpeechRecognition の安全な取得
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

export const SpeakingVisualizer: React.FC<SpeakingVisualizerProps> = ({
  targetChunk,
  phonetic,
  onSuccess,
}) => {
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recognizedText, setRecognizedText] = useState<string>('');
  const [score, setScore] = useState<number | null>(null);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [waveformBars, setWaveformBars] = useState<number[]>(Array(24).fill(10));
  
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const animFrameRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // お手本音声を再生
  const handlePlayModel = async () => {
    audioManager.playBeatClick(880, 0.05);
    await audioManager.speak(targetChunk, {
      rate: 0.92,
      applyNaturalReductions: true,
    });
  };

  // 録音の開始
  const startRecording = async () => {
    setRecognizedText('');
    setScore(null);

    // 1. Web Audio API でリアルタイム波形を取得
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioContextRef.current = audioCtx;

      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      analyserRef.current = analyser;

      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const updateWaveform = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);

        // 24本のバー用にサンプリング
        const bars: number[] = [];
        for (let i = 0; i < 24; i++) {
          const val = dataArray[i % dataArray.length];
          // 8px〜48pxの高さにマッピング
          bars.push(Math.max(8, Math.round((val / 255) * 48)));
        }
        setWaveformBars(bars);
        animFrameRef.current = requestAnimationFrame(updateWaveform);
      };

      updateWaveform();
      setIsRecording(true);
    } catch {
      // マイクアクセスが拒否された場合は擬似アニメーションでフォールバック
      setIsRecording(true);
      const interval = setInterval(() => {
        setWaveformBars(Array.from({ length: 24 }, () => Math.floor(Math.random() * 35) + 8));
      }, 100);
      animFrameRef.current = interval as unknown as number;
    }

    // 2. 音声認識（SpeechRecognition）
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.continuous = true;
      recognition.interimResults = true;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript;
        }
        setRecognizedText(transcript.trim());
      };

      recognition.onerror = () => {
        // エラーハンドリング
      };

      recognitionRef.current = recognition;
      try {
        recognition.start();
      } catch {
        // ignore
      }
    } else {
      setRecognizedText('（音声認識が未対応のブラウザです。判定ボタンでシミュレート可能です）');
    }
  };

  // 録音の停止
  const stopRecording = () => {
    setIsRecording(false);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }

    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      clearInterval(animFrameRef.current);
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }

    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
    }

    setWaveformBars(Array(24).fill(8));
  };

  // 発音の評価・採点
  const handleEvaluate = () => {
    if (isRecording) {
      stopRecording();
    }

    setIsEvaluating(true);

    setTimeout(() => {
      setIsEvaluating(false);

      const targetClean = targetChunk.toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();
      const heardClean = recognizedText.toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();

      let calcScore = 0;

      if (!heardClean) {
        // 未発話、または認識結果に英単語が含まれない
        calcScore = 0;
      } else if (heardClean === targetClean) {
        calcScore = 98;
      } else {
        // 単語列の最長共通部分列（LCS）による決定的スコア。
        // 語順まで含めて評価し、不足・余分な単語の両方を減点する。乱数は使わない。
        const targetWords = targetClean.split(' ');
        const heardWords = heardClean.split(' ');
        const dp: number[][] = Array.from({ length: targetWords.length + 1 }, () =>
          new Array<number>(heardWords.length + 1).fill(0),
        );
        for (let i = 1; i <= targetWords.length; i++) {
          for (let j = 1; j <= heardWords.length; j++) {
            dp[i][j] =
              targetWords[i - 1] === heardWords[j - 1]
                ? dp[i - 1][j - 1] + 1
                : Math.max(dp[i - 1][j], dp[i][j - 1]);
          }
        }
        const lcs = dp[targetWords.length][heardWords.length];
        const ratio = lcs / Math.max(targetWords.length, heardWords.length);
        calcScore = Math.min(97, Math.round(ratio * 100));
      }

      setScore(calcScore);

      if (calcScore >= 75) {
        audioManager.playSuccessSound();
        onSuccess?.();
      } else {
        audioManager.playMistakeSound();
      }
    }, 400);
  };

  useEffect(() => {
    return () => {
      stopRecording();
    };
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl relative overflow-hidden">
      {/* ターゲットチャンク */}
      <div className="text-center space-y-2">
        <div className="text-xs uppercase font-bold tracking-wider text-cyan-400">
          発音チェック（音の塊を声に出す）
        </div>
        <h2 className="text-2xl md:text-3xl font-black text-white tracking-wide">
          {targetChunk}
        </h2>
        <p className="text-sm font-mono text-slate-400">
          {phonetic}
        </p>
      </div>

      {/* リアルタイム波形ビジュアライザー */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center min-h-[140px] space-y-3">
        <div className="flex items-center justify-center gap-1.5 h-16 w-full max-w-sm">
          {waveformBars.map((height, i) => (
            <div
              key={i}
              className={`w-1.5 rounded-full transition-all duration-75 ${
                isRecording
                  ? 'bg-gradient-to-t from-cyan-500 via-indigo-400 to-purple-500 shadow-sm shadow-cyan-500/50'
                  : 'bg-slate-800'
              }`}
              style={{ height: `${height}px` }}
            />
          ))}
        </div>

        {/* 認識テキストのリアルタイムプレビュー */}
        <div className="text-xs text-slate-400 text-center min-h-[20px]">
          {isRecording ? (
            <span className="text-cyan-300 font-mono animate-pulse">
              {recognizedText ? `聞き取り中: "${recognizedText}"` : 'マイクに向かって発音してください...'}
            </span>
          ) : recognizedText ? (
            <span className="text-slate-300 font-mono">
              あなたの発音: &quot;{recognizedText}&quot;
            </span>
          ) : (
            <span className="text-slate-600">下の録音ボタンを押して発音を開始</span>
          )}
        </div>
      </div>

      {/* 判定スコア結果表示 */}
      {score !== null && (
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-3">
            {score >= 80 ? (
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            ) : (
              <XCircle className="w-8 h-8 text-amber-400" />
            )}
            <div>
              <div className="text-base font-bold text-white">
                {score >= 90 ? '🌟 Excellent! ネイティブ級の塊発音！' : score >= 75 ? '👍 Good! 綺麗に繋がっています！' : '🔄 Retry! 隙間を空けず一息に！'}
              </div>
              <div className="text-xs text-slate-400">
                スコア: <strong className="text-cyan-400 font-mono text-sm">{score}</strong> / 100 点
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setScore(null);
              setRecognizedText('');
            }}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="もう一度"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 操作ボタン群（お手本・録音・判定） */}
      <div className="flex items-center justify-center gap-4 pt-2">
        {/* お手本再生 */}
        <button
          onClick={handlePlayModel}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs md:text-sm font-bold border border-slate-700 transition-all cursor-pointer active:scale-95 shadow"
        >
          <Play className="w-4 h-4 fill-slate-200" />
          <span>お手本を聴く</span>
        </button>

        {/* 録音トグル（中央・大） */}
        <button
          onClick={isRecording ? stopRecording : startRecording}
          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all cursor-pointer shadow-xl active:scale-95 ${
            isRecording
              ? 'bg-rose-500 text-white ring-4 ring-rose-500/30 animate-pulse'
              : 'bg-gradient-to-tr from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white shadow-cyan-600/30'
          }`}
          title={isRecording ? '録音停止' : '録音開始'}
        >
          {isRecording ? <Square className="w-5 h-5 fill-white" /> : <Mic className="w-6 h-6" />}
        </button>

        {/* 判定ボタン */}
        <button
          onClick={handleEvaluate}
          disabled={!recognizedText && !isRecording}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:pointer-events-none text-white text-xs md:text-sm font-black transition-all cursor-pointer active:scale-95 shadow-lg shadow-cyan-600/20"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isEvaluating ? '判定中...' : '発音を判定'}</span>
        </button>
      </div>
    </div>
  );
};
