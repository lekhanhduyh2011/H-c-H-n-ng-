import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Lesson, TOCFLBand, ReadingQuestion } from '../types';
import { generateLessonReadingContent } from '../services/readingContentGenerator';
import { pinyinTextToZhuyin } from '../zhuyinData';

interface LessonReadingSectionProps {
  lesson: Lesson;
  scriptMode: 'simplified' | 'traditional';
  tocflBand?: TOCFLBand;
}

export const LessonReadingSection: React.FC<LessonReadingSectionProps> = ({
  lesson,
  scriptMode,
  tocflBand
}) => {
  const [subMode, setSubMode] = useState<'dialogue' | 'passage'>('dialogue');
  const [showPinyin, setShowPinyin] = useState<boolean>(true);
  const [showZhuyin, setShowZhuyin] = useState<boolean>(scriptMode === 'traditional');
  const [showVietnamese, setShowVietnamese] = useState<boolean>(true);
  const [passageLayout, setPassageLayout] = useState<'paragraph' | 'line-by-line'>('paragraph');
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [activePlayingId, setActivePlayingId] = useState<string | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState<boolean>(false);

  // Selected keyword spotlight in passage view
  const [selectedKeywordIdx, setSelectedKeywordIdx] = useState<number | null>(null);

  // Reading comprehension quiz state (keyed by question.id)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  const cancelPlaybackRef = useRef<boolean>(false);
  const isTrad = scriptMode === 'traditional';

  const readingData = useMemo(() => {
    if (lesson.dialogue && lesson.readingPassage) {
      return {
        dialogue: lesson.dialogue,
        readingPassage: lesson.readingPassage
      };
    }
    return generateLessonReadingContent(lesson, tocflBand);
  }, [lesson, tocflBand]);

  const stopAudio = () => {
    cancelPlaybackRef.current = true;
    setIsPlayingAll(false);
    setActivePlayingId(null);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  useEffect(() => {
    setSelectedAnswers({});
    setSelectedKeywordIdx(null);
    stopAudio();
  }, [lesson.id, scriptMode, tocflBand]);

  useEffect(() => {
    setShowZhuyin(scriptMode === 'traditional');
  }, [scriptMode]);

  useEffect(() => {
    return () => {
      cancelPlaybackRef.current = true;
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakSingle = (text: string, itemId?: string) => {
    if (!text || !('speechSynthesis' in window)) return;
    cancelPlaybackRef.current = true;
    window.speechSynthesis.cancel();
    setIsPlayingAll(false);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = isTrad ? 'zh-TW' : 'zh-CN';
    utterance.rate = speechRate;
    if (itemId) setActivePlayingId(itemId);
    utterance.onend = () => setActivePlayingId(null);
    utterance.onerror = () => setActivePlayingId(null);
    window.speechSynthesis.speak(utterance);
  };

  const playSequence = (items: Array<{ id: string; text: string }>) => {
    if (!('speechSynthesis' in window) || items.length === 0) return;
    if (isPlayingAll) {
      stopAudio();
      return;
    }

    window.speechSynthesis.cancel();
    cancelPlaybackRef.current = false;
    setIsPlayingAll(true);

    const playNext = (index: number) => {
      if (cancelPlaybackRef.current || index >= items.length) {
        setIsPlayingAll(false);
        setActivePlayingId(null);
        return;
      }

      const item = items[index];
      setActivePlayingId(item.id);
      const utterance = new SpeechSynthesisUtterance(item.text);
      utterance.lang = isTrad ? 'zh-TW' : 'zh-CN';
      utterance.rate = speechRate;
      utterance.onend = () => {
        if (!cancelPlaybackRef.current) {
          setTimeout(() => playNext(index + 1), 280);
        }
      };
      utterance.onerror = () => {
        setIsPlayingAll(false);
        setActivePlayingId(null);
      };
      window.speechSynthesis.speak(utterance);
    };

    playNext(0);
  };

  const currentDialogue = readingData.dialogue;
  const currentPassage = readingData.readingPassage;
  const currentQuestions: ReadingQuestion[] =
    subMode === 'dialogue' ? currentDialogue.questions : currentPassage.questions;

  const answeredCount = currentQuestions.filter(q => selectedAnswers[q.id] !== undefined).length;
  const correctCount = currentQuestions.filter(q => selectedAnswers[q.id] === q.answer).length;

  const handlePlayAllCurrent = () => {
    if (subMode === 'dialogue') {
      playSequence(
        currentDialogue.lines.map(line => ({
          id: line.id,
          text: isTrad ? line.traditional : line.simplified
        }))
      );
    } else {
      playSequence(
        currentPassage.sentences.map(sent => ({
          id: sent.id,
          text: isTrad ? sent.traditional : sent.simplified
        }))
      );
    }
  };

  const handleSwitchMode = (mode: 'dialogue' | 'passage') => {
    stopAudio();
    setSubMode(mode);
  };

  return (
    <div className="space-y-6">
      {/* Top Toolbar: Mode Switcher & Reading Scaffolding Controls */}
      <div className="flex flex-col gap-3 border-b border-stone-200 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {/* Segmented Mode Control */}
          <div className="inline-flex p-1 bg-stone-100 rounded-xl self-start">
            <button
              onClick={() => handleSwitchMode('dialogue')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                subMode === 'dialogue'
                  ? 'bg-white text-china-red shadow-2xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Hội thoại ngắn
            </button>
            <button
              onClick={() => handleSwitchMode('passage')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                subMode === 'passage'
                  ? 'bg-white text-china-red shadow-2xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Đoạn văn đọc hiểu
            </button>
          </div>

          {/* Primary Play All + Speed */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setSpeechRate(prev => (prev === 1.0 ? 0.75 : 1.0))}
              className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                speechRate < 1.0
                  ? 'bg-amber-50 border-amber-300 text-amber-900'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
              title="Chuyển đổi tốc độ đọc"
            >
              Tốc độ: <span className="font-mono tabular-nums">{speechRate === 1.0 ? '1.0x' : '0.75x'}</span>
            </button>

            <button
              onClick={handlePlayAllCurrent}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                isPlayingAll
                  ? 'bg-stone-800 text-white hover:bg-stone-900'
                  : 'bg-china-red text-white hover:bg-red-700'
              }`}
            >
              {isPlayingAll ? (
                <>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="6" y="6" width="12" height="12" rx="1.5" />
                  </svg>
                  <span>Dừng đọc</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                  <span>Nghe toàn bài</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Reading Scaffolding Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowPinyin(prev => !prev)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                showPinyin
                  ? 'bg-stone-800 text-white border-stone-800'
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
              }`}
            >
              {showPinyin ? 'Ẩn Pinyin' : 'Hiện Pinyin'}
            </button>

            {isTrad && (
              <button
                onClick={() => setShowZhuyin(prev => !prev)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                  showZhuyin
                    ? 'bg-stone-800 text-white border-stone-800'
                    : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                }`}
              >
                {showZhuyin ? 'Ẩn Chú âm ㄅㄆㄇㄈ' : 'Hiện Chú âm ㄅㄆㄇㄈ'}
              </button>
            )}

            <button
              onClick={() => setShowVietnamese(prev => !prev)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                showVietnamese
                  ? 'bg-stone-800 text-white border-stone-800'
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
              }`}
            >
              {showVietnamese ? 'Ẩn dịch Việt' : 'Hiện dịch Việt'}
            </button>
          </div>

          {subMode === 'passage' && (
            <div className="inline-flex p-0.5 bg-stone-100 rounded-lg text-xs">
              <button
                onClick={() => setPassageLayout('paragraph')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap ${
                  passageLayout === 'paragraph' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                Đọc đoạn văn
              </button>
              <button
                onClick={() => setPassageLayout('line-by-line')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap ${
                  passageLayout === 'line-by-line' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                Tách từng câu
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ============================================================ */}
      {/* VIEW 1: SHORT DIALOGUE (HỘI THOẠI THỰC TẾ)                   */}
      {/* ============================================================ */}
      {subMode === 'dialogue' && (
        <div className="space-y-5">
          {/* Header & Clean Unboxed Metadata */}
          <div className="space-y-1">
            <h4 className="text-lg sm:text-xl font-bold text-stone-900" style={{ textWrap: 'balance' }}>
              {currentDialogue.title}
            </h4>
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span>{currentDialogue.scenario}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{currentDialogue.lines.length} lượt thoại</span>
              <span aria-hidden="true">·</span>
              <span>{isTrad ? 'Chữ Phồn thể (zh-TW)' : 'Chữ Giản thể (zh-CN)'}</span>
            </div>
          </div>

          {/* Dialogue Turns */}
          <div className="space-y-3 bg-stone-50/70 border border-stone-200 rounded-xl p-4 sm:p-5">
            {currentDialogue.lines.map(line => {
              const zhText = isTrad ? line.traditional : line.simplified;
              const isActive = activePlayingId === line.id;
              const isRoleB = line.role === 'B';

              return (
                <div
                  key={line.id}
                  className={`flex ${isRoleB ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`w-full sm:max-w-[85%] rounded-xl p-3.5 sm:p-4 border transition-colors ${
                      isActive
                        ? 'bg-rose-50/70 border-china-red'
                        : isRoleB
                        ? 'bg-stone-100/80 border-stone-200'
                        : 'bg-white border-stone-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <span className={`text-xs font-bold ${isRoleB ? 'text-stone-700' : 'text-china-red'}`}>
                        {line.speaker}
                      </span>
                      <button
                        onClick={() => speakSingle(zhText, line.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-china-red text-white border-china-red'
                            : 'bg-white text-stone-600 border-stone-200 hover:border-china-red hover:text-china-red'
                        }`}
                        title="Nghe câu thoại này"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                        </svg>
                        <span>{isActive ? 'Đang đọc' : 'Nghe'}</span>
                      </button>
                    </div>

                    <p className="font-serif text-base sm:text-lg text-stone-900 leading-relaxed font-medium">
                      {zhText}
                    </p>

                    {showPinyin && (
                      <p className="text-xs font-mono text-china-red mt-1.5 leading-relaxed">
                        {line.pinyin}
                      </p>
                    )}

                    {isTrad && showZhuyin && (
                      <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                        {pinyinTextToZhuyin(line.pinyin)}
                      </p>
                    )}

                    {showVietnamese && (
                      <p className="text-xs sm:text-sm text-stone-600 mt-1.5 pt-1.5 border-t border-stone-200/70 leading-relaxed">
                        {line.vietnamese}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* VIEW 2: SHORT PASSAGE (ĐOẠN VĂN NGẮN ĐỌC HIỂU)               */}
      {/* ============================================================ */}
      {subMode === 'passage' && (
        <div className="space-y-5">
          {/* Header & Clean Unboxed Metadata */}
          <div className="space-y-1">
            <h4 className="text-lg sm:text-xl font-bold text-stone-900" style={{ textWrap: 'balance' }}>
              {currentPassage.title}
            </h4>
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span>Chủ đề: {currentPassage.topic}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{currentPassage.sentences.length} câu</span>
              <span aria-hidden="true">·</span>
              <span>Chạm vào từng câu để nghe phát âm</span>
            </div>
          </div>

          {/* Paragraph Reading Layout */}
          {passageLayout === 'paragraph' ? (
            <div className="bg-stone-50/70 border border-stone-200 rounded-xl p-5 sm:p-6 space-y-5">
              {/* Flowing Chinese Passage */}
              <div className="font-serif text-lg sm:text-xl text-stone-900 leading-loose tracking-wide">
                {currentPassage.sentences.map((sent, idx) => {
                  const zhText = isTrad ? sent.traditional : sent.simplified;
                  const isActive = activePlayingId === sent.id;
                  return (
                    <span
                      key={sent.id}
                      onClick={() => speakSingle(zhText, sent.id)}
                      className={`cursor-pointer rounded px-1 py-0.5 transition-colors ${
                        isActive
                          ? 'bg-rose-100 text-china-red'
                          : 'hover:bg-stone-200/70'
                      }`}
                      title="Chạm để nghe câu này"
                    >
                      {zhText}
                      {idx < currentPassage.sentences.length - 1 ? ' ' : ''}
                    </span>
                  );
                })}
              </div>

              {/* Optional Pinyin / Zhuyin Block */}
              {(showPinyin || (isTrad && showZhuyin)) && (
                <div className="pt-4 border-t border-stone-200 space-y-2">
                  {showPinyin && (
                    <p className="text-xs sm:text-sm font-mono text-china-red leading-relaxed">
                      {currentPassage.sentences.map(s => s.pinyin).join(' ')}
                    </p>
                  )}
                  {isTrad && showZhuyin && (
                    <p className="text-xs text-stone-500 leading-relaxed">
                      {currentPassage.sentences.map(s => pinyinTextToZhuyin(s.pinyin)).join(' · ')}
                    </p>
                  )}
                </div>
              )}

              {/* Optional Vietnamese Translation Block */}
              {showVietnamese && (
                <div className="pt-4 border-t border-stone-200 space-y-1.5">
                  <span className="text-xs font-semibold text-stone-500 block">Bản dịch tham khảo</span>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {currentPassage.sentences.map(s => s.vietnamese).join(' ')}
                  </p>
                </div>
              )}
            </div>
          ) : (
            /* Line-by-line Breakdown Layout */
            <div className="space-y-3">
              {currentPassage.sentences.map((sent, idx) => {
                const zhText = isTrad ? sent.traditional : sent.simplified;
                const isActive = activePlayingId === sent.id;
                return (
                  <div
                    key={sent.id}
                    className={`p-4 rounded-xl border transition-colors ${
                      isActive ? 'bg-rose-50/60 border-china-red' : 'bg-white border-stone-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-mono font-bold text-stone-400 tabular-nums">
                            0{idx + 1}.
                          </span>
                          <p className="font-serif text-base sm:text-lg text-stone-900 font-medium leading-relaxed">
                            {zhText}
                          </p>
                        </div>
                        {showPinyin && (
                          <p className="text-xs font-mono text-china-red pl-7">{sent.pinyin}</p>
                        )}
                        {isTrad && showZhuyin && (
                          <p className="text-xs text-stone-500 pl-7">{pinyinTextToZhuyin(sent.pinyin)}</p>
                        )}
                        {showVietnamese && (
                          <p className="text-xs sm:text-sm text-stone-600 pl-7">{sent.vietnamese}</p>
                        )}
                      </div>
                      <button
                        onClick={() => speakSingle(zhText, sent.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors shrink-0 whitespace-nowrap ${
                          isActive
                            ? 'bg-china-red text-white border-china-red'
                            : 'bg-stone-50 text-stone-600 border-stone-200 hover:border-china-red hover:text-china-red'
                        }`}
                        title="Nghe câu này"
                      >
                        {isActive ? 'Đang đọc' : 'Nghe'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Target Vocabulary Keywords Strip */}
          <div className="space-y-2.5 pt-1">
            <div className="flex items-center justify-between text-xs text-stone-500">
              <span className="font-semibold text-stone-700">Từ vựng trọng tâm trong bài đọc</span>
              <span>Chạm vào từ để nghe và xem nghĩa</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {currentPassage.keywords.map((kw, idx) => {
                const kwChar = isTrad ? kw.traditional : kw.simplified;
                const isSelected = selectedKeywordIdx === idx;
                return (
                  <button
                    key={`${kw.simplified}-${idx}`}
                    onClick={() => {
                      setSelectedKeywordIdx(isSelected ? null : idx);
                      speakSingle(kwChar, `kw-${idx}`);
                    }}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-stone-800 text-white border-stone-800'
                        : 'bg-white text-stone-800 border-stone-200 hover:border-china-red'
                    }`}
                  >
                    <span className="font-serif text-sm font-bold">{kwChar}</span>
                    <span className={`font-mono text-[11px] ${isSelected ? 'text-stone-300' : 'text-stone-400'}`}>
                      {kw.pinyin}
                    </span>
                  </button>
                );
              })}
            </div>
            {selectedKeywordIdx !== null && currentPassage.keywords[selectedKeywordIdx] && (
              <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl flex items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-base font-bold text-stone-900">
                      {isTrad
                        ? currentPassage.keywords[selectedKeywordIdx].traditional
                        : currentPassage.keywords[selectedKeywordIdx].simplified}
                    </span>
                    <span className="font-mono text-china-red font-semibold">
                      {currentPassage.keywords[selectedKeywordIdx].pinyin}
                    </span>
                    {isTrad && (
                      <span className="text-stone-500">
                        ({pinyinTextToZhuyin(currentPassage.keywords[selectedKeywordIdx].pinyin)})
                      </span>
                    )}
                  </div>
                  <p className="text-stone-700">
                    Nghĩa: <strong>{currentPassage.keywords[selectedKeywordIdx].vietnamese}</strong>
                  </p>
                </div>
                <button
                  onClick={() =>
                    speakSingle(
                      isTrad
                        ? currentPassage.keywords[selectedKeywordIdx].traditional
                        : currentPassage.keywords[selectedKeywordIdx].simplified
                    )
                  }
                  className="px-3 py-1.5 bg-white border border-stone-200 hover:border-china-red text-stone-700 hover:text-china-red rounded-lg font-medium shrink-0"
                >
                  Nghe lại
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* COMPREHENSION CHECK (CÂU HỎI ĐỌC HIỂU NHANH)                 */}
      {/* ============================================================ */}
      <div className="pt-5 border-t border-stone-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h5 className="text-sm sm:text-base font-bold text-stone-900">
              Kiểm tra đọc hiểu ({subMode === 'dialogue' ? 'Hội thoại' : 'Đoạn văn'})
            </h5>
            <p className="text-xs text-stone-500">
              Trả lời các câu hỏi dựa trên nội dung vừa đọc ở trên.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="font-mono font-semibold text-stone-600 tabular-nums">
              Kết quả: {correctCount}/{currentQuestions.length} đúng
            </span>
            {answeredCount > 0 && (
              <button
                onClick={() => setSelectedAnswers({})}
                className="px-2.5 py-1 bg-white border border-stone-200 hover:bg-stone-100 text-stone-700 font-semibold rounded-lg transition-colors"
              >
                Làm lại
              </button>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {currentQuestions.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.answer;

            return (
              <div
                key={q.id}
                className="p-4 bg-white border border-stone-200 rounded-xl space-y-3"
              >
                <p className="text-sm font-semibold text-stone-900">
                  <span className="font-mono text-china-red mr-1.5 tabular-nums">{qIdx + 1}.</span>
                  {q.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const isThisSelected = chosen === opt;
                    const isThisCorrect = opt === q.answer;

                    let btnClass = 'bg-stone-50/70 border-stone-200 text-stone-700 hover:bg-stone-100';
                    if (isAnswered) {
                      if (isThisCorrect) {
                        btnClass = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                      } else if (isThisSelected) {
                        btnClass = 'bg-rose-50 border-rose-400 text-rose-900 font-semibold';
                      } else {
                        btnClass = 'bg-stone-50/40 border-stone-200 text-stone-400';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        disabled={isAnswered}
                        onClick={() => setSelectedAnswers(prev => ({ ...prev, [q.id]: opt }))}
                        className={`p-3 rounded-lg border text-left text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 ${btnClass}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && isThisCorrect && (
                          <span className="text-emerald-700 font-bold shrink-0">✓ Đúng</span>
                        )}
                        {isAnswered && isThisSelected && !isThisCorrect && (
                          <span className="text-rose-700 font-bold shrink-0">✕ Sai</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`p-3 rounded-lg border text-xs leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50/70 border-rose-200 text-rose-900'
                    }`}
                  >
                    <span className="font-bold mr-1.5">
                      {isCorrect ? '✓ Chính xác:' : '✕ Chưa chính xác:'}
                    </span>
                    <span>{q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
