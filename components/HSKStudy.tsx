import React, { useState, useRef, useEffect, useMemo } from 'react';
import { HSKLevel, TOCFLBand, CurriculumSystem, Vocabulary, Lesson, QuizQuestion } from '../types';
import { PINYIN_DATA } from '../constants';
import { generateExample, generateAIQuiz, explainGrammarWithAI, translateText, generateEtymology } from '../services/geminiService';
import { EXTENDED_HSK_VOCABULARY, getWordsForLevel } from '../hskVocabulary';
import { generateHSKLessons, generateTOCFLLessons } from '../hskLessonGenerator';
import { TOCFL_BANDS_INFO, getWordsForTOCFLBand, tocflBandToHskLevel } from '../tocflData';
import { PinyinZhuyinBoard } from './PinyinZhuyinBoard';
import { WritingSheetGenerator } from './WritingSheetGenerator';
import { LessonReviewTest } from './LessonReviewTest';
import { LessonReadingSection } from './LessonReadingSection';

interface WordCardProps {
  word: Vocabulary;
  isFlashcardMode: boolean;
  onOpenWriting: (char: string) => void;
  onOpenPrintSheet?: (words: Vocabulary[]) => void;
  scriptMode: 'simplified' | 'traditional';
}

const LOCAL_ETYMOLOGY_DICT: Record<string, { sinoVietnamese: string; story: string; components: { component: string; meaning: string }[] }> = {
  "我": {
    sinoVietnamese: "Ngã (Tôi)",
    story: "Chữ Ngã cổ đại vẽ hình một loại vũ khí bằng kim loại có răng cưa (Qua 戈 - vũ khí cựu vạn). Về sau mượn âm làm đại từ chỉ bản thân mình: cái tôi cá nhân tự bảo vệ tôn nghiêm.",
    components: [
      { component: "手", meaning: "Thủ - Bàn tay cầm nắm" },
      { component: "戈", meaning: "Qua - Binh khí chiến đấu" }
    ]
  },
  "你": {
    sinoVietnamese: "Nhĩ (Bạn, anh, chị)",
    story: "Gồm bộ Nhân đứng (亻 - con người) đứng cạnh chữ Nhĩ (尔). Ý chỉ người đối diện trước mặt đang đối thoại trực diện thân thiện.",
    components: [
      { component: "亻", meaning: "Nhân đứng - Con người đứng thẳng" },
      { component: "尔", meaning: "Nhĩ - Bạn thong dong" }
    ]
  },
  "他": {
    sinoVietnamese: "Tha (Anh ấy, người ấy)",
    story: "Gồm bộ Nhân đứng (亻 - người) kết hợp chữ Dã (也 - cũng). Chỉ một người nam khác ở bên ngoài cuộc đàm thoại trực tiếp.",
    components: [
      { component: "亻", meaning: "Nhân đứng - Con người" },
      { component: "也", meaning: "Dã - Cũng dã, liên đới" }
    ]
  },
  "她": {
    sinoVietnamese: "Tha (Cô ấy)",
    story: "Gồm bộ Nữ (女 - phụ nữ) và chữ Dã (也). Chữ dùng riêng gọi một người phụ nữ thứ ba tôn trọng phụ quyền.",
    components: [
      { component: "女", meaning: "Nữ - Người con gái" },
      { component: "也", meaning: "Dã - Trợ sắc ngữ âm" }
    ]
  },
  "好": {
    sinoVietnamese: "Hảo (Tốt, lành, đẹp)",
    story: "Quan niệm xưa cho rằng sự hoàn mỹ sung túc (Hảo 好) nhất chính là khi người mẹ bế trên tay cả Con gái (Nữ 女) và Con trai (Tử 子).",
    components: [
      { component: "女", meaning: "Nữ - Người mẹ, chị gái" },
      { component: "子", meaning: "Tử - Con cái ngoan ngoãn" }
    ]
  },
  "家": {
    sinoVietnamese: "Gia (Mái ấm, nhà, gia đình)",
    story: "Dưới mái nhà che chở ấm cúng (bộ Miên 宀) nuôi nấng những chú lợn gia súc béo tốt đầy đủ thịt thà (bộ Thỉ 豕). Biểu kiến mái ấm bình yên hưng vượng.",
    components: [
      { component: "宀", meaning: "Miên - Mái nhà che chở" },
      { component: "豕", meaning: "Thỉ - Chú heo mập mạp sung túc" }
    ]
  },
  "学": {
    sinoVietnamese: "Học (Giản thể)",
    story: "Vẽ cảnh đứa trẻ (bộ Tử 子) dưới mái che mở mang tâm trí đón nhận ánh sáng tri thức soi tỏa hành trình.",
    components: [
      { component: "子", meaning: "Tử - Đứa con nhỏ" },
      { component: "冖", meaning: "Mịch - Mái che lớp học" }
    ]
  },
  "學": {
    sinoVietnamese: "Học (Phồn thể)",
    story: "Chữ Học phồn thể thể hiện đôi tay thầy giáo truyền trao, mở ra mái lều học dệt lưới tri thức phong phú cho học trò tiếp nhận.",
    components: [
      { component: "子", meaning: "Tử - Học trò hiếu kính" },
      { component: "冖", meaning: "Mịch - Mái lều tranh rèn luyện" },
      { component: "爻", meaning: "Hào - Kết nối chéo truyền trao tri thức" }
    ]
  }
};

