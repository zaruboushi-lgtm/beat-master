import React from 'react';
import type { Page, Level } from '../types';
import { useProgressStore } from '../store/progressStore';
import { 
  Play, 
  Sparkles, 
  ArrowRight, 
  BookOpen
} from 'lucide-react';

interface HomeProps {
  onNavigate: (page: Page) => void;
  onSelectLevel: (level: Level) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, onSelectLevel }) => {
  const { levelProgress } = useProgressStore();

  const levels: { level: Level; title: string; subtitle: string; beats: number; desc: string; icon: string }[] = [
    {
      level: 1,
      title: 'Level 1: 2ビート基礎',
      subtitle: '口から先・骨格の体感',
      beats: 2,
      desc: 'Tom・come のリズムを体に刻み、間の "is going to" を雑に潰す感覚を掴む。',
      icon: '🌱',
    },
    {
      level: 2,
      title: 'Level 2: 3ビート展開',
      subtitle: '口から先・ビートの自力発見',
      beats: 3,
      desc: 'Bob is gonna come to the gym から3つのビートを自力で特定し、口で仕上げる。',
      icon: '🌿',
    },
    {
      level: 3,
      title: 'Level 3: 3ビート実践',
      subtitle: '耳から先・ブラインドテスト',
      beats: 3,
      desc: '文を見ずにネイティブの爆速音声から「高く長い音」だけを耳でキャッチ！',
      icon: '⚡',
    },
    {
      level: 4,
      title: 'Level 4: ラスボス（4ビート）',
      subtitle: '動画クライマックス完全再現',
      beats: 4,
      desc: '「Dad was gonna ask you to come to the party」11単語の爆速文を4拍で攻略！',
      icon: '🔥',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
      {/* ヒーローセクション */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/30 p-8 md:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>YouTube登録者18万人・英語のD式メソッド完全アプリ化</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
            英語が速いんじゃない。<br />
            あなたの<span className="bg-gradient-to-r from-rose-400 to-amber-300 bg-clip-text text-transparent">「聞き方が逆」</span>なだけ。
          </h1>

          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            日本人はすべての単語を「平等」に聞き取ろうとしてパンクします。<br className="hidden md:inline" />
            英語はメトロノームのように重要な単語だけでビートを刻む<strong className="text-white">「超不平等な言語」</strong>です。
            間の接着剤（約40種）を捨て、ビートだけを拾う耳のOSをインストールしましょう！
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('learn')}
              className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-base shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
            >
              <BookOpen className="w-5 h-5" />
              <span>まずは仕組みを理解する</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onSelectLevel(1)}
              className="px-6 py-3.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-base shadow-lg shadow-rose-600/30 flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>Level 1 から特訓を始める</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3つのパラダイムシフト */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-2xl">
            🛑
          </div>
          <h3 className="font-bold text-lg text-slate-100">全部聞き取るな</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            イギリス人のベテラン講師も「全単語を聞こうとしたらネイティブでも無理」と断言。意味の核となる単語以外は聞き流してOK。
          </p>
        </div>

        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-2xl">
            ⏱️
          </div>
          <h3 className="font-bold text-lg text-slate-100">時間はビートで決まる</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            3単語の文も8単語の文も、ビート数が同じなら発声時間は全く同じ。間の単語は無理やりねじ込まれて超速で潰れる構造です。
          </p>
        </div>

        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-2xl">
            🧪
          </div>
          <h3 className="font-bold text-lg text-slate-100">接着剤はたった40種</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            速すぎて聞こえない「接着剤（is, wanna, to, for等）」は英語全体で約40個しかありません。パターンを網羅すれば怖くない！
          </p>
        </div>
      </section>

      {/* 4段階のトレーニングコース */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              🎯 4段階ビート・トレーニング
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              動画で実践されたワークを順にクリアして、耳のOSを書き換えよう
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {levels.map((item) => {
            const progress = levelProgress[item.level];
            const percent = Math.min(100, Math.round((progress.completed / 15) * 100));

            return (
              <div
                key={item.level}
                onClick={() => onSelectLevel(item.level)}
                className="group relative bg-slate-900/80 hover:bg-slate-800/80 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-indigo-500/10"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{item.icon}</span>
                    <div>
                      <div className="inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-indigo-500/20 text-indigo-300 mb-1">
                        {item.beats} BEATS
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-rose-400 font-semibold">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-bold text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                    {progress.completed} / 15 問
                  </span>
                </div>

                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  {item.desc}
                </p>

                {/* プログレスバー */}
                <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between gap-3">
                  <div className="flex-1 bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className="bg-gradient-to-r from-rose-500 to-indigo-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 font-bold">
                    {percent}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 接着剤ライブラリへのショートカットバナー */}
      <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-2xl">
            📚
          </div>
          <div>
            <h3 className="font-bold text-white">接着剤40種・完全ライブラリ</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              gonna, wanna, hafta から前置詞・助動詞の弱形まで、音の変化とカタカナ目安を全収録。
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('library')}
          className="w-full sm:w-auto px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-xl font-bold text-sm border border-amber-500/30 transition-all cursor-pointer whitespace-nowrap"
        >
          ライブラリを見る →
        </button>
      </section>
    </div>
  );
};
