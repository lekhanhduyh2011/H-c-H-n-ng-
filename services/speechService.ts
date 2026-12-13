/**
 * Speech synthesis utility for standard Mandarin Chinese pronunciation
 */

let voicesLoaded = false;
let preferredVoice: SpeechSynthesisVoice | null = null;

const initVoices = () => {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  
  const updateVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    // Prioritize high-quality Chinese voices
    preferredVoice = 
      voices.find(v => v.lang === 'zh-CN' && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('HiuGaai') || v.name.includes('Xiaoxiao'))) ||
      voices.find(v => v.lang === 'zh-CN') ||
      voices.find(v => v.lang.startsWith('zh')) ||
      null;
    voicesLoaded = true;
  };

  updateVoice();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = updateVoice;
  }
};

if (typeof window !== 'undefined') {
  initVoices();
}

/**
 * Standard phonetic pronunciation for single Pinyin initials using helping vowels
 */
const PINYIN_INITIAL_SOUND_MAP: Record<string, string> = {
  b: 'bō',
  p: 'pō',
  m: 'mō',
  f: 'fó',
  d: 'dē',
  t: 'tē',
  n: 'nē',
  l: 'lē',
  g: 'gē',
  k: 'kē',
  h: 'hē',
  j: 'jī',
  q: 'qī',
  x: 'xī',
  zh: 'zhī',
  ch: 'chī',
  sh: 'shī',
  r: 'rì',
  z: 'zī',
  c: 'cī',
  s: 'sī',
  y: 'yī',
  w: 'wū',
};

/**
 * Standard sound for Zhuyin phonetic characters
 */
const ZHUYIN_SOUND_MAP: Record<string, string> = {
  'ㄅ': 'bō',
  'ㄆ': 'pō',
  'ㄇ': 'mō',
  'ㄈ': 'fó',
  'ㄉ': 'dē',
  'ㄊ': 'tē',
  'ㄋ': 'nē',
  'ㄌ': 'lē',
  'ㄍ': 'gē',
  'ㄎ': 'kē',
  'ㄏ': 'hē',
  'ㄐ': 'jī',
  'ㄑ': 'qī',
  'ㄒ': 'xī',
  'ㄓ': 'zhī',
  'ㄔ': 'chī',
  'ㄕ': 'shī',
  'ㄖ': 'rì',
  'ㄗ': 'zī',
  'ㄘ': 'cī',
  'ㄙ': 'sī',
  'ㄧ': 'yī',
  'ㄨ': 'wū',
  'ㄩ': 'yǖ',
  'ㄚ': 'ā',
  'ㄛ': 'ō',
  'ㄜ': 'ē',
  'ㄝ': 'ê',
  'ㄞ': 'āi',
  'ㄟ': 'ēi',
  'ㄠ': 'āo',
  'ㄡ': 'ōu',
  'ㄢ': 'ān',
  'ㄣ': 'ēn',
  'ㄤ': 'āng',
  'ㄥ': 'ēng',
  'ㄦ': 'ér',
};

export const speakMandarin = (text: string, rate: number = 0.85, pitch: number = 1.0): Promise<void> => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      resolve();
      return;
    }

    try {
      window.speechSynthesis.cancel(); // Stop any pending utterances
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN';
      utterance.rate = rate;
      utterance.pitch = pitch;
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('SpeechSynthesis error:', e);
      resolve();
    }
  });
};

/**
 * Speak a Pinyin initial or final with ideal phonetics
 */
export const speakPinyin = (item: string, rate: number = 0.8): Promise<void> => {
  const clean = item.trim().toLowerCase();
  const phoneticText = PINYIN_INITIAL_SOUND_MAP[clean] || clean;
  return speakMandarin(phoneticText, rate);
};

/**
 * Speak a Zhuyin symbol
 */
export const speakZhuyin = (symbol: string, rate: number = 0.8): Promise<void> => {
  const phoneticText = ZHUYIN_SOUND_MAP[symbol.trim()] || symbol;
  return speakMandarin(phoneticText, rate);
};

/**
 * Play a sequence of 4 tones (e.g. mā, má, mǎ, mà, ma)
 */
export const playToneSequence = async (base: string = 'ma', rate: number = 0.85): Promise<void> => {
  const tones = [
    base === 'ma' ? 'mā' : `${base}1`,
    base === 'ma' ? 'má' : `${base}2`,
    base === 'ma' ? 'mǎ' : `${base}3`,
    base === 'ma' ? 'mà' : `${base}4`,
    base === 'ma' ? 'ma' : `${base}`
  ];

  for (const tone of tones) {
    await speakMandarin(tone, rate);
    await new Promise(r => setTimeout(r, 250));
  }
};
