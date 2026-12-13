export enum AppMode {
  LEARN = 'LEARN',
  TRANSLATE = 'TRANSLATE',
  HANDBOOK = 'HANDBOOK',
  WRITING_SHEET = 'WRITING_SHEET',
  CHAT = 'CHAT'
}

export enum HSKLevel {
  PINYIN = 0,
  HSK1 = 1,
  HSK2 = 2,
  HSK3 = 3,
  HSK4 = 4,
  HSK5 = 5,
  HSK6 = 6
}

export type CurriculumSystem = 'hsk' | 'tocfl';

export enum TOCFLBand {
  ZHUYIN = 'ZHUYIN',
  A1 = 'A1',
  A2 = 'A2',
  B1 = 'B1',
  B2 = 'B2',
  C = 'C'
}

export interface TOCFLBandInfo {
  band: TOCFLBand;
  code: string;
  zhName: string;
  viName: string;
  cefr: string;
  targetWords: number;
  lessonsCount: number;
  description: string;
  badgeColor: string;
}

export interface Vocabulary {
  id: string;
  simplified: string;
  traditional: string;
  pinyin: string;
  vietnamese: string;
  example?: ExampleSentence;
}

export interface ExampleSentence {
  simplified: string;
  traditional: string;
  pinyin: string;
  vietnamese: string;
}

export interface TranslationResponse {
  simplified: string;
  traditional: string;
  pinyin: string;
  vietnamese: string;
  notes: string;
}

export interface EtymologyComponent {
  component: string;
  pinyin: string;
  meaning: string;
}

export interface EtymologyResponse {
  character: string;
  pinyin: string;
  sinoVietnamese: string;
  components: EtymologyComponent[];
  etymologyStory: string;
  writingMnemonic?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

// Hardcoded data structure for roadmap
export interface GrammarPoint {
  title: string;
  structure: string;
  explanation: string;
  examples: ExampleSentence[];
}

export interface WritingGuide {
  character: string;
  strokesCount: number;
  strokeOrderRules: string[];
  meaningOfComponents?: string;
}

export type ExerciseType = 'choice' | 'blank' | 'reorder' | 'listening' | 'matching' | 'pinyin' | 'translation';

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface QuizQuestion {
  id: string;
  type: ExerciseType;
  category?: 'vocab' | 'grammar' | 'listening' | 'pinyin' | 'sentence';
  scenarioTag?: string; // Real-life context tag e.g. "🚇 Giao thông", "🍜 Ẩm thực", "💬 Hội thoại"
  signature?: string; // Unique key for non-repeating session tracking
  question: string;
  subQuestion?: string;
  audioText?: string; // Text to vocalize for listening questions
  options?: string[]; // for multiple choice / pinyin / listening / translation
  answer: string; // correct answer or order (for reorder, joint components)
  sentenceParts?: string[]; // for reorder type: e.g. ["我", "喜欢", "苹果"]
  pairs?: MatchingPair[]; // for matching game type
  contextSentence?: string;
  explanation?: string;
}

export interface LessonTestRecord {
  lessonId: number;
  level: number;
  score: number;
  total: number;
  percentage: number;
  date: string;
}

export interface DialogueLine {
  id: string;
  speaker: string;
  role: 'A' | 'B';
  simplified: string;
  traditional: string;
  pinyin: string;
  vietnamese: string;
}

export interface ReadingQuestion {
  id: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface LessonDialogue {
  title: string;
  scenario: string;
  lines: DialogueLine[];
  questions: ReadingQuestion[];
}

export interface PassageSentence {
  id: string;
  simplified: string;
  traditional: string;
  pinyin: string;
  vietnamese: string;
}

export interface LessonPassage {
  title: string;
  topic: string;
  sentences: PassageSentence[];
  keywords: Array<{
    simplified: string;
    traditional: string;
    pinyin: string;
    vietnamese: string;
  }>;
  questions: ReadingQuestion[];
}

export interface Lesson {
  id: number;
  title: string;
  description: string;
  vocab: Vocabulary[];
  grammar: GrammarPoint[];
  writingGuides: WritingGuide[];
  quizzes: QuizQuestion[];
  dialogue?: LessonDialogue;
  readingPassage?: LessonPassage;
}

export interface HSKData {
  [key: number]: Lesson[];
}

// Handbook types
export interface Radical {
  char: string;
  pinyin: string;
  vietnamese: string;
  meaning: string;
  category?: string;
}

export interface MeasureWord {
  char: string;
  pinyin: string;
  usage: string;
  example: string;
}

export interface SentencePattern {
  structure: string;
  usage: string;
  example: string;
}

export interface HandbookData {
  radicals: Radical[];
  measureWords: MeasureWord[];
  patterns: SentencePattern[];
}

export interface PinyinItem {
  char: string;
  example: string;
  note: string;
}

export interface PinyinData {
  initials: PinyinItem[];
  finals: PinyinItem[];
  tones: PinyinItem[];
}