const WordCard: React.FC<WordCardProps> = ({ word, isFlashcardMode, onOpenWriting, onOpenPrintSheet, scriptMode }) => {
  const [expanded, setExpanded] = useState(false);
  const [example, setExample] = useState(word.example);
  const [loadingEx, setLoadingEx] = useState(false);
  const [exError, setExError] = useState<string | null>(null);
  const [flipped, setFlipped] = useState(false);

  // Etymology decomposition state
  const [etymology, setEtymology] = useState<any>(null);
  const [loadingEtymology, setLoadingEtymology] = useState(false);
  const [etymologyError, setEtymologyError] = useState<string | null>(null);

  const activeChar = scriptMode === 'traditional' ? word.traditional : word.simplified;

  const handleGenerateExample = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (example || loadingEx) return;
    
    setLoadingEx(true);
    setExError(null);
    try {
      const result = await generateExample(activeChar);
      setExample(result);
    } catch (err: any) {
      console.error(err);
      setExError("Không thể tạo câu mẫu AI lúc này (Quá tải). Bạn hãy ấn thử lại nhé!");
    } finally {
      setLoadingEx(false);
    }
  };

  const loadEtymology = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    const localData = LOCAL_ETYMOLOGY_DICT[activeChar] || LOCAL_ETYMOLOGY_DICT[word.simplified] || LOCAL_ETYMOLOGY_DICT[word.traditional];
    const actualLocal = localData;
    if (actualLocal && !etymology) {
      setEtymology({
        character: activeChar,
        pinyin: word.pinyin,
        sinoVietnamese: actualLocal.sinoVietnamese,
        components: actualLocal.components.map(c => ({ component: c.component, pinyin: '', meaning: c.meaning })),
        etymologyStory: actualLocal.story,
      });
      return;
    }

    setLoadingEtymology(true);
    setEtymologyError(null);
    try {
      const result = await generateEtymology(activeChar);
      setEtymology(result);
    } catch (err: any) {
      setEtymologyError("Phân tích chiết tự AI gặp lỗi nhỏ. Thử lại sau nhé!");
    } finally {
      setLoadingEtymology(false);
    }
  };

  // Preload local etymologies to make the experience super responsive & highly optimized
  useEffect(() => {
    if (expanded) {
      const localData = LOCAL_ETYMOLOGY_DICT[activeChar] || LOCAL_ETYMOLOGY_DICT[word.simplified] || LOCAL_ETYMOLOGY_DICT[word.traditional];
      if (localData && !etymology) {
        setEtymology({
          character: activeChar,
          pinyin: word.pinyin,
          sinoVietnamese: localData.sinoVietnamese,
          components: localData.components.map(c => ({ component: c.component, pinyin: '', meaning: c.meaning })),
          etymologyStory: localData.story,
        });
      }
    }
  }, [expanded, activeChar]);

  const speak = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = scriptMode === 'traditional' ? 'zh-TW' : 'zh-CN';
    window.speechSynthesis.speak(utterance);
  };

  if (isFlashcardMode) {
      return (
        <div 
          className="aspect-[4/3] cursor-pointer group select-none relative"
          onClick={() => setFlipped(!flipped)}
          style={{ perspective: '1000px' }}
        >
             <div className={`relative w-full h-full duration-500 transition-transform ${flipped ? '[transform:rotateY(180deg)]' : ''}`} style={{ transformStyle: 'preserve-3d' }}>
                 {/* Front */}
                 <div className="absolute inset-0 bg-white border border-stone-200 rounded-xl shadow-sm flex flex-col items-center justify-center p-4 [backface-visibility:hidden]">
                     <h3 className="text-4xl font-serif text-stone-800 font-bold mb-2">{scriptMode === 'traditional' ? word.traditional : word.simplified}</h3>
                     <span className="text-stone-400 font-serif text-lg">{scriptMode === 'traditional' ? word.simplified : word.traditional}</span>
                     <p className="text-xs text-stone-400 mt-4">Chạm để xem nghĩa</p>
                 </div>
                 {/* Back */}
                 <div className="absolute inset-0 bg-china-red text-white rounded-xl shadow-md flex flex-col items-center justify-center p-4 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                     <p className="text-xl font-bold mb-1 font-mono">{word.pinyin}</p>
                     <p className="text-lg opacity-90 font-sans">{word.vietnamese}</p>
                     <div className="flex gap-4 mt-4">
                        <button 
                            onClick={(e) => speak(e, activeChar)}
                            className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-all border border-white/10"
                            title="Nghe phát âm"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                        </button>
                        <button 
                            onClick={(e) => {e.stopPropagation(); onOpenWriting(activeChar[0]);}}
                            className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-all border border-white/10"
                            title="Tập viết chữ này"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                        </button>
                     </div>
                 </div>
             </div>
        </div>
      )
  }

  return (
    <div 
      className={`bg-white rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden ${
        expanded ? 'border-china-red shadow-md ring-1 ring-china-red/20 col-span-1 md:col-span-2' : 'border-stone-200 hover:border-china-red/50 hover:shadow-sm'
      }`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="p-4 flex justify-between items-start">
        <div className="flex-1">
           <div className="flex items-baseline gap-2">
             <h3 className="text-3xl font-serif text-stone-800 font-semibold">{scriptMode === 'traditional' ? word.traditional : word.simplified}</h3>
             <span className="text-sm text-stone-400 font-serif">({scriptMode === 'traditional' ? word.simplified : word.traditional})</span>
             <button 
                onClick={(e) => speak(e, activeChar)}
                className="ml-2 text-stone-300 hover:text-china-red transition-colors p-1"
                title="Nghe phát âm"
             >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
             </button>
           </div>
           <p className="text-china-red font-semibold font-mono mt-1 text-sm">{word.pinyin}</p>
           <p className="text-stone-600 mt-1 text-sm">{word.vietnamese}</p>
        </div>
        <div className="text-stone-300 flex flex-col gap-2 items-center">
            {expanded ? (
                <svg className="w-5 h-5 text-china-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
            ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            )}
        </div>
      </div>

      {expanded && (
        <div className="bg-stone-50 p-4 border-t border-stone-100">
           <div className="flex flex-wrap gap-2 mb-3">
              <button 
                onClick={(e) => { e.stopPropagation(); onOpenWriting(activeChar[0]); }}
                className="flex-1 bg-white border border-stone-200 py-2 rounded-lg text-xs text-stone-600 hover:text-china-red hover:border-china-red/30 transition-colors flex items-center justify-center gap-1 font-medium shadow-sm"
              >
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                 Tập viết nét
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onOpenPrintSheet?.([word]); }}
                className="flex-1 bg-white border border-stone-200 py-2 px-3 rounded-lg text-xs text-stone-600 hover:text-china-red hover:border-china-red/30 transition-colors flex items-center justify-center gap-1 font-medium shadow-sm"
                title="Tạo file in luyện viết chữ này"
              >
                 <svg className="w-4 h-4 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                 In vở viết
              </button>
              {!example && (
                <button 
                  onClick={handleGenerateExample}
                  className="flex-1 bg-white border border-stone-200 py-2 rounded-lg text-xs text-stone-600 hover:text-china-red hover:border-china-red/30 transition-colors flex items-center justify-center gap-1 font-medium shadow-sm"
                >
                  {loadingEx ? 'Đang tạo câu...' : 'Ví dụ mẫu AI'}
                  {!loadingEx && <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                </button>
             )}
           </div>

           {exError && (
             <div className="mb-3 p-2.5 bg-red-50 text-red-600 rounded-lg text-xs text-center border border-red-100 font-medium">
               ⚠️ {exError}
             </div>
           )}
          
          {example ? (
            <div className="space-y-1 p-3 bg-white rounded-lg border border-stone-100">
              <p className="text-base font-serif text-stone-800 flex items-center justify-between">
                <span>{scriptMode === 'traditional' ? example.traditional : example.simplified} <span className="text-xs text-stone-400">({scriptMode === 'traditional' ? example.simplified : example.traditional})</span></span>
                <button onClick={(e) => speak(e, scriptMode === 'traditional' ? example.traditional : example.simplified)} className="text-stone-300 hover:text-china-red mt-0.5">
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                </button>
              </p>
              <p className="text-xs text-china-red font-mono">{example.pinyin}</p>
              <p className="text-xs text-stone-600 italic font-sans">{example.vietnamese}</p>
            </div>
          ) : !loadingEx && (
            <div className="text-xs text-stone-400 italic text-center py-1 font-sans">
               Chưa có ví dụ. Nhấp nút trên để tạo động câu tiếng Trung bằng AI.
            </div>
          )}

          {/* Section: Chiết tự & Phân tích Chữ Hán */}
          <div className="mt-4 border-t border-stone-200/60 pt-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-2">
               <span className="text-xs font-bold text-stone-500 tracking-wider flex items-center gap-1 uppercase font-sans">
                 <svg className="w-3.5 h-3.5 text-china-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                 Chiết tự (Decomposition)
               </span>
               {!etymology && !loadingEtymology && (
                 <button 
                   onClick={loadEtymology}
                   className="text-[10px] font-bold text-china-red bg-red-50 hover:bg-china-red hover:text-white border border-china-red/30 px-2 py-0.5 rounded-full transition-all flex items-center gap-1 font-sans shadow-sm"
                 >
                   Giải mã AI ✨
                 </button>
               )}
            </div>

            {loadingEtymology && (
               <div className="p-3 bg-stone-100 rounded-lg text-xs text-center text-stone-500 animate-pulse font-medium font-sans">
                  🌀 Hệ thống đang phân tích chiết tự và giải cấu trúc chữ Hán...
               </div>
            )}

            {etymologyError && (
               <div className="p-2.5 bg-red-50 text-red-600 rounded-lg text-[11px] text-center border border-red-100 font-medium font-sans">
                  {etymologyError}
               </div>
            )}

            {etymology && (
               <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-500/15 space-y-2 text-stone-800 font-sans shadow-inner">
                  <div className="flex flex-wrap items-center gap-2 border-b border-amber-200/40 pb-1.5 justify-between">
                     <span className="text-xs font-bold text-amber-900 bg-amber-500/10 px-2 py-0.5 rounded-md font-sans">
                        Âm Hán Việt: <span className="text-china-red font-bold font-serif text-[13px]">{etymology.sinoVietnamese}</span>
                     </span>
                     {etymology.writingMnemonic && (
                       <span className="text-[10px] text-amber-700 italic font-sans font-medium">Mẹo nhớ nhanh</span>
                     )}
                  </div>

                  {/* Components breakdown badges */}
                  <div className="flex flex-wrap gap-1.5">
                     {etymology.components.map((comp, cIdx) => (
                        <span key={cIdx} className="inline-flex items-center gap-1 text-[11px] font-medium bg-white text-stone-700 px-2 py-0.5 rounded-md border border-stone-200/50 shadow-sm font-sans">
                           <strong className="text-china-red font-serif text-[13px]">{comp.component}</strong>
                           <span className="text-[10px] text-stone-400">({comp.meaning})</span>
                        </span>
                     ))}
                  </div>

                  {/* Etymology narrative story */}
                  <div className="text-xs leading-relaxed text-stone-700 bg-white/60 p-2.5 rounded border border-amber-900/5 font-serif">
                     <p className="indent-2 italic text-stone-600">{etymology.etymologyStory}</p>
                  </div>

                  {etymology.writingMnemonic && (
                     <p className="text-[11px] text-amber-800 bg-amber-500/5 p-2 rounded border border-dashed border-amber-500/10 font-sans">
                        💡 <strong>Cách nhớ nét:</strong> {etymology.writingMnemonic}
                     </p>
                  )}
               </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const PinyinView = () => {
  return <PinyinZhuyinBoard />;
};

interface HSKStudyProps {
  scriptMode: 'simplified' | 'traditional';
  onScriptModeChange?: (mode: 'simplified' | 'traditional') => void;
}

export const HSKStudy: React.FC<HSKStudyProps> = ({ scriptMode, onScriptModeChange }) => {
  const [curriculumSystem, setCurriculumSystem] = useState<CurriculumSystem>(
    scriptMode === 'traditional' ? 'tocfl' : 'hsk'
  );
  const [level, setLevel] = useState<HSKLevel>(HSKLevel.HSK1);
  const [tocflBand, setTocflBand] = useState<TOCFLBand>(TOCFLBand.A1);
  const [expandedLesson, setExpandedLesson] = useState<number | null>(1);
  const [activeTab, setActiveTab] = useState<'vocab' | 'writing' | 'grammar' | 'reading' | 'practice' | 'test' | 'quiz' | 'ai-quiz'>('vocab');
  const [printModalVocab, setPrintModalVocab] = useState<Vocabulary[] | null>(null);
  const [lessonScores, setLessonScores] = useState<Record<number, number>>({});
  
  // Custom states inside tabs
  const [isFlashcardMode, setIsFlashcardMode] = useState(false);
  const [selectedWritingChar, setSelectedWritingChar] = useState<string>('');
  const [brushSize, setBrushSize] = useState<number>(10);
  
  // Quiz evaluation states
  const [quizScore, setQuizScore] = useState<number>(0);
  const [currentQuizIdx, setCurrentQuizIdx] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [textAnswer, setTextAnswer] = useState<string>('');
  const [reorderedBlocks, setReorderedBlocks] = useState<string[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  
  // AI Dynamic Custom states
  const [aiQuizLoading, setAiQuizLoading] = useState<boolean>(false);
  const [aiDifficulty, setAiDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [aiQuestions, setAiQuestions] = useState<QuizQuestion[]>([]);
  const [isUsingAiQuiz, setIsUsingAiQuiz] = useState<boolean>(false);
  
  // HSK Extended Dictionary & AI lookup state
  const [dictSearchQuery, setDictSearchQuery] = useState<string>('');
  const [customWordInput, setCustomWordInput] = useState<string>('');
  const [aiWordLoading, setAiWordLoading] = useState<boolean>(false);
  const [aiWordResult, setAiWordResult] = useState<any | null>(null);
  const [aiWordError, setAiWordError] = useState<string>('');
  const [showFullDictionary, setShowFullDictionary] = useState<boolean>(false);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('Tất cả');
  
  // AI Grammar explanation modal
  const [grammarExplanation, setGrammarExplanation] = useState<string>('');
  const [grammarExpLoading, setGrammarExpLoading] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Sync curriculum system automatically when user switches scriptMode in top header
  useEffect(() => {
    if (scriptMode === 'traditional') {
      setCurriculumSystem('tocfl');
    } else {
      setCurriculumSystem('hsk');
    }
    setSelectedCategoryFilter('Tất cả');
    setIsUsingAiQuiz(false);
  }, [scriptMode]);

  const isPinyinOrZhuyinView =
    (curriculumSystem === 'hsk' && level === HSKLevel.PINYIN) ||
    (curriculumSystem === 'tocfl' && tocflBand === TOCFLBand.ZHUYIN);

  const lessons = useMemo(() => {
    if (isPinyinOrZhuyinView) return [];
    if (curriculumSystem === 'tocfl') {
      return generateTOCFLLessons(tocflBand);
    }
    return generateHSKLessons(level, scriptMode);
  }, [curriculumSystem, tocflBand, level, scriptMode, isPinyinOrZhuyinView]);

  const activeLesson = lessons.find(l => l.id === expandedLesson);
  const activeBandInfo = TOCFL_BANDS_INFO.find(b => b.band === tocflBand) || TOCFL_BANDS_INFO[0];
  const activeStoragePrefix = curriculumSystem === 'tocfl' ? `tocfl_score_${tocflBand}` : `hsk_score_${level}`;

  const activeDictionaryWords = useMemo(() => {
    if (curriculumSystem === 'tocfl') {
      return getWordsForTOCFLBand(tocflBand);
    }
    const levelNum = level === HSKLevel.PINYIN ? 0 : level;
    return getWordsForLevel(levelNum);
  }, [curriculumSystem, tocflBand, level]);

  // Load saved scores for this level/band
  useEffect(() => {
    try {
      const scores: Record<number, number> = {};
      lessons.forEach(l => {
        const saved = localStorage.getItem(`${activeStoragePrefix}_${l.id}`);
        if (saved) scores[l.id] = parseInt(saved, 10);
      });
      setLessonScores(scores);
    } catch (e) {}
  }, [activeStoragePrefix, lessons.length]);

  const handleTestCompleted = (lessonId: number, score: number, total: number) => {
    const pct = Math.round((score / total) * 100);
    setLessonScores(prev => ({ ...prev, [lessonId]: pct }));
  };

  // Set default character for writing practice when lesson changes or writing tab active
  useEffect(() => {
    if (activeLesson && activeLesson.vocab.length > 0) {
      const defaultChar = scriptMode === 'traditional' ? activeLesson.vocab[0].traditional[0] : activeLesson.vocab[0].simplified[0];
      setSelectedWritingChar(defaultChar);
    }
  }, [expandedLesson, level, tocflBand, curriculumSystem, scriptMode]);

  // Handle canvas drawing on selected writing char changes
  useEffect(() => {
     if (activeTab === 'writing') {
        clearWritingCanvas();
     }
  }, [selectedWritingChar, activeTab]);

  const speakText = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = scriptMode === 'traditional' ? 'zh-TW' : 'zh-CN';
    window.speechSynthesis.speak(utterance);
  };

  // Tracing brush functions
  const handleStartDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    handleDraw(e);
  };

  const handleDraw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#2c2c2c'; // primary deep ink
    
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handleStopDrawing = () => {
    setIsDrawing(false);
    if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        ctx?.beginPath();
    }
  };

  const clearWritingCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    
    // Draw guide letters in gray
    if (selectedWritingChar) {
      ctx.font = "240px 'Noto Serif SC'";
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#e7e5e4'; // stone-200
      ctx.fillText(selectedWritingChar, canvas.width/2, canvas.height/2);
    }
  };

  const handleAILookup = async (word: string) => {
    if (!word.trim()) return;
    setAiWordLoading(true);
    setAiWordError('');
    setAiWordResult(null);
    try {
      const result = await translateText(word);
      setAiWordResult(result);
    } catch (err: any) {
      console.error(err);
      setAiWordError('Không thể tra cứu chữ này từ bộ từ vựng 5000+ từ HSK AI. Hãy kiểm tra kết nối mạng và thử lại!');
    } finally {
      setAiWordLoading(false);
    }
  };

  // Quiz progression logic
  const resetQuizEngine = (questionsList: QuizQuestion[]) => {
     setQuizScore(0);
     setCurrentQuizIdx(0);
     setSelectedAnswer('');
     setTextAnswer('');
     setReorderedBlocks([]);
     setQuizSubmitted(false);
     setQuizCompleted(false);
  };

  const handleQuizChoiceClick = (option: string) => {
     if (quizSubmitted) return;
     setSelectedAnswer(option);
  };

  const handleToggleBlock = (block: string) => {
     if (quizSubmitted) return;
     if (reorderedBlocks.includes(block)) {
        setReorderedBlocks(reorderedBlocks.filter(b => b !== block));
     } else {
        setReorderedBlocks([...reorderedBlocks, block]);
     }
  };

  const handleCheckAnswer = (currentQuestion: QuizQuestion) => {
     if (quizSubmitted) return;
     let isCorrect = false;

     if (currentQuestion.type === 'choice') {
        isCorrect = selectedAnswer === currentQuestion.answer;
     } else if (currentQuestion.type === 'blank') {
        isCorrect = textAnswer.trim().toLowerCase() === currentQuestion.answer.trim().toLowerCase();
     } else if (currentQuestion.type === 'reorder') {
        const assembled = reorderedBlocks.join('');
        isCorrect = assembled === currentQuestion.answer;
     }

     if (isCorrect) {
        setQuizScore(prev => prev + 1);
     }
     setQuizSubmitted(true);
     speakText(currentQuestion.answer); // vocalize answer for pronunciation association
  };

  const handleNextQuestion = (totalLength: number) => {
     if (currentQuizIdx + 1 >= totalLength) {
        setQuizCompleted(true);
     } else {
        setCurrentQuizIdx(prev => prev + 1);
        setSelectedAnswer('');
        setTextAnswer('');
        setReorderedBlocks([]);
        setQuizSubmitted(false);
     }
  };

  // AI-powered features
  const handleLoadAiQuiz = async () => {
     if (!activeLesson) return;
     setAiQuizLoading(true);
     try {
       const mappedLevel = curriculumSystem === 'tocfl' ? tocflBandToHskLevel(tocflBand) : level;
       const questions = await generateAIQuiz(
         activeLesson.vocab,
         activeLesson.grammar,
         mappedLevel,
         aiDifficulty,
         scriptMode
       );
       setAiQuestions(questions);
       setIsUsingAiQuiz(true);
       resetQuizEngine(questions);
     } catch (err) {
        alert("Đã xảy ra lỗi khi kết nối với AI. Vui lòng thử lại sau giây lát.");
        console.error(err);
     } finally {
        setAiQuizLoading(false);
     }
  };

  const handleDeepGrammarExplain = async (gPoint: any) => {
     if (!activeLesson) return;
     setGrammarExpLoading(gPoint.title);
     try {
        const response = await explainGrammarWithAI(
          gPoint.title,
          gPoint.structure,
          gPoint.explanation,
          activeLesson.vocab.map(v => v.simplified)
        );
        setGrammarExplanation(response);
     } catch (err) {
        console.error(err);
        alert("Không thể kết nối AI lúc này. Vui lòng thử lại sau.");
     } finally {
        setGrammarExpLoading(null);
     }
  };

  // Direct formatting fallback for Markdown generated by Gemini
  const renderSimpleMarkdown = (text: string) => {
     const formatBoldText = (str: string) => {
        const chunks = str.split(/\*\*(.*?)\*\*/g);
        return chunks.map((chunk, i) => i % 2 === 1 ? <strong key={i} className="font-bold text-stone-800">{chunk}</strong> : chunk);
     };

     return text.split('\n').map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-2"></div>;
        
        if (trimmed.startsWith('###')) {
           return <h5 key={idx} className="text-sm font-bold text-stone-800 mt-4 mb-2 border-b border-stone-200 pb-1 font-sans">{trimmed.replace('###', '').trim()}</h5>;
        }
        if (trimmed.startsWith('##')) {
           return <h4 key={idx} className="text-base font-bold text-china-red mt-5 mb-2 font-sans">{trimmed.replace('##', '').trim()}</h4>;
        }
        if (trimmed.startsWith('#')) {
           return <h3 key={idx} className="text-lg font-bold text-stone-900 mt-6 mb-3 font-serif border-l-4 border-china-red pl-3">{trimmed.replace('#', '').trim()}</h3>;
        }
        if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
           return (
              <li key={idx} className="ml-5 list-disc text-xs text-stone-600 my-1 font-sans leading-relaxed">
                 {formatBoldText(trimmed.substring(1).trim())}
              </li>
           );
        }
        return <p key={idx} className="text-xs sm:text-sm text-stone-600 leading-relaxed my-2 font-sans">{formatBoldText(trimmed)}</p>;
     });
  };

  // List of active questions
  const quizQuestions = isUsingAiQuiz ? aiQuestions : (activeLesson?.quizzes || []);

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6 pb-24 animate-fade-in font-sans">
      
      {/* Curriculum System Switcher: HSK vs TOCFL Phồn thể */}
      <div className="bg-white border border-stone-200 rounded-2xl p-2 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
        <div className="grid grid-cols-2 gap-1.5 flex-1">
          <button
            onClick={() => {
              setCurriculumSystem('hsk');
              setExpandedLesson(1);
              setActiveTab('vocab');
              setIsUsingAiQuiz(false);
              setSelectedCategoryFilter('Tất cả');
            }}
            className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              curriculumSystem === 'hsk'
                ? 'bg-stone-800 text-white shadow-sm'
                : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
            }`}
          >
            <span>📘</span>
            <span>Lộ trình HSK (1 – 6)</span>
          </button>
          <button
            onClick={() => {
              if (scriptMode !== 'traditional' && onScriptModeChange) {
                onScriptModeChange('traditional');
              }
              setCurriculumSystem('tocfl');
              if (tocflBand === TOCFLBand.ZHUYIN) setTocflBand(TOCFLBand.A1);
              setExpandedLesson(1);
              setActiveTab('vocab');
              setIsUsingAiQuiz(false);
              setSelectedCategoryFilter('Tất cả');
            }}
            className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              curriculumSystem === 'tocfl'
                ? 'bg-china-red text-white shadow-sm'
                : 'bg-rose-50/70 text-china-red hover:bg-rose-100/70 border border-rose-200/60'
            }`}
          >
            <span>🏮</span>
            <span>TOCFL Phồn thể (A1–C)</span>
          </button>
        </div>
        <div className="px-2.5 py-1 text-[11px] font-medium text-stone-500 hidden md:flex items-center gap-1.5 border-l border-stone-100">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>{curriculumSystem === 'tocfl' ? 'Chuẩn Đài Loan (繁體字)' : scriptMode === 'traditional' ? 'HSK Phồn thể' : 'HSK Giản thể'}</span>
        </div>
      </div>

      {/* Level / Band Selector */}
      {curriculumSystem === 'hsk' ? (
        <div className="flex space-x-2 overflow-x-auto pb-4 scrollbar-hide snap-x border-b border-stone-100">
          <button
               onClick={() => { setLevel(HSKLevel.PINYIN); setExpandedLesson(null); }}
               className={`flex-shrink-0 px-5 py-2 rounded-full font-medium transition-all text-xs sm:text-sm snap-start ${
                 level === HSKLevel.PINYIN
                   ? 'bg-china-red text-white shadow-md ring-2 ring-offset-1 ring-china-red'
                   : 'bg-white text-stone-500 hover:bg-stone-100 border border-stone-200'
               }`}
          >
               Bảng Pinyin & Chú âm (Phát âm)
          </button>
          {[HSKLevel.HSK1, HSKLevel.HSK2, HSKLevel.HSK3, HSKLevel.HSK4, HSKLevel.HSK5, HSKLevel.HSK6].map((lvl) => (
            <button
              key={lvl}
              onClick={() => { setLevel(lvl); setExpandedLesson(1); setActiveTab('vocab'); setIsUsingAiQuiz(false); }}
              className={`flex-shrink-0 px-5 py-2 rounded-full font-medium transition-all text-xs sm:text-sm snap-start ${
                level === lvl
                  ? 'bg-china-red text-white shadow-md ring-2 ring-offset-1 ring-china-red'
                  : 'bg-white text-stone-500 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              HSK {lvl}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex space-x-2 overflow-x-auto pb-4 scrollbar-hide snap-x border-b border-stone-100">
          <button
               onClick={() => { setTocflBand(TOCFLBand.ZHUYIN); setExpandedLesson(null); }}
               className={`flex-shrink-0 px-4 py-2 rounded-xl font-medium transition-all text-xs sm:text-sm snap-start flex items-center gap-1.5 ${
                 tocflBand === TOCFLBand.ZHUYIN
                   ? 'bg-china-red text-white shadow-md ring-2 ring-offset-1 ring-china-red'
                   : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
               }`}
          >
               <span className="font-serif font-bold">ㄅㄆㄇㄈ</span>
               <span>Chú âm & Pinyin</span>
          </button>
          {TOCFL_BANDS_INFO.map((info) => (
            <button
              key={info.band}
              onClick={() => {
                setTocflBand(info.band);
                setExpandedLesson(1);
                setActiveTab('vocab');
                setIsUsingAiQuiz(false);
                setSelectedCategoryFilter('Tất cả');
              }}
              className={`flex-shrink-0 px-4 py-2 rounded-xl transition-all text-left snap-start border ${
                tocflBand === info.band
                  ? 'bg-china-red text-white border-china-red shadow-md ring-2 ring-offset-1 ring-china-red'
                  : 'bg-white text-stone-700 hover:bg-rose-50/50 border-stone-200'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xs sm:text-sm">Band {info.code}</span>
                <span className={`text-[10px] font-serif px-1.5 py-0.5 rounded ${tocflBand === info.band ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'}`}>
                  {info.zhName}
                </span>
              </div>
              <div className={`text-[10px] mt-0.5 ${tocflBand === info.band ? 'text-rose-100' : 'text-stone-400'}`}>
                {info.viName.split(' (')[0]}
              </div>
            </button>
          ))}
        </div>
      )}

      {isPinyinOrZhuyinView ? (
          <PinyinView />
      ) : (
        <>
            {/* Level / TOCFL Band Information Panel */}
            {curriculumSystem === 'tocfl' ? (
              <div className="bg-gradient-to-r from-red-950 via-rose-900 to-stone-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10 font-serif text-8xl font-bold select-none pointer-events-none">華</div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-[11px] bg-white/15 border border-white/20 px-2.5 py-0.5 rounded-md font-bold tracking-wider uppercase">
                      TOCFL · 華語文能力測驗
                    </span>
                    <span className="text-[11px] bg-amber-400/20 text-amber-200 border border-amber-300/30 px-2.5 py-0.5 rounded-md font-bold">
                      {activeBandInfo.cefr}
                    </span>
                    <span className="text-[11px] bg-white/10 text-rose-100 px-2.5 py-0.5 rounded-md font-serif">
                      繁體字 · Chữ Phồn thể
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold font-serif mb-2 flex items-center gap-3 flex-wrap">
                     <span>TOCFL Band {activeBandInfo.code} — {activeBandInfo.viName.split(' (')[0]}</span>
                     <span className="text-sm bg-china-red px-2.5 py-0.5 rounded text-china-gold font-serif font-bold border border-white/15">
                       {activeBandInfo.zhName}
                     </span>
                  </h2>
                  <p className="text-stone-200 text-xs sm:text-sm max-w-[90%] leading-relaxed font-sans">
                    {activeBandInfo.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-china-gold">
                      <span className="bg-white/10 px-2.5 py-1 rounded border border-white/10">{lessons.length} Bài học theo Band {activeBandInfo.code}</span>
                      <span className="bg-white/10 px-2.5 py-1 rounded border border-white/10">{lessons.reduce((acc, curr) => acc + curr.vocab.length, 0)} Từ vựng Phồn thể</span>
                      <span className="bg-white/10 px-2.5 py-1 rounded border border-white/10">
                        Đã hoàn thành: {Object.keys(lessonScores).length}/{lessons.length} bài
                      </span>
                  </div>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-stone-800 via-stone-700 to-stone-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10 font-serif text-8xl font-bold select-none pointer-events-none">学</div>
                  <h2 className="text-xl sm:text-2xl font-bold font-serif mb-2 flex items-center gap-3">
                     <span>Lộ trình Học HSK {level}</span>
                     <span className="text-xs bg-china-red/80 px-2.5 py-1 rounded text-china-gold tracking-widest font-bold">SMART</span>
                  </h2>
                  <p className="text-stone-300 text-xs sm:text-sm max-w-[85%] leading-relaxed font-sans">
                  {level <= 2 ? "Xây dựng bệ phóng vững chắc với hệ thống từ vựng giao tiếp, bài nói đếm số và thời gian." : 
                  level <= 4 ? "Khai phóng bực trung cấp, tự tin liên kết công việc văn phòng và thói quen giải trí cá nhân." :
                  "Làm chủ tiếng Trung học thuật nâng cao, thảo luận sâu các bài luận triết học xã hội triết lý."}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-china-gold">
                      <span className="bg-white/10 px-2.5 py-1 rounded border border-white/5">{lessons.length} Bài học chủ đề</span>
                      <span className="bg-white/10 px-2.5 py-1 rounded border border-white/5">{lessons.reduce((acc, curr) => acc + curr.vocab.length, 0)} Từ vựng tinh tế</span>
                      <span className="bg-white/10 px-2.5 py-1 rounded border border-white/5">
                        Đã kiểm tra: {Object.keys(lessonScores).length}/{lessons.length} bài
                      </span>
                  </div>
              </div>
            )}

            {/* HSK / TOCFL Dictionary & AI Word Lookup Platform */}
            <div id="hsk-dict-container" className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
                <button
                    id="hsk-dict-toggle-btn"
                    onClick={() => setShowFullDictionary(!showFullDictionary)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left bg-stone-50 hover:bg-stone-100/50 transition-colors border-b border-stone-200"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="text-xl">📚</span>
                        <div>
                            <h3 className="font-bold text-stone-800 text-sm sm:text-base flex items-center gap-2 flex-wrap">
                                {curriculumSystem === 'tocfl'
                                  ? `Kho từ vựng Phồn thể TOCFL Band ${activeBandInfo.code}`
                                  : `Kho từ vựng chuẩn HSK ${level} Toàn Diện`}
                                <span className="bg-china-red/10 text-china-red text-[10px] px-2 py-0.5 rounded-full font-bold">
                                    {activeDictionaryWords.length} từ
                                </span>
                            </h3>
                            <p className="text-xs text-stone-500 font-sans mt-0.5">
                              {curriculumSystem === 'tocfl'
                                ? `Tra cứu, phát âm bản xứ và tập viết chữ Phồn thể thuộc Band ${activeBandInfo.code} (${activeBandInfo.zhName})`
                                : `Tra cứu, phát âm bản xứ và tập viết bất kỳ từ nào thuộc HSK ${level}`}
                            </p>
                        </div>
                    </div>
                    <div className={`transform transition-transform duration-200 ${showFullDictionary ? 'rotate-180 text-china-red' : 'text-stone-400'}`}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </div>
                </button>

                {showFullDictionary && (
                    <div className="p-4 sm:p-6 space-y-6">
                        {/* Explanatory introduction */}
                        <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/60 text-xs text-stone-600 leading-relaxed font-sans">
                            {curriculumSystem === 'tocfl' ? (
                              <>
                                Hệ thống phân loại theo chuẩn kỳ thi năng lực Hoa ngữ Đài Loan <strong>TOCFL (華語文能力測驗)</strong> gồm 5 bậc: <strong>Band A1 (入門級)</strong>, <strong>Band A2 (基礎級)</strong>, <strong>Band B1 (進階級)</strong>, <strong>Band B2 (高階級)</strong> và <strong>Band C (流利精通級)</strong>. Toàn bộ từ vựng hiển thị chuẩn chữ Phồn thể Đài Loan.
                              </>
                            ) : (
                              <>
                                Hệ thống tự động đồng bộ hóa toàn diện lộ trình học chữ Hán theo tiêu chuẩn quốc tế mới. Bao gồm đầy đủ <strong>500 từ vựng cho HSK 1</strong>, <strong>600 từ vựng cho HSK 2</strong>, và nâng cao tiếp tục đến HSK 6.
                              </>
                            )}
                        </div>

                        {/* Search & AI Inputs */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Local Search and Filter */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-stone-500 uppercase tracking-wide">
                                  {curriculumSystem === 'tocfl' ? `Bộ từ cốt lõi TOCFL ${activeBandInfo.code}` : `Bộ từ cốt lõi HSK ${level}`}
                                </label>
                                <div className="relative">
                                    <input
                                        id="hsk-dict-local-search-input"
                                        type="text"
                                        placeholder="Tìm nhanh từ vựng, pinyin hoặc nghĩa..."
                                        value={dictSearchQuery}
                                        onChange={(e) => setDictSearchQuery(e.target.value)}
                                        className="w-full text-sm pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-china-red/20 focus:border-china-red transition-all"
                                    />
                                    <svg className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                </div>
                            </div>

                            {/* Custom AI Word Lookup */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-stone-500 uppercase tracking-wide">Khai phá Từ vựng ngoài chuẩn / Tra cứu AI</label>
                                <div className="flex gap-2">
                                    <input
                                        id="hsk-dict-ai-search-input"
                                        type="text"
                                        placeholder={scriptMode === 'traditional' ? "Nhập chữ Hán bất kỳ (Ví dụ: 捷運, 謝謝...)" : "Nhập chữ Hán bất kỳ (Ví dụ: 苹果, 谢谢...)"}
                                        value={customWordInput}
                                        onChange={(e) => setCustomWordInput(e.target.value)}
                                        className="flex-1 text-sm px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-china-red/20 focus:border-china-red transition-all"
                                    />
                                    <button
                                        id="hsk-dict-ai-lookup-btn"
                                        onClick={() => handleAILookup(customWordInput)}
                                        disabled={aiWordLoading || !customWordInput.trim()}
                                        className="px-4 py-2 bg-stone-800 text-white rounded-xl text-xs sm:text-sm font-semibold hover:bg-china-red transition-colors flex items-center gap-1.5 shadow-sm disabled:opacity-50 disabled:hover:bg-stone-800"
                                    >
                                        {aiWordLoading ? 'Đang tra cứu...' : 'Tra cứu AI'}
                                        <svg className="w-4 h-4 text-china-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Category tag filter */}
                        <div className="flex flex-wrap gap-1.5 pb-1 border-b border-stone-100">
                            {['Tất cả', ...Array.from(new Set(activeDictionaryWords.map(w => w.category)))].slice(0, 14).map(cat => {
                                const wordsInThisCat = activeDictionaryWords.filter(w => cat === 'Tất cả' || w.category === cat);
                                if (wordsInThisCat.length === 0 && cat !== 'Tất cả') return null;
                                return (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategoryFilter(cat)}
                                        className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                                            selectedCategoryFilter === cat
                                                ? 'bg-stone-800 text-white shadow-sm'
                                                : 'bg-stone-100 text-stone-500 hover:bg-stone-200/60'
                                        }`}
                                    >
                                        {cat} ({wordsInThisCat.length})
                                    </button>
                                );
                            })}
                        </div>

                        {/* AI Lookup result display */}
                        {aiWordResult && (
                            <div className="bg-amber-50/50 border border-amber-200/60 p-5 rounded-2xl space-y-3 relative overflow-hidden animate-fade-in">
                                <div className="absolute top-0 right-0 p-2 bg-amber-500 text-[10px] text-white font-extrabold uppercase rounded-bl tracking-wider shadow-inner">KẾT QUẢ TRA AI</div>
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-3xl font-serif text-stone-800 font-bold">
                                              {scriptMode === 'traditional' && aiWordResult.traditional ? aiWordResult.traditional : aiWordResult.simplified}
                                            </span>
                                            {aiWordResult.traditional && aiWordResult.traditional !== aiWordResult.simplified && (
                                                <span className="text-sm text-stone-400 font-serif font-medium">
                                                  ({scriptMode === 'traditional' ? aiWordResult.simplified : aiWordResult.traditional})
                                                </span>
                                            )}
                                            <button 
                                                onClick={() => speakText(scriptMode === 'traditional' && aiWordResult.traditional ? aiWordResult.traditional : aiWordResult.simplified)}
                                                className="text-stone-400 hover:text-china-red ml-1.5 transition-colors"
                                                title="Nghe phát âm"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                                            </button>
                                        </div>
                                        <p className="text-china-red font-mono font-bold text-sm mt-1">{aiWordResult.pinyin}</p>
                                        <p className="text-stone-700 text-sm font-semibold mt-1">Nghĩa tiếng Việt: <span className="text-china-red underline">{aiWordResult.vietnamese}</span></p>
                                    </div>
                                    
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => {
                                                const activeWord = scriptMode === 'traditional' && aiWordResult.traditional ? aiWordResult.traditional : aiWordResult.simplified;
                                                setSelectedWritingChar(activeWord[0]);
                                                setExpandedLesson(null);
                                                setActiveTab('writing');
                                                speakText(activeWord);
                                                setTimeout(() => {
                                                    document.getElementById('practice-canvas-container')?.scrollIntoView({ behavior: 'smooth' });
                                                }, 150);
                                            }}
                                            className="px-4 py-2 bg-white border border-stone-200 hover:border-china-red text-stone-700 hover:text-china-red text-xs font-bold rounded-xl transition-colors shadow-sm flex items-center gap-1"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                            Luyện viết nét chữ
                                        </button>
                                        <button
                                            onClick={async () => {
                                                setAiWordLoading(true);
                                                setAiWordError('');
                                                try {
                                                    const sentence = await generateExample(aiWordResult.simplified);
                                                    setAiWordResult({
                                                        ...aiWordResult,
                                                        example: sentence
                                                    });
                                                } catch (e) {
                                                    console.error(e);
                                                    setAiWordError("Không thể tạo câu ví dụ mẫu lúc này từ AI. Vui lòng bấm thử lại nhé!");
                                                } finally {
                                                    setAiWordLoading(false);
                                                }
                                            }}
                                            className="px-4 py-2 bg-china-red text-white text-xs font-bold rounded-xl hover:bg-china-red/90 transition-all shadow-sm flex items-center gap-1"
                                        >
                                            💡 Tạo ví dụ ngữ cảnh AI
                                        </button>
                                    </div>
                                </div>
                                
                                {aiWordResult.notes && (
                                    <div className="pt-2.5 border-t border-stone-200/60 mt-2">
                                        <p className="text-[11px] text-stone-500 font-bold uppercase tracking-wide">💡 Phân tích ngữ pháp / Chi chú đặc biệt:</p>
                                        <p className="text-xs text-stone-600 mt-1 leading-relaxed italic">{aiWordResult.notes}</p>
                                    </div>
                                )}

                                {aiWordResult.example && (
                                    <div className="p-3.5 bg-white rounded-xl border border-amber-200/50 space-y-1 mt-2.5 animate-fade-in shadow-inner">
                                        <p className="text-[10px] text-amber-500 font-bold uppercase tracking-wider">🌟 Câu ví dụ thực tế:</p>
                                        <p className="text-base font-serif text-stone-800 font-bold flex items-center justify-between">
                                            <span>
                                              {scriptMode === 'traditional' ? aiWordResult.example.traditional : aiWordResult.example.simplified}{' '}
                                              <span className="text-xs text-stone-400 font-medium">
                                                ({scriptMode === 'traditional' ? aiWordResult.example.simplified : aiWordResult.example.traditional})
                                              </span>
                                            </span>
                                            <button onClick={() => speakText(scriptMode === 'traditional' ? aiWordResult.example.traditional : aiWordResult.example.simplified)} className="text-stone-300 hover:text-china-red">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                                            </button>
                                        </p>
                                        <p className="text-xs text-china-red font-mono font-semibold">{aiWordResult.example.pinyin}</p>
                                        <p className="text-xs text-stone-600 font-medium italic">{aiWordResult.example.vietnamese}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {aiWordError && (
                            <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-600 rounded-xl font-medium">
                                {aiWordError}
                            </div>
                        )}

                        {/* Local filtered list */}
                        <div className="space-y-3 font-sans">
                            <div className="text-xs font-bold text-stone-500 uppercase tracking-widest">
                                Từ vựng đã nạp ({
                                    activeDictionaryWords.filter(w => {
                                        const q = dictSearchQuery.toLowerCase();
                                        const matchesSearch = w.simplified.includes(dictSearchQuery) || w.traditional.includes(dictSearchQuery) || w.vietnamese.toLowerCase().includes(q) || w.pinyin.toLowerCase().includes(q);
                                        const matchesCat = selectedCategoryFilter === 'Tất cả' || w.category === selectedCategoryFilter;
                                        return matchesSearch && matchesCat;
                                    }).length
                                } từ)
                            </div>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-[350px] overflow-y-auto pr-1">
                                {activeDictionaryWords.filter(w => {
                                    const q = dictSearchQuery.toLowerCase();
                                    const matchesSearch = w.simplified.includes(dictSearchQuery) || w.traditional.includes(dictSearchQuery) || w.vietnamese.toLowerCase().includes(q) || w.pinyin.toLowerCase().includes(q);
                                    const matchesCat = selectedCategoryFilter === 'Tất cả' || w.category === selectedCategoryFilter;
                                    return matchesSearch && matchesCat;
                                }).map((word, wIdx) => (
                                    <div
                                        key={`${word.traditional}-${wIdx}`}
                                        onClick={() => {
                                            setAiWordResult({
                                                simplified: word.simplified,
                                                traditional: word.traditional,
                                                pinyin: word.pinyin,
                                                vietnamese: word.vietnamese,
                                                notes: curriculumSystem === 'tocfl'
                                                  ? `Từ vựng Phồn thể chủ đề [${word.category}] chuẩn TOCFL Band ${activeBandInfo.code} (${activeBandInfo.zhName}).`
                                                  : `Từ vựng thuộc chủ đề [${word.category}] chuẩn HSK ${word.level}. Thường xuyên gặp trong các cấu trúc giao tiếp hàng ngày.`
                                            });
                                        }}
                                        className="p-3 bg-stone-50 border border-stone-200 hover:border-china-red/30 hover:bg-stone-100/50 rounded-xl transition-all cursor-pointer flex items-center justify-between group shadow-sm hover:shadow-md"
                                    >
                                        <div>
                                            <div className="flex items-baseline gap-1.5">
                                                <span className="text-xl font-serif text-stone-800 font-bold group-hover:text-china-red transition-colors">
                                                  {scriptMode === 'traditional' ? word.traditional : word.simplified}
                                                </span>
                                                <span className="text-[10px] text-stone-400 font-mono font-medium">({word.pinyin})</span>
                                            </div>
                                            <div className="text-xs text-stone-500 font-medium mt-0.5 truncate max-w-[150px]">{word.vietnamese}</div>
                                        </div>
                                        <div className="text-[10px] bg-white border border-stone-200 text-stone-500 px-2 py-0.5 rounded-md font-bold group-hover:bg-china-red group-hover:text-white group-hover:border-china-red transition-all">
                                            Học ngay
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Expanded Lessons Navigator */}
            <div className="grid grid-cols-1 gap-4">
                {lessons.map((lesson) => {
                  const isCurrentExpanded = expandedLesson === lesson.id;
                  return (
                    <div key={lesson.id} className={`bg-white border rounded-2xl overflow-hidden shadow-sm transition-all duration-300 ${isCurrentExpanded ? 'border-china-red/60 shadow-md ring-1 ring-china-red/5' : 'border-stone-200'}`}>
                      {/* Lesson title bar */}
                      <button 
                         className={`w-full px-6 py-4 flex items-center justify-between text-left transition-colors ${isCurrentExpanded ? 'bg-stone-50 border-b border-stone-100' : 'hover:bg-stone-50/50'}`}
                         onClick={() => {
                            if (isCurrentExpanded) {
                               setExpandedLesson(null);
                            } else {
                               setExpandedLesson(lesson.id);
                               setActiveTab('vocab');
                               setIsUsingAiQuiz(false);
                            }
                         }}
                      >
                        <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="font-bold text-stone-800 text-base sm:text-lg flex items-center gap-2">
                                   <span className="text-china-red font-serif">{scriptMode === 'traditional' ? `第 ${lesson.id} 課:` : `第 ${lesson.id} 课:`}</span>
                                   <span>{lesson.title}</span>
                                </h4>
                                {lessonScores[lesson.id] !== undefined && (
                                   <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                                      lessonScores[lesson.id] >= 90 ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                                      lessonScores[lesson.id] >= 60 ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                                      'bg-stone-100 text-stone-600'
                                   }`}>
                                      <span>{lessonScores[lesson.id] >= 90 ? '🏆' : lessonScores[lesson.id] >= 60 ? '✓' : '📖'}</span>
                                      <span>{lessonScores[lesson.id]}%</span>
                                   </span>
                                )}
                            </div>
                            <p className="text-xs text-stone-400 font-sans mt-0.5">{lesson.description}</p>
                        </div>
                        <div className={`transform transition-transform duration-200 ${isCurrentExpanded ? 'rotate-180 text-china-red' : 'text-stone-400'}`}>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                        </div>
                      </button>
                      
                      {isCurrentExpanded && (
                         <div className="bg-stone-100/30">
                             {/* Tabs navigation menu */}
                             <div className="flex border-b border-stone-200 bg-stone-50/70 overflow-x-auto scrollbar-hide">
                                 {[
                                   { id: 'vocab', label: '📖 Từ vựng' },
                                   { id: 'writing', label: '✍️ Tập viết' },
                                   { id: 'grammar', label: '📚 Ngữ pháp' },
                                   { id: 'reading', label: '💬 Hội thoại & Đọc hiểu' },
                                   { id: 'practice', label: '🧩 Ôn tập & Bài tập' },
                                   { id: 'test', label: '⏱️ Kiểm tra đánh giá' },
                                   { id: 'ai-quiz', label: '✨ AI Thách đấu' }
                                 ].map(tab => (
                                     <button
                                         key={tab.id}
                                         onClick={() => { setActiveTab(tab.id as any); setIsUsingAiQuiz(false); }}
                                         className={`flex-shrink-0 whitespace-nowrap px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all ${activeTab === tab.id || (tab.id === 'practice' && activeTab === 'quiz') ? 'border-china-red text-china-red bg-white font-bold' : 'border-transparent text-stone-500 hover:text-stone-800 hover:bg-stone-200/40'}`}
                                     >
                                         {tab.label}
                                     </button>
                                 ))}
                             </div>

                             {/* Tab Display Area */}
                             <div className="p-4 sm:p-6 bg-white min-h-[350px]">
                                 
                                 {/* Tab 1: Vocab */}
                                 {activeTab === 'vocab' && (
                                     <div className="space-y-4">
                                         <div className="flex items-center justify-between bg-stone-50 p-3 rounded-xl border border-stone-200/60 mb-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs text-stone-500 font-medium hidden sm:inline">Từ mới:</span>
                                                <button
                                                  onClick={() => setPrintModalVocab(lesson.vocab)}
                                                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-stone-100 text-stone-700 text-xs font-bold rounded-lg border border-stone-200 shadow-sm transition-colors"
                                                  title="In vở tập viết chữ Hán cho toàn bộ từ vựng bài học này"
                                                >
                                                  <svg className="w-3.5 h-3.5 text-china-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                                                  <span>In vở viết bài này (A4)</span>
                                                </button>
                                             </div>
                                            <div className="flex items-center gap-2 bg-white px-2 py-1 rounded-md shadow-sm border border-stone-200">
                                                 <span className="text-[10px] text-stone-500 font-bold">Chạm học Thẻ nhớ</span>
                                                 <button 
                                                    onClick={() => setIsFlashcardMode(!isFlashcardMode)}
                                                    className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-300 ${isFlashcardMode ? 'bg-china-red' : 'bg-stone-300'}`}
                                                 >
                                                     <div className={`w-3.5 h-3.5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${isFlashcardMode ? 'translate-x-4' : 'translate-x-0'}`}></div>
                                                 </button>
                                            </div>
                                         </div>

                                         <div className={`grid gap-4 ${isFlashcardMode ? 'grid-cols-2' : 'grid-cols-1 md:grid-cols-2'}`}>
                                             {lesson.vocab.map(word => (
                                                 <WordCard 
                                                     key={word.id} 
                                                     word={word} 
                                                     isFlashcardMode={isFlashcardMode} 
                                                     onOpenWriting={(char) => { setSelectedWritingChar(char); setActiveTab('writing'); }} onOpenPrintSheet={setPrintModalVocab} scriptMode={scriptMode}
                                                 />
                                             ))}
                                         </div>
                                     </div>
                                 )}

                                 {/* Tab 2: Writing & Stroke order */}
                                 {activeTab === 'writing' && (
                                     <div className="space-y-6">
                                         <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                                            
                                            {/* Tracing Canvas Panel */}
                                            <div id="practice-canvas-container" className="md:col-span-5 flex flex-col items-center gap-3">
                                                <div className="text-xs font-bold text-stone-500 self-start">BẢNG TẬP VIẾT NÉT:</div>
                                                <div className="relative border border-stone-200 rounded-xl overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] shadow-inner">
                                                     {/* Standard chinese calligraphy red dashed divider structure */}
                                                     <div className="absolute inset-0 pointer-events-none opacity-20">
                                                        <div className="absolute top-1/2 left-0 w-full h-px bg-red-600 border-t border-dashed"></div>
                                                        <div className="absolute left-1/2 top-0 h-full w-px bg-red-600 border-l border-dashed"></div>
                                                        <div className="absolute top-0 left-0 w-full h-full border-2 border-red-500/20"></div>
                                                        {/* Diagonals */}
                                                        <div className="absolute inset-0 flex items-center justify-center">
                                                            <div className="w-[141%] h-0.5 bg-red-600/50 border-t border-dotted transform rotate-45"></div>
                                                        </div>
                                                        <div className="absolute inset-0 flex items-center justify-center">
                                                            <div className="w-[141%] h-0.5 bg-red-600/50 border-t border-dotted transform -rotate-45"></div>
                                                        </div>
                                                     </div>
                                                     <canvas 
                                                        ref={canvasRef}
                                                        width={240}
                                                        height={240}
                                                        className="touch-none cursor-crosshair bg-stone-50"
                                                        onMouseDown={handleStartDrawing}
                                                        onMouseMove={handleDraw}
                                                        onMouseUp={handleStopDrawing}
                                                        onMouseLeave={handleStopDrawing}
                                                        onTouchStart={handleStartDrawing}
                                                        onTouchMove={handleDraw}
                                                        onTouchEnd={handleStopDrawing}
                                                     />
                                                </div>

                                                <div className="flex gap-2 w-full max-w-[240px]">
                                                    <button onClick={clearWritingCanvas} className="flex-1 py-1 px-3 bg-stone-100 text-stone-700 text-xs rounded hover:bg-stone-200 font-semibold border border-stone-200 transition-colors">
                                                        Xóa Nét
                                                    </button>
                                                    <button onClick={() => speakText(selectedWritingChar)} className="py-1 px-3 bg-white text-stone-600 border border-stone-200 text-xs rounded hover:text-china-red transition-all flex items-center gap-1 font-semibold">
                                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                                                        Nghe
                                                    </button>
                                                </div>

                                                {/* Brush diameter sliders */}
                                                <div className="w-full max-w-[240px] flex items-center justify-between gap-2 mt-1">
                                                     <span className="text-[10px] text-stone-400 font-bold whitespace-nowrap">Độ dày bút:</span>
                                                     <input 
                                                        type="range" 
                                                        min="4" 
                                                        max="22" 
                                                        value={brushSize} 
                                                        onChange={(e) => setBrushSize(Number(e.target.value))}
                                                        className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-china-red"
                                                     />
                                                     <span className="text-[10px] text-stone-500 font-mono font-bold">{brushSize}px</span>
                                                </div>
                                            </div>

                                            {/* Instructions and stroke selectors */}
                                            <div className="md:col-span-7 space-y-4">
                                                <div>
                                                   <span className="text-xs font-bold text-stone-400">CHỌN CHỮ TRONG BÀI ĐỂ TẬP VIẾT:</span>
                                                   <div className="flex flex-wrap gap-2 mt-1.5">
                                                        {lesson.vocab.map(v => {
                                                            const curChar = scriptMode === 'traditional' ? v.traditional[0] : v.simplified[0];
                                                            return (
                                                                <button
                                                                    key={v.id}
                                                                    onClick={() => setSelectedWritingChar(curChar)}
                                                                    className={`w-9 h-9 font-serif text-lg rounded-lg border transition-all hover:bg-red-50 hover:text-china-red flex items-center justify-center ${selectedWritingChar === curChar ? 'border-china-red bg-red-50 text-china-red font-bold shadow-sm' : 'border-stone-200 text-stone-700 bg-white'}`}
                                                                >
                                                                    {curChar}
                                                                </button>
                                                            );
                                                        })}
                                                   </div>
                                                </div>

                                                {/* Traced Character Information Guides */}
                                                <div>
                                                    <span className="text-xs font-bold text-stone-400">QUY TẮC NÉT & SẮC THÁI CẤU THÀNH:</span>
                                                    {lesson.writingGuides.filter(g => g.character === selectedWritingChar).map((guide, idx) => (
                                                        <div key={idx} className="mt-1.5 bg-stone-50 border border-stone-100 rounded-xl p-3.5 space-y-2">
                                                            <div className="flex justify-between items-center border-b border-stone-200/50 pb-1">
                                                                <h5 className="font-serif text-lg text-stone-800 font-bold">Chữ "{guide.character}"</h5>
                                                                <span className="text-[10px] font-bold bg-stone-200 text-stone-600 py-0.5 px-1.5 rounded">{guide.strokesCount} nét bút</span>
                                                            </div>
                                                            {guide.meaningOfComponents && (
                                                                <p className="text-xs text-stone-600"><span className="font-semibold text-stone-700">Bộ thủ/Nguồn gốc:</span> {guide.meaningOfComponents}</p>
                                                            )}
                                                            <div className="text-xs text-stone-600 space-y-1">
                                                                <span className="font-semibold text-stone-700 block">Quy tắc viết chuẩn:</span>
                                                                {guide.strokeOrderRules.map((rule, rIdx) => (
                                                                    <div key={rIdx} className="flex items-center gap-1.5 pl-1 text-stone-500 font-sans">
                                                                        <span className="w-1.5 h-1.5 rounded-full bg-china-red/70"></span>
                                                                        <span>{rule}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                    {lesson.writingGuides.filter(g => g.character === selectedWritingChar).length === 0 && (
                                                        <div className="mt-1.5 bg-stone-50 border border-stone-100 rounded-xl p-3 text-stone-400 italic text-center text-xs">
                                                            Chưa có tài liệu phân tích sâu về bộ thủ cho chữ này. Hãy luyện vẽ tự nhiên theo nét mờ hướng dẫn trên ô lưới vẽ.
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                         </div>

                                         {/* Core Calligraphy stroke structures */}
                                         <div className="bg-stone-50/50 p-4 rounded-xl border border-stone-200/60 text-xs">
                                             <h5 className="font-bold text-stone-700 mb-2 border-b border-stone-200 pb-1">7 Quy tắc viết bút thuận tiếng Trung cốt lõi:</h5>
                                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 font-sans text-stone-500">
                                                 <div>1. <strong>Ngang trước sổ sau</strong> (E.g. 十)</div>
                                                 <div>2. <strong>Phẩy trước mác sau</strong> (E.g. 八)</div>
                                                 <div>3. <strong>Trên trước dưới sau</strong> (E.g. 三)</div>
                                                 <div>4. <strong>Trái trước phải sau</strong> (E.g. 们)</div>
                                                 <div>5. <strong>Ngoài trước trong sau</strong> (E.g. 月)</div>
                                                 <div>6. <strong>Vào trước đóng cửa sau</strong> (E.g. 国)</div>
                                                 <div>7. <strong>Giữa trước hai bên sau</strong> (E.g. 小)</div>
                                             </div>
                                         </div>
                                     </div>
                                 )}

                                 {/* Tab 3: Grammar */}
                                 {activeTab === 'grammar' && (
                                     <div className="space-y-6">
                                         {lesson.grammar.map((gPoint, idx) => (
                                             <div key={idx} className="border-l-4 border-china-red bg-stone-50/50 p-4 rounded-r-xl shadow-sm border border-stone-200/60 relative">
                                                 <span className="text-[10px] font-bold text-china-red uppercase block tracking-wider">Cấu trúc #{idx+1}</span>
                                                 <h4 className="font-bold text-base text-stone-800 mt-1">{gPoint.title}</h4>
                                                 
                                                 <div className="my-2 bg-stone-100 border border-stone-200 rounded px-3 py-1 text-xs font-mono font-semibold text-stone-700 flex justify-between items-center">
                                                     <code>Móng mẫu câu: {gPoint.structure}</code>
                                                 </div>

                                                 <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">{gPoint.explanation}</p>

                                                 <div className="mt-4 space-y-2">
                                                     <span className="text-[10px] font-bold text-stone-400 block uppercase">Mẫu ví dụ thực tế:</span>
                                                     {gPoint.examples.map((ex, exIdx) => (
                                                         <div key={exIdx} className="bg-white p-3 rounded border border-stone-200/50 space-y-1 relative group shadow-sm">
                                                             <p className="font-serif text-[15px] text-stone-800 leading-normal flex justify-between items-center">
                                                                <span>{scriptMode === 'traditional' ? ex.traditional : ex.simplified} <span className="text-xs text-stone-400">({scriptMode === 'traditional' ? ex.simplified : ex.traditional})</span></span>
                                                                <button onClick={() => speakText(scriptMode === 'traditional' ? ex.traditional : ex.simplified)} className="text-stone-300 hover:text-china-red transition-colors p-1" title="Phát âm câu">
                                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                                                                </button>
                                                             </p>
                                                             <p className="text-xs text-china-red font-semibold font-mono">{ex.pinyin}</p>
                                                             <p className="text-xs text-stone-500 italic font-sans">{ex.vietnamese}</p>
                                                         </div>
                                                     ))}
                                                 </div>

                                                 {/* Explain with AI dynamic */}
                                                 <div className="mt-4 flex justify-end">
                                                      <button
                                                         onClick={() => handleDeepGrammarExplain(gPoint)}
                                                         className="py-1 px-3.5 bg-china-red/5 hover:bg-china-red/10 border border-china-red/15 text-china-red text-xs rounded-lg font-semibold flex items-center gap-1.5 transition-all shadow-sm"
                                                      >
                                                          {grammarExpLoading === gPoint.title ? (
                                                              <span className="inline-block animate-spin rounded-full h-3 w-3 border-2 border-china-red border-t-transparent"></span>
                                                          ) : (
                                                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                                          )}
                                                          {grammarExpLoading === gPoint.title ? "AI đang phân tích..." : "Giải thích chuyên sâu bằng AI"}
                                                      </button>
                                                 </div>
                                             </div>
                                         ))}
                                     </div>
                                 )}

                                  {/* Tab 4: Dialogue & Short Passage Reading Comprehension */}
                                  {activeTab === 'reading' && (
                                      <LessonReadingSection
                                          lesson={lesson}
                                          scriptMode={scriptMode}
                                          tocflBand={curriculumSystem === 'tocfl' ? tocflBand : undefined}
                                      />
                                  )}

                                  {/* Tab 5: Comprehensive Review & Practice Exercises */}
                                  {(activeTab === 'practice' || (activeTab === 'quiz' && !isUsingAiQuiz)) && (
                                      <LessonReviewTest
                                          lesson={lesson}
                                          level={curriculumSystem === 'tocfl' ? tocflBandToHskLevel(tocflBand) : level}
                                          initialMode="practice"
                                          scriptMode={scriptMode}
                                          storagePrefix={activeStoragePrefix}
                                          systemLabel={curriculumSystem === 'tocfl' ? `TOCFL Band ${tocflBand}` : `HSK ${level}`}
                                          onTestCompleted={handleTestCompleted}
                                      />
                                  )}

                                  {/* Tab 5: Timed Assessment Test */}
                                  {activeTab === 'test' && (
                                      <LessonReviewTest
                                          lesson={lesson}
                                          level={curriculumSystem === 'tocfl' ? tocflBandToHskLevel(tocflBand) : level}
                                          initialMode="test"
                                          scriptMode={scriptMode}
                                          storagePrefix={activeStoragePrefix}
                                          systemLabel={curriculumSystem === 'tocfl' ? `TOCFL Band ${tocflBand}` : `HSK ${level}`}
                                          onTestCompleted={handleTestCompleted}
                                      />
                                  )}

                                  {/* Tab 6: Dynamic AI Quiz Challenge */}
                                  {activeTab === 'quiz' && isUsingAiQuiz && (
                                      <LessonReviewTest
                                          lesson={lesson}
                                          level={curriculumSystem === 'tocfl' ? tocflBandToHskLevel(tocflBand) : level}
                                          initialMode="practice"
                                          scriptMode={scriptMode}
                                          customQuestions={aiQuestions}
                                          storagePrefix={activeStoragePrefix}
                                          systemLabel={curriculumSystem === 'tocfl' ? `TOCFL Band ${tocflBand}` : `HSK ${level}`}
                                          onTestCompleted={handleTestCompleted}
                                      />
                                  )}

                                 {/* Tab 5: Dynamic AI practice setup */}
                                 {activeTab === 'ai-quiz' && (
                                     <div className="space-y-6">
                                         <div className="bg-amber-50 rounded-2xl p-4 sm:p-5 border border-amber-200/50 space-y-3 shadow-sm relative">
                                             <span className="text-[10px] font-bold text-amber-700 bg-amber-200 px-2 py-0.5 rounded uppercase font-mono tracking-wider">Học sâu AI vô tận</span>
                                             <h4 className="font-bold text-base sm:text-lg text-stone-800 font-serif">Trình Tổng Hợp Câu Hỏi AI Độc Quyền</h4>
                                             <p className="text-xs sm:text-sm text-stone-600 leading-normal font-sans">
                                                Hệ thống sẽ kéo toàn bộ danh từ, động từ mới và mẫu câu ngữ pháp đã học ở Bài học này, sau đó sử dụng mô hình trí tuệ nhân tạo Gemini để thiết kế ngẫu nhiên đề thi phản xạ từ vựng đầy phấn khích cho riêng bạn tốt nhất!
                                             </p>

                                             {/* Options selection */}
                                             <div className="flex flex-col sm:flex-row gap-4 pt-2 border-t border-amber-200/40">
                                                 <div className="flex-1 space-y-1.5">
                                                     <label className="text-[10px] font-bold text-stone-500 uppercase">Cấp độ khó của đề thi:</label>
                                                     <div className="flex gap-2">
                                                         {['easy', 'medium', 'hard'].map(diff => (
                                                             <button
                                                                key={diff}
                                                                onClick={() => setAiDifficulty(diff as any)}
                                                                className={`flex-1 py-1 px-3 text-xs font-semibold rounded-lg border uppercase transition-all whitespace-nowrap ${aiDifficulty === diff ? 'bg-china-red text-white border-china-red shadow-sm' : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-100'}`}
                                                             >
                                                                 {diff === 'easy' ? 'Dễ' : diff === 'medium' ? 'Vừa' : 'Khó'}
                                                             </button>
                                                         ))}
                                                     </div>
                                                 </div>
                                                 <div className="flex justify-end items-end pb-0.5">
                                                      <button
                                                         onClick={handleLoadAiQuiz}
                                                         disabled={aiQuizLoading}
                                                         className="w-full sm:w-auto py-2 px-5 bg-stone-800 hover:bg-stone-700 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all disabled:bg-stone-300 shadow-md border border-stone-800"
                                                      >
                                                          {aiQuizLoading ? (
                                                              <span className="inline-block animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent"></span>
                                                          ) : (
                                                              <svg className="w-4 h-4 text-china-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                                          )}
                                                          {aiQuizLoading ? "AI đang phát hành đề..." : "Khởi Tạo Đề Thi AI"}
                                                      </button>
                                                 </div>
                                             </div>
                                         </div>

                                         <div className="bg-stone-50 p-4 border border-stone-100 rounded-xl">
                                             <h5 className="text-xs font-bold text-stone-500 mb-2 font-mono">Dữ liệu nạp từ điển luyện thi:</h5>
                                             <div className="flex flex-wrap gap-1.5">
                                                 {activeLesson?.vocab.map(v => (
                                                     <span key={v.id} className="text-xs font-semibold bg-white border border-stone-100 px-2 py-0.5 rounded text-stone-600 font-serif shadow-sm">{scriptMode === 'traditional' ? v.traditional : v.simplified}</span>
                                                 ))}
                                                 {activeLesson?.grammar.map((g, idx) => (
                                                     <span key={idx} className="text-[10px] font-bold bg-white border border-stone-100 px-2 py-0.5 rounded text-china-red shadow-sm">{g.title}</span>
                                                 ))}
                                             </div>
                                         </div>
                                     </div>
                                 )}

                             </div>
                         </div>
                      )}

                    </div>
                  );
                })}
            </div>
        </>
      )}

      {/* Grammar AI deep analyzer Popup Modal */}
      {grammarExplanation && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm transition-all" onClick={() => setGrammarExplanation('')}>
              <div className="bg-[#fdfbf7] rounded-2xl w-full max-w-lg flex flex-col max-h-[85vh] shadow-2xl animate-scale-up border border-stone-200" onClick={e => e.stopPropagation()}>
                    <div className="px-5 py-4 bg-gradient-to-r from-stone-800 to-stone-900 text-white rounded-t-2xl flex justify-between items-center border-b border-stone-700">
                         <div className="flex items-center gap-2">
                             <div className="w-5 h-5 bg-china-red text-china-gold font-serif text-[11px] font-bold flex items-center justify-center rounded">
                                 AI
                             </div>
                             <h4 className="font-bold text-sm sm:text-base font-serif">Nhà Khai Phóng Ngữ Pháp Gemini</h4>
                         </div>
                         <button onClick={() => setGrammarExplanation('')} className="text-stone-300 hover:text-white transition-colors">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                         </button>
                    </div>

                    {/* Scrollable analysis */}
                    <div className="p-5 overflow-y-auto space-y-2 select-text custom-scrollbar">
                         {renderSimpleMarkdown(grammarExplanation)}
                    </div>

                    <div className="px-5 py-3 border-t bg-stone-50 flex justify-end gap-2 rounded-b-2xl">
                         <button onClick={() => setGrammarExplanation('')} className="py-1.5 px-4 bg-stone-200 text-stone-700 text-xs font-bold rounded-lg hover:bg-stone-300 transition-colors">
                              Đã hiểu bài !
                         </button>
                    </div>
              </div>
          </div>
      )}


      {/* Printable Writing Sheet Modal Overlay */}
      {printModalVocab && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm overflow-y-auto p-2 sm:p-4 print:p-0 print:bg-white">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-4 sm:p-6 my-4 border border-stone-200 relative print:border-none print:shadow-none print:p-0 print:my-0">
            <button
              onClick={() => setPrintModalVocab(null)}
              className="absolute top-4 right-4 p-2 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-full z-10 print:hidden transition-colors shadow-sm"
              title="Đóng"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <WritingSheetGenerator
              initialVocab={printModalVocab}
              scriptMode={scriptMode}
              onBack={() => setPrintModalVocab(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
