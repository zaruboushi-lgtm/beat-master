// 高品質音声エンジン & 英語ストレスタイミング（ビート同期）再生マネージャー

export interface VoiceOption {
  voice: SpeechSynthesisVoice;
  name: string;
  lang: string;
  isNatural: boolean;
}

// 接着剤・機能語の口語リダクション変換辞書（TTSでネイティブ風の崩しを再現）
const reductionMap: [RegExp, string][] = [
  [/\bis going to\b/gi, 'is gonna'],
  [/\bwas going to\b/gi, 'wuz gonna'],
  [/\bwere going to\b/gi, 'wer gonna'],
  [/\bwant to\b/gi, 'wanna'],
  [/\bwants to\b/gi, 'wansta'],
  [/\bhave to\b/gi, 'hafta'],
  [/\bhas to\b/gi, 'hasta'],
  [/\bgot to\b/gi, 'gotta'],
  [/\bout of\b/gi, 'outta'],
  [/\blet me\b/gi, 'lemme'],
  [/\bgive me\b/gi, 'gimme'],
  [/\bkind of\b/gi, 'kinda'],
  [/\bdid you\b/gi, 'did ya'],
  [/\bwould you\b/gi, 'would ya'],
  [/\bcould have\b/gi, 'coulda'],
  [/\bshould have\b/gi, 'shoulda'],
  [/\bwould have\b/gi, 'woulda'],
  [/\bask you to\b/gi, 'ask ya ta'],
  [/\bto the\b/gi, 'tuh thuh'],
  [/\bfor a\b/gi, 'fer uh'],
  [/\bcan\b/gi, 'kuhn'],
];

class AudioManager {
  private audioCtx: AudioContext | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private selectedVoice: SpeechSynthesisVoice | null = null;
  private onVoicesChangedCallbacks: (() => void)[] = [];

  constructor() {
    this.initVoices();
  }

  private initVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const load = () => {
      const allVoices = window.speechSynthesis.getVoices();
      if (allVoices.length > 0) {
        this.voices = allVoices.filter((v) => v.lang.startsWith('en'));
        this.selectedVoice = this.pickBestVoice(this.voices);
        this.onVoicesChangedCallbacks.forEach((cb) => cb());
      }
    };

