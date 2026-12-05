import type { Sentence } from '../types';

// 練習用センテンスデータ
// ビートワード (isBeat: true) = 名詞・主動詞・形容詞・内容副詞
// グルーワード (isBeat: false) = 助動詞・前置詞・冠詞・機能語

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Level 1: 2ビート（口から先）
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const level1Sentences: Sentence[] = [
  {
    id: 'l1-01',
    level: 1,
    words: [
      { text: 'Tom', isBeat: true },
      { text: 'gets', isBeat: false },
      { text: 'drinks.', isBeat: true },
    ],
    translation: 'トムが飲み物を取ってくる。',
  },
  {
    id: 'l1-02',
    level: 1,
    words: [
      { text: 'She', isBeat: true },
      { text: 'needs', isBeat: false },
      { text: 'help.', isBeat: true },
    ],
    translation: '彼女は助けが必要だ。',
  },
  {
    id: 'l1-03',
    level: 1,
    words: [
      { text: 'Dogs', isBeat: true },
      { text: 'can', isBeat: false },
      { text: 'run.', isBeat: true },
    ],
    translation: '犬は走れる。',
  },
  {
    id: 'l1-04',
    level: 1,
    words: [
      { text: 'He', isBeat: true },
      { text: 'loves', isBeat: false },
      { text: 'food.', isBeat: true },
    ],
    translation: '彼は食べ物が大好きだ。',
  },
  {
    id: 'l1-05',
    level: 1,
    words: [
      { text: 'Kids', isBeat: true },
      { text: 'need', isBeat: false },
      { text: 'sleep.', isBeat: true },
    ],
    translation: '子供たちには睡眠が必要だ。',
  },
  {
    id: 'l1-06',
    level: 1,
    words: [
      { text: 'She', isBeat: true },
      { text: 'can', isBeat: false },
      { text: 'cook.', isBeat: true },
    ],
    translation: '彼女は料理ができる。',
  },
  {
    id: 'l1-07',
    level: 1,
    words: [
      { text: 'Tom', isBeat: true },
      { text: 'wants', isBeat: false },
      { text: 'tea.', isBeat: true },
    ],
    translation: 'トムはお茶が飲みたい。',
  },
  {
    id: 'l1-08',
    level: 1,
    words: [
      { text: 'He', isBeat: true },
      { text: 'reads', isBeat: false },
      { text: 'books.', isBeat: true },
    ],
    translation: '彼は本を読む。',
  },
  {
    id: 'l1-09',
    level: 1,
    words: [
      { text: 'Birds', isBeat: true },
      { text: 'can', isBeat: false },
      { text: 'fly.', isBeat: true },
    ],
    translation: '鳥は飛べる。',
  },
  {
    id: 'l1-10',
    level: 1,
    words: [
      { text: 'She', isBeat: true },
      { text: 'needs', isBeat: false },
      { text: 'rest.', isBeat: true },
    ],
    translation: '彼女は休息が必要だ。',
  },
  {
    id: 'l1-11',
    level: 1,
    words: [
      { text: 'He', isBeat: true },
      { text: 'can', isBeat: false },
      { text: 'swim.', isBeat: true },
    ],
    translation: '彼は泳げる。',
  },
  {
    id: 'l1-12',
    level: 1,
    words: [
      { text: 'Cats', isBeat: true },
      { text: 'like', isBeat: false },
      { text: 'fish.', isBeat: true },
    ],
    translation: '猫は魚が好きだ。',
  },
  {
    id: 'l1-13',
    level: 1,
    words: [
      { text: 'Tom', isBeat: true },
      { text: 'plays', isBeat: false },
      { text: 'guitar.', isBeat: true },
    ],
    translation: 'トムはギターを弾く。',
  },
  {
    id: 'l1-14',
    level: 1,
    words: [
      { text: 'She', isBeat: true },
      { text: 'loves', isBeat: false },
      { text: 'music.', isBeat: true },
    ],
    translation: '彼女は音楽が大好きだ。',
  },
  {
    id: 'l1-15',
    level: 1,
    words: [
      { text: 'He', isBeat: true },
      { text: 'works', isBeat: false },
      { text: 'hard.', isBeat: true },
    ],
    translation: '彼は一生懸命働く。',
  },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Level 2: 3ビート（口から先）
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const level2Sentences: Sentence[] = [
  {
    id: 'l2-01',
    level: 2,
    words: [
      { text: 'Bob', isBeat: true },
      { text: 'is', isBeat: false, reduction: "'s" },
      { text: 'going', isBeat: false, reduction: 'gonna' },
      { text: 'to', isBeat: false },
      { text: 'come', isBeat: true },
      { text: 'to', isBeat: false },
      { text: 'the', isBeat: false },
      { text: 'gym.', isBeat: true },
    ],
    translation: 'ボブはジムに来る予定だ。',
  },
  {
    id: 'l2-02',
    level: 2,
    words: [
      { text: 'She', isBeat: true },
      { text: 'wants', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'find', isBeat: true },
      { text: 'a', isBeat: false },
      { text: 'good', isBeat: false },
      { text: 'job.', isBeat: true },
    ],
    translation: '彼女は良い仕事を見つけたい。',
  },
  {
    id: 'l2-03',
    level: 2,
    words: [
      { text: 'He', isBeat: true },
      { text: 'needs', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'buy', isBeat: true },
      { text: 'some', isBeat: false },
      { text: 'food.', isBeat: true },
    ],
    translation: '彼は食べ物を買う必要がある。',
  },
  {
    id: 'l2-04',
    level: 2,
    words: [
      { text: 'Tom', isBeat: true },
      { text: 'is', isBeat: false, reduction: "'s" },
      { text: 'going', isBeat: false, reduction: 'gonna' },
      { text: 'to', isBeat: false },
      { text: 'see', isBeat: true },
      { text: 'a', isBeat: false },
      { text: 'movie.', isBeat: true },
    ],
    translation: 'トムは映画を見に行く。',
  },
  {
    id: 'l2-05',
    level: 2,
    words: [
      { text: "She's", isBeat: true },
      { text: 'gonna', isBeat: false },
      { text: 'call', isBeat: true },
      { text: 'her', isBeat: false },
      { text: 'mom.', isBeat: true },
    ],
    translation: '彼女はお母さんに電話するつもりだ。',
  },
  {
    id: 'l2-06',
    level: 2,
    words: [
      { text: 'They', isBeat: true },
      { text: 'want', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'go', isBeat: true },
      { text: 'to', isBeat: false },
      { text: 'school.', isBeat: true },
    ],
    translation: '彼らは学校に行きたい。',
  },
  {
    id: 'l2-07',
    level: 2,
    words: [
      { text: "He's", isBeat: true },
      { text: 'gonna', isBeat: false },
      { text: 'learn', isBeat: true },
      { text: 'to', isBeat: false },
      { text: 'drive.', isBeat: true },
    ],
    translation: '彼は運転を習う予定だ。',
  },
  {
    id: 'l2-08',
    level: 2,
    words: [
      { text: 'Tom', isBeat: true },
      { text: 'needs', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'get', isBeat: true },
      { text: 'some', isBeat: false },
      { text: 'rest.', isBeat: true },
    ],
    translation: 'トムは少し休む必要がある。',
  },
  {
    id: 'l2-09',
    level: 2,
    words: [
      { text: 'She', isBeat: true },
      { text: 'decided', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'take', isBeat: true },
      { text: 'a', isBeat: false },
      { text: 'break.', isBeat: true },
    ],
    translation: '彼女は休憩を取ることにした。',
  },
  {
    id: 'l2-10',
    level: 2,
    words: [
      { text: 'He', isBeat: true },
      { text: 'wants', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'start', isBeat: true },
      { text: 'a', isBeat: false },
      { text: 'band.', isBeat: true },
    ],
    translation: '彼はバンドを始めたい。',
  },
  {
    id: 'l2-11',
    level: 2,
    words: [
      { text: 'Tom', isBeat: true },
      { text: 'is', isBeat: false, reduction: "'s" },
      { text: 'going', isBeat: false, reduction: 'gonna' },
      { text: 'to', isBeat: false },
      { text: 'cook', isBeat: true },
      { text: 'dinner.', isBeat: true },
    ],
    translation: 'トムは夕食を作る予定だ。',
  },
  {
    id: 'l2-12',
    level: 2,
    words: [
      { text: 'She', isBeat: true },
      { text: 'needs', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'do', isBeat: true },
      { text: 'some', isBeat: false },
      { text: 'work.', isBeat: true },
    ],
    translation: '彼女は仕事をする必要がある。',
  },
  {
    id: 'l2-13',
    level: 2,
    words: [
      { text: "He's", isBeat: true },
      { text: 'gonna', isBeat: false },
      { text: 'meet', isBeat: true },
      { text: 'his', isBeat: false },
      { text: 'friends.', isBeat: true },
    ],
    translation: '彼は友達に会う予定だ。',
  },
  {
    id: 'l2-14',
    level: 2,
    words: [
      { text: 'Kids', isBeat: true },
      { text: 'need', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'drink', isBeat: true },
      { text: 'some', isBeat: false },
      { text: 'water.', isBeat: true },
    ],
    translation: '子供たちは水を飲む必要がある。',
  },
  {
    id: 'l2-15',
    level: 2,
    words: [
      { text: 'Tom', isBeat: true },
      { text: 'wants', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'learn', isBeat: true },
      { text: 'English.', isBeat: true },
    ],
    translation: 'トムは英語を学びたい。',
  },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Level 3: 3ビート（耳から先）
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const level3Sentences: Sentence[] = [
  {
    id: 'l3-01',
    level: 3,
    words: [
      { text: 'Dad', isBeat: true },
      { text: 'was', isBeat: false, reduction: 'wəz' },
      { text: 'gonna', isBeat: false },
      { text: 'ask', isBeat: true },
      { text: 'for', isBeat: false },
      { text: 'help.', isBeat: true },
    ],
    translation: '父が助けを求めようとしていた。',
  },
  {
    id: 'l3-02',
    level: 3,
    words: [
      { text: "She's", isBeat: true },
      { text: 'going', isBeat: false, reduction: 'gonna' },
      { text: 'to', isBeat: false },
      { text: 'find', isBeat: true },
      { text: 'a', isBeat: false },
      { text: 'new', isBeat: false },
      { text: 'place.', isBeat: true },
    ],
    translation: '彼女は新しい場所を見つけるつもりだ。',
  },
  {
    id: 'l3-03',
    level: 3,
    words: [
      { text: 'He', isBeat: true },
      { text: 'decided', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'change', isBeat: true },
      { text: 'his', isBeat: false },
      { text: 'plans.', isBeat: true },
    ],
    translation: '彼は計画を変えることにした。',
  },
  {
    id: 'l3-04',
    level: 3,
    words: [
      { text: 'Tom', isBeat: true },
      { text: 'is', isBeat: false, reduction: "'s" },
      { text: 'going', isBeat: false, reduction: 'gonna' },
      { text: 'to', isBeat: false },
      { text: 'start', isBeat: true },
      { text: 'a', isBeat: false },
      { text: 'business.', isBeat: true },
    ],
    translation: 'トムはビジネスを始める予定だ。',
  },
  {
    id: 'l3-05',
    level: 3,
    words: [
      { text: 'She', isBeat: true },
      { text: 'needs', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'tell', isBeat: true },
      { text: 'the', isBeat: false },
      { text: 'truth.', isBeat: true },
    ],
    translation: '彼女は真実を言う必要がある。',
  },
  {
    id: 'l3-06',
    level: 3,
    words: [
      { text: "He's", isBeat: true },
      { text: 'gonna', isBeat: false },
      { text: 'quit', isBeat: true },
      { text: 'his', isBeat: false },
      { text: 'job.', isBeat: true },
    ],
    translation: '彼は仕事を辞める予定だ。',
  },
  {
    id: 'l3-07',
    level: 3,
    words: [
      { text: 'Mom', isBeat: true },
      { text: 'is', isBeat: false, reduction: "'s" },
      { text: 'going', isBeat: false, reduction: 'gonna' },
      { text: 'to', isBeat: false },
      { text: 'visit', isBeat: true },
      { text: 'soon.', isBeat: true },
    ],
    translation: 'お母さんがもうすぐ来る予定だ。',
  },
  {
    id: 'l3-08',
    level: 3,
    words: [
      { text: 'She', isBeat: true },
      { text: 'wants', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'see', isBeat: true },
      { text: 'the', isBeat: false },
      { text: 'world.', isBeat: true },
    ],
    translation: '彼女は世界を見たい。',
  },
  {
    id: 'l3-09',
    level: 3,
    words: [
      { text: 'He', isBeat: true },
      { text: "gonna", isBeat: false },
      { text: 'try', isBeat: true },
      { text: 'something', isBeat: false },
      { text: 'different.', isBeat: true },
    ],
    translation: '彼は何か違うことを試みる予定だ。',
  },
  {
    id: 'l3-10',
    level: 3,
    words: [
      { text: 'Tom', isBeat: true },
      { text: 'decided', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'move', isBeat: true },
      { text: 'downtown.', isBeat: true },
    ],
    translation: 'トムは繁華街に引っ越すことにした。',
  },
  {
    id: 'l3-11',
    level: 3,
    words: [
      { text: "She's", isBeat: true },
      { text: 'going', isBeat: false, reduction: 'gonna' },
      { text: 'to', isBeat: false },
      { text: 'run', isBeat: true },
      { text: 'a', isBeat: false },
      { text: 'marathon.', isBeat: true },
    ],
    translation: '彼女はマラソンを走る予定だ。',
  },
  {
    id: 'l3-12',
    level: 3,
    words: [
      { text: 'He', isBeat: true },
      { text: 'needs', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'fix', isBeat: true },
      { text: 'the', isBeat: false },
      { text: 'problem.', isBeat: true },
    ],
    translation: '彼は問題を解決する必要がある。',
  },
  {
    id: 'l3-13',
    level: 3,
    words: [
      { text: 'Dad', isBeat: true },
      { text: 'is', isBeat: false, reduction: "'s" },
      { text: 'going', isBeat: false, reduction: 'gonna' },
      { text: 'to', isBeat: false },
      { text: 'retire', isBeat: true },
      { text: 'soon.', isBeat: true },
    ],
    translation: '父はもうすぐ定年退職する。',
  },
  {
    id: 'l3-14',
    level: 3,
    words: [
      { text: 'She', isBeat: true },
      { text: 'wants', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'travel', isBeat: true },
      { text: 'abroad.', isBeat: true },
    ],
    translation: '彼女は海外旅行がしたい。',
  },
  {
    id: 'l3-15',
    level: 3,
    words: [
      { text: "He's", isBeat: true },
      { text: 'gonna', isBeat: false },
      { text: 'open', isBeat: true },
      { text: 'a', isBeat: false },
      { text: 'restaurant.', isBeat: true },
    ],
    translation: '彼はレストランを開く予定だ。',
  },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Level 4: 4ビート ラスボス（耳から先）
// 動画の例文を含む
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const level4Sentences: Sentence[] = [
  {
    // 動画のラスボス例文
    id: 'l4-01',
    level: 4,
    words: [
      { text: 'Dad', isBeat: true },
      { text: 'was', isBeat: false, reduction: 'wəz' },
      { text: 'gonna', isBeat: false },
      { text: 'ask', isBeat: true },
      { text: 'you', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'come', isBeat: true },
      { text: 'to', isBeat: false },
      { text: 'the', isBeat: false },
      { text: 'party.', isBeat: true },
    ],
    translation: '父があなたにパーティーに来るよう頼もうとしていた。',
  },
  {
    // 動画のLevel3例文
    id: 'l4-02',
    level: 4,
    words: [
      { text: 'Dad', isBeat: true },
      { text: 'was', isBeat: false, reduction: 'wəz' },
      { text: 'gonna', isBeat: false },
      { text: 'ask', isBeat: true },
      { text: 'you', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'help.', isBeat: true },
    ],
    translation: '父があなたに助けを頼もうとしていた。',
  },
  {
    id: 'l4-03',
    level: 4,
    words: [
      { text: "She's", isBeat: true },
      { text: 'going', isBeat: false, reduction: 'gonna' },
      { text: 'to', isBeat: false },
      { text: 'need', isBeat: true },
      { text: 'you', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'help', isBeat: true },
      { text: 'her', isBeat: false },
      { text: 'move.', isBeat: true },
    ],
    translation: '彼女は引っ越しを手伝ってほしいはずだ。',
  },
  {
    id: 'l4-04',
    level: 4,
    words: [
      { text: "He's", isBeat: true },
      { text: 'gonna', isBeat: false },
      { text: 'want', isBeat: true },
      { text: 'you', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'bring', isBeat: true },
      { text: 'some', isBeat: false },
      { text: 'food.', isBeat: true },
    ],
    translation: '彼は食べ物を持ってきてほしいはずだ。',
  },
  {
    id: 'l4-05',
    level: 4,
    words: [
      { text: 'Tom', isBeat: true },
      { text: 'asked', isBeat: false },
      { text: 'her', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'help', isBeat: true },
      { text: 'him', isBeat: false },
      { text: 'find', isBeat: true },
      { text: 'a', isBeat: false },
      { text: 'house.', isBeat: true },
    ],
    translation: 'トムは家を探すのを手伝ってほしいと頼んだ。',
  },
  {
    id: 'l4-06',
    level: 4,
    words: [
      { text: 'She', isBeat: true },
      { text: 'decided', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'tell', isBeat: true },
      { text: 'everyone', isBeat: true },
      { text: 'to', isBeat: false },
      { text: 'leave.', isBeat: true },
    ],
    translation: '彼女は全員に去るよう言うことにした。',
  },
  {
    id: 'l4-07',
    level: 4,
    words: [
      { text: 'He', isBeat: true },
      { text: 'needs', isBeat: false },
      { text: 'you', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'come', isBeat: true },
      { text: 'and', isBeat: false },
      { text: 'help', isBeat: true },
      { text: 'him', isBeat: false },
      { text: 'cook.', isBeat: true },
    ],
    translation: '彼は料理を手伝いに来てほしい。',
  },
  {
    id: 'l4-08',
    level: 4,
    words: [
      { text: 'Tom', isBeat: true },
      { text: 'is', isBeat: false, reduction: "'s" },
      { text: 'going', isBeat: false, reduction: 'gonna' },
      { text: 'to', isBeat: false },
      { text: 'call', isBeat: true },
      { text: 'her', isBeat: false },
      { text: 'and', isBeat: false },
      { text: 'ask', isBeat: true },
      { text: 'for', isBeat: false },
      { text: 'help.', isBeat: true },
    ],
    translation: 'トムは彼女に電話して助けを求める予定だ。',
  },
  {
    id: 'l4-09',
    level: 4,
    words: [
      { text: 'She', isBeat: true },
      { text: 'wants', isBeat: false },
      { text: 'him', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'bring', isBeat: true },
      { text: 'his', isBeat: false },
      { text: 'dog', isBeat: true },
      { text: 'along.', isBeat: true },
    ],
    translation: '彼女は彼に犬も連れてきてほしい。',
  },
  {
    id: 'l4-10',
    level: 4,
    words: [
      { text: 'He', isBeat: true },
      { text: 'asked', isBeat: false },
      { text: 'her', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'meet', isBeat: true },
      { text: 'him', isBeat: false },
      { text: 'at', isBeat: false },
      { text: 'the', isBeat: false },
      { text: 'gym.', isBeat: true },
    ],
    translation: '彼は彼女にジムで会おうと頼んだ。',
  },
  {
    id: 'l4-11',
    level: 4,
    words: [
      { text: "Tom's", isBeat: true },
      { text: 'gonna', isBeat: false },
      { text: 'need', isBeat: true },
      { text: 'her', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'stay', isBeat: true },
      { text: 'and', isBeat: false },
      { text: 'watch.', isBeat: true },
    ],
    translation: 'トムは彼女に残って見守ってもらう必要があるだろう。',
  },
  {
    id: 'l4-12',
    level: 4,
    words: [
      { text: 'She', isBeat: true },
      { text: 'is', isBeat: false, reduction: "'s" },
      { text: 'going', isBeat: false, reduction: 'gonna' },
      { text: 'to', isBeat: false },
      { text: 'ask', isBeat: true },
      { text: 'her', isBeat: false },
      { text: 'friend', isBeat: true },
      { text: 'to', isBeat: false },
      { text: 'drive', isBeat: true },
      { text: 'her', isBeat: false },
      { text: 'home.', isBeat: false },
    ],
    translation: '彼女は友人に家まで送ってもらうようお願いする予定だ。',
  },
  {
    id: 'l4-13',
    level: 4,
    words: [
      { text: 'He', isBeat: true },
      { text: 'decided', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'tell', isBeat: true },
      { text: 'them', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'start', isBeat: true },
      { text: 'the', isBeat: false },
      { text: 'meeting.', isBeat: true },
    ],
    translation: '彼は彼らに会議を始めるよう伝えることにした。',
  },
  {
    id: 'l4-14',
    level: 4,
    words: [
      { text: "He's", isBeat: true },
      { text: 'asked', isBeat: false },
      { text: 'his', isBeat: false },
      { text: 'friend', isBeat: true },
      { text: 'to', isBeat: false },
      { text: 'help', isBeat: true },
      { text: 'him', isBeat: false },
      { text: 'study', isBeat: true },
      { text: 'English.', isBeat: false },
    ],
    translation: '彼は友人に英語の勉強を手伝ってもらうよう頼んだ。',
  },
  {
    id: 'l4-15',
    level: 4,
    words: [
      { text: "She's", isBeat: true },
      { text: 'gonna', isBeat: false },
      { text: 'need', isBeat: true },
      { text: 'him', isBeat: false },
      { text: 'to', isBeat: false },
      { text: 'fix', isBeat: true },
      { text: 'the', isBeat: false },
      { text: 'computer.', isBeat: true },
    ],
    translation: '彼女は彼にコンピューターを直してもらう必要があるだろう。',
  },
];

// 全センテンスを結合
export const allSentences: Sentence[] = [
  ...level1Sentences,
  ...level2Sentences,
  ...level3Sentences,
  ...level4Sentences,
];

// レベル別に取得
export const getSentencesByLevel = (level: number): Sentence[] =>
  allSentences.filter((s) => s.level === level);

// センテンスの全テキストを結合して返す
export const getSentenceText = (sentence: Sentence): string =>
  sentence.words.map((w) => w.text).join(' ');

// ビートワードのみを返す
export const getBeatWords = (sentence: Sentence): string[] =>
  sentence.words.filter((w) => w.isBeat).map((w) => w.text.replace(/[.,!?]/, ''));
