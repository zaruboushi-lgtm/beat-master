import type { GlueWord } from '../types';

// 英語の「接着剤」機能語 — 約40種
// 参考: 英語音声学・弱形 (weak forms) の研究
export const glueWords: GlueWord[] = [
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // カテゴリ1: 動詞縮約 (going to 系)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    written: 'going to',
    spoken: 'gonna',
    katakana: 'ゴナ',
    category: 'verb-contraction',
    example: "I am going to go.",
    exampleReduced: "I'm gonna go.",
  },
  {
    written: 'want to',
    spoken: 'wanna',
    katakana: 'ワナ',
    category: 'verb-contraction',
    example: "Do you want to eat?",
    exampleReduced: "Do you wanna eat?",
  },
  {
    written: 'have to',
    spoken: 'hafta',
    katakana: 'ハフタ',
    category: 'verb-contraction',
    example: "I have to work.",
    exampleReduced: "I hafta work.",
  },
  {
    written: 'has to',
    spoken: 'hasta',
    katakana: 'ハスタ',
    category: 'verb-contraction',
    example: "She has to leave.",
    exampleReduced: "She hasta leave.",
  },
  {
    written: 'got to',
    spoken: 'gotta',
    katakana: 'ガラ',
    category: 'verb-contraction',
    example: "We have got to move.",
    exampleReduced: "We gotta move.",
  },
  {
    written: 'let me',
    spoken: 'lemme',
    katakana: 'レミ',
    category: 'verb-contraction',
    example: "Let me see.",
    exampleReduced: "Lemme see.",
  },
  {
    written: 'give me',
    spoken: 'gimme',
    katakana: 'ギミ',
    category: 'verb-contraction',
    example: "Give me that.",
    exampleReduced: "Gimme that.",
  },
  {
    written: 'kind of',
    spoken: 'kinda',
    katakana: 'カインダ',
    category: 'verb-contraction',
    example: "It's kind of funny.",
    exampleReduced: "It's kinda funny.",
  },
  {
    written: 'sort of',
    spoken: 'sorta',
    katakana: 'ソーラ',
    category: 'verb-contraction',
    example: "It's sort of hard.",
    exampleReduced: "It's sorta hard.",
  },
  {
    written: 'out of',
    spoken: 'outta',
    katakana: 'アウタ',
    category: 'verb-contraction',
    example: "Get out of here.",
    exampleReduced: "Get outta here.",
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // カテゴリ2: be動詞の弱形
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    written: 'is',
    spoken: "'s / iz",
    katakana: 'ズ（ほぼ消える）',
    category: 'be-verb',
    example: "He is here.",
    exampleReduced: "He's here.",
  },
  {
    written: 'are',
    spoken: "'re / ə",
    katakana: 'ア（弱く）',
    category: 'be-verb',
    example: "They are coming.",
    exampleReduced: "They're coming.",
  },
  {
    written: 'am',
    spoken: "'m / əm",
    katakana: 'ム（ほぼ消える）',
    category: 'be-verb',
    example: "I am happy.",
    exampleReduced: "I'm happy.",
  },
  {
    written: 'was',
    spoken: 'wəz',
    katakana: 'ウズ',
    category: 'be-verb',
    example: "He was going.",
    exampleReduced: "He wəz going.",
  },
  {
    written: 'were',
    spoken: 'wər',
    katakana: 'ワ（弱く）',
    category: 'be-verb',
    example: "They were late.",
    exampleReduced: "They wər late.",
  },
  {
    written: 'been',
    spoken: 'bn / bin',
    katakana: 'ビン',
    category: 'be-verb',
    example: "I have been there.",
    exampleReduced: "I've bn there.",
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // カテゴリ3: 助動詞の弱形
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    written: 'will',
    spoken: "'ll / əl",
    katakana: 'ル（弱く）',
    category: 'modal',
    example: "I will help you.",
    exampleReduced: "I'll help you.",
  },
  {
    written: 'would',
    spoken: "'d / əd",
    katakana: 'ド（ほぼ消える）',
    category: 'modal',
    example: "I would go.",
    exampleReduced: "I'd go.",
  },
  {
    written: 'can',
    spoken: 'kən',
    katakana: 'クン',
    category: 'modal',
    example: "I can swim.",
    exampleReduced: "I kən swim.",
  },
  {
    written: 'could',
    spoken: 'kəd',
    katakana: 'クド',
    category: 'modal',
    example: "You could try.",
    exampleReduced: "You kəd try.",
  },
  {
    written: 'should',
    spoken: 'shəd',
    katakana: 'シュド',
    category: 'modal',
    example: "We should ask.",
    exampleReduced: "We shəd ask.",
  },
  {
    written: 'do',
    spoken: 'də',
    katakana: 'ダ（弱く）',
    category: 'modal',
    example: "Do you know?",
    exampleReduced: "Də you know?",
  },
  {
    written: 'have',
    spoken: "'ve / həv",
    katakana: 'ヴ（弱く）',
    category: 'modal',
    example: "They have left.",
    exampleReduced: "They've left.",
  },
  {
    written: 'had',
    spoken: "'d / həd",
    katakana: 'ド（弱く）',
    category: 'modal',
    example: "We had finished.",
    exampleReduced: "We'd finished.",
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // カテゴリ4: 冠詞
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    written: 'a',
    spoken: 'ə',
    katakana: 'ア（弱く）',
    category: 'article',
    example: "I saw a dog.",
    exampleReduced: "I saw ə dog.",
  },
  {
    written: 'an',
    spoken: 'ən',
    katakana: 'ン',
    category: 'article',
    example: "Eat an apple.",
    exampleReduced: "Eat ən apple.",
  },
  {
    written: 'the',
    spoken: 'ðə / ðɪ',
    katakana: 'ザ / ジ',
    category: 'article',
    example: "Look at the moon.",
    exampleReduced: "Look at ðə moon.",
  },
  {
    written: 'some',
    spoken: 'səm',
    katakana: 'サム（弱く）',
    category: 'article',
    example: "Give me some water.",
    exampleReduced: "Give me səm water.",
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // カテゴリ5: 前置詞の弱形
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    written: 'to',
    spoken: 'tə',
    katakana: 'タ / ト（弱く）',
    category: 'preposition',
    example: "Go to work.",
    exampleReduced: "Go tə work.",
  },
  {
    written: 'for',
    spoken: 'fər',
    katakana: 'ファ（弱く）',
    category: 'preposition',
    example: "This is for you.",
    exampleReduced: "This is fər you.",
  },
  {
    written: 'of',
    spoken: 'əv',
    katakana: 'オ（ほぼ消える）',
    category: 'preposition',
    example: "A cup of tea.",
    exampleReduced: "A cup əv tea.",
  },
  {
    written: 'at',
    spoken: 'ət',
    katakana: 'ット',
    category: 'preposition',
    example: "Home at six.",
    exampleReduced: "Home ət six.",
  },
  {
    written: 'from',
    spoken: 'frəm',
    katakana: 'フラム',
    category: 'preposition',
    example: "Coming from London.",
    exampleReduced: "Coming frəm London.",
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // カテゴリ6: 接続詞の弱形
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    written: 'and',
    spoken: "ən / 'n",
    katakana: 'ン',
    category: 'conjunction',
    example: "Bread and butter.",
    exampleReduced: "Bread 'n butter.",
  },
  {
    written: 'or',
    spoken: 'ər',
    katakana: 'ア（弱く）',
    category: 'conjunction',
    example: "Tea or coffee?",
    exampleReduced: "Tea ər coffee?",
  },
  {
    written: 'but',
    spoken: 'bət',
    katakana: 'バッ',
    category: 'conjunction',
    example: "Nice but expensive.",
    exampleReduced: "Nice bət expensive.",
  },
  {
    written: 'than',
    spoken: 'ðən',
    katakana: 'ザン（弱く）',
    category: 'conjunction',
    example: "Bigger than that.",
    exampleReduced: "Bigger ðən that.",
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // カテゴリ7: 代名詞の弱形
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    written: 'him',
    spoken: 'ɪm',
    katakana: 'イム（弱く）',
    category: 'pronoun',
    example: "Tell him now.",
    exampleReduced: "Tell ɪm now.",
  },
  {
    written: 'her',
    spoken: 'ər',
    katakana: 'ア（弱く）',
    category: 'pronoun',
    example: "Tell her now.",
    exampleReduced: "Tell ər now.",
  },
  {
    written: 'them',
    spoken: "ðəm / 'em",
    katakana: 'ゥム / ェム',
    category: 'pronoun',
    example: "Give it to them.",
    exampleReduced: "Give it to 'em.",
  },
  {
    written: 'you',
    spoken: 'yə',
    katakana: 'ヤ（弱く）',
    category: 'pronoun',
    example: "How are you?",
    exampleReduced: "How are yə?",
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // カテゴリ8: 同化・融合 (Assimilation)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    written: 'did you',
    spoken: 'didja',
    katakana: 'ディジャ',
    category: 'assimilation',
    example: "Did you eat?",
    exampleReduced: "Didja eat?",
  },
  {
    written: 'would you',
    spoken: 'wouldja',
    katakana: 'ウッジャ',
    category: 'assimilation',
    example: "Would you help?",
    exampleReduced: "Wouldja help?",
  },
  {
    written: 'could have',
    spoken: 'coulda',
    katakana: 'クダ',
    category: 'assimilation',
    example: "You could have tried.",
    exampleReduced: "You coulda tried.",
  },
  {
    written: 'should have',
    spoken: 'shoulda',
    katakana: 'シュダ',
    category: 'assimilation',
    example: "You should have called.",
    exampleReduced: "You shoulda called.",
  },
  {
    written: 'would have',
    spoken: 'woulda',
    katakana: 'ウダ',
    category: 'assimilation',
    example: "I would have gone.",
    exampleReduced: "I woulda gone.",
  },
];

// カテゴリの日本語ラベル
export const categoryLabels: Record<string, string> = {
  'verb-contraction': '動詞縮約（gonna系）',
  'be-verb': 'be動詞の弱形',
  'modal': '助動詞の弱形',
  'article': '冠詞',
  'preposition': '前置詞の弱形',
  'conjunction': '接続詞の弱形',
  'pronoun': '代名詞の弱形',
  'assimilation': '同化・融合形',
};