    load();
    window.speechSynthesis.onvoiceschanged = load;
  }

  // 最も自然で高品質なニューラル/オンラインボイスを優先選択
  private pickBestVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
    if (voices.length === 0) return null;

    // 優先順位: Natural/Online/Neural (Edge, Chrome, macOS) -> Google US -> その他
    const natural = voices.find(
      (v) =>
        (v.name.includes('Natural') ||
          v.name.includes('Online') ||
          v.name.includes('Neural') ||
          v.name.includes('Google')) &&
        (v.lang.startsWith('en-US') || v.lang.startsWith('en-GB'))
    );
    if (natural) return natural;

    const enUS = voices.find((v) => v.lang === 'en-US' && !v.localService);
    if (enUS) return enUS;

    const anyEnUS = voices.find((v) => v.lang.startsWith('en-US'));
    if (anyEnUS) return anyEnUS;

    return voices[0] || null;
  }

  getAvailableVoices(): VoiceOption[] {
    return this.voices.map((v) => ({
      voice: v,
      name: v.name,
      lang: v.lang,
      isNatural:
        v.name.includes('Natural') ||
        v.name.includes('Online') ||
        v.name.includes('Neural') ||
        v.name.includes('Google'),
    }));
  }

  setSelectedVoice(voiceName: string) {
    const found = this.voices.find((v) => v.name === voiceName);
    if (found) {
      this.selectedVoice = found;
    }
  }

  getSelectedVoiceName(): string {
    return this.selectedVoice?.name || 'Default';
  }

  onVoicesUpdated(cb: () => void) {
    this.onVoicesChangedCallbacks.push(cb);
  }

  private getAudioContext(): AudioContext {
    if (!this.audioCtx) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioCtxClass();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  // ビート打撃音（メトロノーム・ウッドブロック風の心地よい音）
  playBeatClick(frequency: number = 880, duration: number = 0.08, volume: number = 0.4) {
    try {
      const ctx = this.getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + duration);

      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // ignore
    }
  }

  // 正解ファンファーレ
  playSuccessSound() {
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.18, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.22);
      });
    } catch {
      // ignore
    }
  }

  // 不正解音
  playMistakeSound() {
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.25);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch {
      // ignore
    }
  }

  // テキストを口語リダクション（縮約形）に変換
  applyReductions(text: string): string {
    let result = text;
    for (const [pattern, replacement] of reductionMap) {
      result = result.replace(pattern, replacement);
    }
    return result;
  }

  // 1. 通常再生（口語リダクションを自動適用して滑らかに再生）
  speak(
    text: string,
    options: {
      rate?: number;
      pitch?: number;
      applyNaturalReductions?: boolean;
      onStart?: () => void;
      onEnd?: () => void;
    } = {}
  ): Promise<void> {
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window)) {
        resolve();
        return;
      }

      window.speechSynthesis.cancel();

      // リダクション適用で棒読み・機械音感を大幅軽減
      const textToSpeak =
        options.applyNaturalReductions !== false
          ? this.applyReductions(text)
          : text;

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'en-US';
      utterance.rate = options.rate ?? 1.0;
      utterance.pitch = options.pitch ?? 1.0;

      if (this.selectedVoice) {
        utterance.voice = this.selectedVoice;
      }

      utterance.onstart = () => {
        options.onStart?.();
      };

      utterance.onend = () => {
        options.onEnd?.();
        resolve();
      };

      utterance.onerror = () => {
        options.onEnd?.();
        resolve();
      };

      window.speechSynthesis.speak(utterance);
    });
  }

  // 2. 🔥【動画の核心】ストレスタイミング・ビート強調シーケンサー再生
  // ビート語（名詞・動詞等）：高く・長く・はっきり・メトロノーム拍と同期！
  // 接着剤（is gonna, some等）：低く・短く・超高速で潰して滑り込ませる！
  async playStressTimedRhythm(
    words: { text: string; isBeat: boolean; reduction?: string }[],
    options: {
      bpm?: number;
      withClick?: boolean;
      onProgress?: (wordIndex: number) => void;
      onEnd?: () => void;
    } = {}
  ): Promise<void> {
    this.stop();

    const bpm = options.bpm ?? 88;
    const beatIntervalMs = (60 / bpm) * 1000; // 1拍のミリ秒

    // 単語群を「ビート単位（ビート語＋それに付随する接着剤）」にグループ化
    // 例: [Tom] [is going to come] [to the gym]
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      options.onProgress?.(i);

      if (word.isBeat) {
        // ビート語：メトロノーム打撃音を鳴らし、高く・明瞭に発音
        if (options.withClick !== false) {
          this.playBeatClick(950, 0.09, 0.45);
        }

        await new Promise<void>((resolve) => {
          const cleanText = word.text.replace(/[.,!?]/g, '');
          const utt = new SpeechSynthesisUtterance(cleanText);
          utt.lang = 'en-US';
          utt.rate = 0.92; // 堂々と長めに
          utt.pitch = 1.15; // 高く・はっきり
          utt.volume = 1.0;
          if (this.selectedVoice) utt.voice = this.selectedVoice;

          utt.onend = () => resolve();
          utt.onerror = () => resolve();

          window.speechSynthesis.speak(utt);
        });

        // ビートの余韻（次の音節まで一定リズムを維持）
        await new Promise((r) => setTimeout(r, Math.max(120, beatIntervalMs * 0.35)));
      } else {
        // 接着剤：低く、短く、早口（1.35x）、音量控えめで潰す！
        const reducedText = word.reduction || this.applyReductions(word.text);
        await new Promise<void>((resolve) => {
          const utt = new SpeechSynthesisUtterance(reducedText);
          utt.lang = 'en-US';
          utt.rate = 1.35; // ギュッとねじ込む高速
          utt.pitch = 0.92; // 低めのピッチ
          utt.volume = 0.65; // 控えめの音量
          if (this.selectedVoice) utt.voice = this.selectedVoice;

          utt.onend = () => resolve();
          utt.onerror = () => resolve();

          window.speechSynthesis.speak(utt);
        });

        // 接着剤の後は間髪入れずに次へ
        await new Promise((r) => setTimeout(r, 40));
      }
    }

    options.onEnd?.();
  }

  // 3. メトロノーム・オーバーレイ再生
  // 音声を通常再生しながら、ビート間隔に合わせてメトロノームクリックを並行して鳴らす
  async playWithMetronomeOverlay(
    text: string,
    beatCount: number,
    options: { rate?: number; onEnd?: () => void } = {}
  ): Promise<void> {
    this.stop();

    const rate = options.rate ?? 1.0;
    // 発声時間の概算に基づいてメトロノームの間隔を算出
    // 例: 3ビート文はおよそ1.4秒、4ビート文はおよそ1.8秒
    const totalEstimateMs = Math.max(1200, (beatCount * 450) / rate);
    const intervalMs = totalEstimateMs / beatCount;

    let clickCount = 0;
    const clickTimer = setInterval(() => {
      if (clickCount < beatCount) {
        this.playBeatClick(clickCount === 0 ? 980 : 750, 0.08, 0.35);
        clickCount++;
      } else {
        clearInterval(clickTimer);
      }
    }, intervalMs);

    // 音声再生
    await this.speak(text, {
      rate: rate,
      applyNaturalReductions: true,
      onEnd: () => {
        clearInterval(clickTimer);
        options.onEnd?.();
      },
    });
  }

  stop() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}

export const audioManager = new AudioManager();
