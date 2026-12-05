import React, { useState } from 'react';
import type { Page, Level } from '../types';
import { audioManager } from '../utils/audio';
import { 
  Play, 
  Sparkles, 
  AlertCircle, 
  Square 
} from 'lucide-react';

interface LearnProps {
  onNavigate?: (page: Page) => void;
  onSelectLevel: (level: Level) => void;
}

export const Learn: React.FC<LearnProps> = ({ onSelectLevel }) => {
  const [activeExperiment, setActiveExperiment] = useState<'A' | 'B' | null>(null);

  // 実験1の音声比較再生（メトロノーム拍と同期して、全く同じ1.5秒で発音されることを体感）
  const playSentenceA = async () => {
    setActiveExperiment('A');
    audioManager.stop();
    // Tom (拍1) -> gets -> drinks (拍2/3)
    const wordsA = [
      { text: 'Tom', isBeat: true },
      { text: 'gets', isBeat: false },
      { text: 'drinks.', isBeat: true },
    ];
    await audioManager.playStressTimedRhythm(wordsA, {
      bpm: 90,
      withClick: true,
      onEnd: () => setActiveExperiment(null),
    });
  };

  const playSentenceB = async () => {
    setActiveExperiment('B');
    audioManager.stop();
    // Tom (拍1) -> is gonna -> get (拍2) -> some -> drinks (拍3)
    // 間の is gonna と some が超高速(1.4x)で潰れて、文Aと同じビートタイミングに収まる！
    const wordsB = [
      { text: 'Tom', isBeat: true },
      { text: 'is gonna', isBeat: false, reduction: 'is-gonna' },
      { text: 'get', isBeat: true },
      { text: 'some', isBeat: false, reduction: 'sum' },
      { text: 'drinks.', isBeat: true },
    ];
    await audioManager.playStressTimedRhythm(wordsB, {
      bpm: 90,
      withClick: true,
      onEnd: () => setActiveExperiment(null),
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
      {/* イントロヘッダー */}
      <div className="space-y-3 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-full text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>耳のOSを書き換えるメカニズム</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white">
          英会話教室が教えない「リスニングの仕組み」
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto">
          学校で習ってきた「すべての単語を一字一句聞き取る」方法は、英語においては最悪の聞き方でした。その理由を科学的に解き明かします。
        </p>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          チャプター1: 実験！2つの文の所要時間
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 font-black flex items-center justify-center text-sm">
            01
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">
              準備運動：どちらを読むのに時間がかかる？
            </h2>
            <p className="text-xs text-slate-400">
              直感で構いません。下のボタンを押して「拍（ビート）」のタイミングを比べてみてください。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-5 rounded-2xl border transition-all ${activeExperiment === 'A' ? 'bg-indigo-950/60 border-indigo-400 ring-2 ring-indigo-500/40' : 'bg-slate-950/80 border-slate-800'}`}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-indigo-400 uppercase">文 A（3単語・3ビート）</span>
              <button 
                onClick={playSentenceA}
                className="flex items-center gap-1.5 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold cursor-pointer"
              >
                {activeExperiment === 'A' ? <Square className="w-3 h-3 fill-white" /> : <Play className="w-3 h-3 fill-white" />}
                <span>ビート音声を聴く 🥁</span>
              </button>
            </div>
            <p className="text-xl font-mono font-bold text-white tracking-wide">
              <strong className="text-rose-400">Tom</strong> gets <strong className="text-rose-400">drinks</strong>.
            </p>
            <p className="text-xs text-slate-400 mt-2">
              トムは飲み物を取る。
            </p>
          </div>

          <div className={`p-5 rounded-2xl border transition-all ${activeExperiment === 'B' ? 'bg-rose-950/60 border-rose-400 ring-2 ring-rose-500/40' : 'bg-slate-950/80 border-slate-800'}`}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-rose-400 uppercase">文 B（7単語・同じ3ビート！）</span>
              <button 
                onClick={playSentenceB}
                className="flex items-center gap-1.5 px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-bold cursor-pointer"
              >
                {activeExperiment === 'B' ? <Square className="w-3 h-3 fill-white" /> : <Play className="w-3 h-3 fill-white" />}
                <span>ビート音声を聴く 🥁</span>
              </button>
            </div>
            <p className="text-xl font-mono font-bold text-white tracking-wide">
              <strong className="text-rose-400">Tom</strong> <span className="text-xs text-slate-500">is gonna</span> <strong className="text-rose-400">get</strong> <span className="text-xs text-slate-500">some</span> <strong className="text-rose-400">drinks</strong>.
            </p>
            <p className="text-xs text-slate-400 mt-2">
              トムは飲み物を買ってくるつもりだ。
            </p>
          </div>
        </div>

        {/* 結論アラート */}
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-slate-300 space-y-2 text-sm leading-relaxed">
          <div className="flex items-center gap-2 font-bold text-amber-300">
            <AlertCircle className="w-4 h-4" />
            <span>驚くべき事実：どちらも「全く同じビート間隔」で発声される！</span>
          </div>
          <p>
            日本語は文字が増えた分だけ長くなる「平等な言語（モーラ拍）」です。しかし英語は<strong className="text-white">重要なビート（Tom・get・drinks）の間隔が絶対に狂わない「メトロノーム言語（ストレス拍）」</strong>です。
          </p>
          <p className="text-xs text-slate-400">
            そのためネイティブは、間の「is going to」を一瞬で『イズゴナ』、「some」を『サム』と**異常なスピードで無理やりねじ込みます**。私たちが「英語早すぎ！」と感じていたのは、このねじ込まれた接着剤の部分だったのです。
          </p>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          チャプター2: 捨てるべき音の見極め
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 font-black flex items-center justify-center text-sm">
            02
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">
              頭の体操：どちらの文なら意味が推測できる？
            </h2>
            <p className="text-xs text-slate-400">
              イギリス人のプロ英語講師も「全部聞き取ろうとすれば絶対に失敗する」と明言。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* パターン1: 接着剤のみ */}
          <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-red-400 uppercase">パターン 1: 接着剤（機能語）のみ</span>
            <div className="p-3 bg-slate-900 rounded-xl font-mono text-slate-400 text-lg">
              ... was gonna ... you to ...
            </div>
            <p className="text-xs text-slate-500">
              アインシュタインでも絶対に意味が推測できません。
            </p>
          </div>

          {/* パターン2: ビートのみ */}
          <div className="p-5 rounded-2xl bg-slate-950/80 border border-rose-500/40 space-y-2">
            <span className="text-xs font-bold text-emerald-400 uppercase">パターン 2: ビート（意味の核）のみ</span>
            <div className="p-3 bg-rose-950/30 border border-rose-500/30 rounded-xl font-mono text-rose-300 font-bold text-lg">
              Dad ... ask ... help
            </div>
            <p className="text-xs text-emerald-400 font-bold">
              一発で「父さんが助けを求めている」と分かります！
            </p>
          </div>
        </div>

        {/* コアの教え */}
        <div className="p-5 bg-gradient-to-r from-indigo-950/40 to-slate-950 rounded-2xl border border-indigo-500/30">
          <h4 className="font-bold text-indigo-300 text-sm mb-1">
            🧠 日本人がパニックになる根本原因
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            ネイティブは同じ英文で<strong>3個のボール（ビート）</strong>だけを拾っているのに対し、日本人は接着剤を含む<strong>8個〜11個すべてのボール</strong>を平等にキャッチしようとします。同じ時間で11個のボールを投げられたらパンクして当たり前です。
          </p>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          チャプター3: 3つのステップとアプリの進め方
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 font-black flex items-center justify-center text-sm">
            03
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">
              耳のOSを書き換える3つのステップ
            </h2>
            <p className="text-xs text-slate-400">
              このアプリの練習モードは動画のステップに沿って設計されています。
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
              1
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-200">
                口から先（Level 1 & 2）
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                まずは目でビートを確認し、手拍子やメトロノームに合わせてビート語だけを一定リズムで発声。間の「is going to」などを雑に潰す感覚を体に覚えさせます。
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-rose-600 text-white font-bold flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
              2
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-200">
                耳から先（Level 3 & 4 ラスボス）
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                英文を隠し、爆速のネイティブ音声から「高く・長く・はっきり」飛び込んできた音だけをキャッチ。接着剤を自然に聞き流す耳へと変貌させます。
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-amber-600 text-white font-bold flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
              3
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-200">
                接着剤40個の攻略（ライブラリ活用）
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                英語全体で使われる主要な接着剤は約40個のみ。gonna, wanna, hafta, didja 等の音変化パターンを知っておくだけで、英語の「速さ」に対する恐怖がゼロになります。
              </p>
            </div>
          </div>
        </div>

        {/* スタートアクション */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800">
          <p className="text-xs text-slate-400 font-medium text-center sm:text-left">
            仕組みが理解できたら、今すぐ Level 1 の2ビート特訓を始めましょう！
          </p>
          <button
            onClick={() => onSelectLevel(1)}
            className="w-full sm:w-auto px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-rose-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>特訓をスタートする</span>
          </button>
        </div>
      </section>
    </div>
  );
};
