// アプリ全体で使用する型定義

export type MainAppMode = 'beat' | 'chunk';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Beat Master 用の型定義
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export type Level = 1 | 2 | 3 | 4;
export type Page = 'home' | 'learn' | 'practice' | 'library' | 'progress';
export type ExerciseMode = 'mouth-first' | 'ear-first';

export interface Word {
  text: string;
  isBeat: boolean;
  reduction?: string; // グルーワードの短縮形（表示用）
}

export interface Sentence {
  id: string;
  level: Level;
  words: Word[];
  translation: string; // 日本語訳
}

export interface GlueWord {
  written: string;    // 書き言葉形 (例: "going to")
  spoken: string;     // 話し言葉形 (例: "gonna")
  katakana: string;   // カタカナ発音 (例: "ゴナ")
  category: GlueCategory;
  example: string;    // 例文
  exampleReduced: string; // 短縮形を使った例文
}

export type GlueCategory =
  | 'verb-contraction'
  | 'be-verb'
  | 'modal'
  | 'article'
  | 'preposition'
  | 'conjunction'
  | 'pronoun'
  | 'assimilation';

export interface LevelProgress {
  completed: number;
  total: number;
  correctAnswers: number;
  attempts: number;
  lastPlayed?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Chunk Master 用の型定義
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export type ChunkLevel = 1 | 2 | 3 | 4 | 5;
export type ChunkPage = 'list' | 'quiz' | 'cinema';
export type QuizMode = 'listening' | 'speaking';
export type ListeningSubMode = 'choice' | 'typing';

export interface ChunkExample {
  en: string;
  ja: string;
}

export interface ChunkItem {
  id: string;
  level: ChunkLevel;
  chunk: string;           // 例: "leave it up to them"
  phonetic: string;        // 例: "/liːv ɪt ʌp tə ðəm/"
  katakana: string;        // 例: "リーヴィットアップタゼム"
  meaning: string;         // 例: "彼らに任せる"
  soundPoint: string;      // 音声変化のポイント (連結・脱落・弱形)
  examples: ChunkExample[];
  isMastered?: boolean;
}

export interface CinemaSubtitle {
  id: number;
  speaker: string;
  en: string;
  ja: string;
  usage?: string;          // 語法解説
  nuance?: string;         // ニュアンス解説
  highlightChunk?: string; // 該当セリフ内の重要チャンク
}

export interface CinemaLesson {
  id: string;
  title: string;
  movieTitle: string;
  description: string;
  thumbnail: string;
  subtitles: CinemaSubtitle[];
}
