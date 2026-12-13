import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Lesson, QuizQuestion, MatchingPair } from '../types';
import { localizeQuizQuestion } from '../services/hanziConverter';
import { generateNonRepeatingPracticeSet, buildFullLessonQuestionPool } from '../services/practiceQuestionEngine';

interface LessonReviewTestProps {
  lesson: Lesson;
  level: number;
  initialMode?: 'practice' | 'test';
  scriptMode: 'simplified' | 'traditional';
  customQuestions?: QuizQuestion[];
  storagePrefix?: string;
  systemLabel?: string;
  onTestCompleted?: (lessonId: number, score: number, total: number) => void;
}

export const LessonReviewTest: React.FC<LessonReviewTestProps> = ({
  lesson,
  level,
  initialMode = 'practice',
  scriptMode,
  customQuestions,
  storagePrefix,
  systemLabel = 'HSK',
  onTestCompleted
}) => {
  const [subTab, setSubTab] = useState<'practice' | 'test'>(initialMode);

  // Review Summary panel toggle
  const [showSummary, setShowSummary] = useState(false);

  // Practice state
  const [sessionNonce, setSessionNonce] = useState<number>(0);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [practiceSubmitted, setPracticeSubmitted] = useState(false);
  const [practiceRoundCompleted, setPracticeRoundCompleted] = useState(false);
  const [practiceRoundStats, setPracticeRoundStats] = useState<{ correct: number; answered: number }>({ correct: 0, answered: 0 });
  const [practiceSelectedAnswer, setPracticeSelectedAnswer] = useState<string>('');
  const [practiceTextAnswer, setPracticeTextAnswer] = useState<string>('');
  const [practiceReorderedIndices, setPracticeReorderedIndices] = useState<number[]>([]);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Practice Interactive Matching state
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]); // list of pair ids matched
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchingError, setMatchingError] = useState<boolean>(false);

  // Test state
  const [testState, setTestState] = useState<'intro' | 'active' | 'results'>('intro');
  const [testQuestions, setTestQuestions] = useState<QuizQuestion[]>([]);
  const [testCurrentIdx, setTestCurrentIdx] = useState(0);
  const [testAnswers, setTestAnswers] = useState<Record<string, string>>({});
  const [testReorderIndices, setTestReorderIndices] = useState<Record<string, number[]>>({});
  const [testMatchingState, setTestMatchingState] = useState<Record<string, string[]>>({}); // questionId -> matched pair ids
  const [testMatchingSelected, setTestMatchingSelected] = useState<Record<string, { left: string | null; right: string | null }>>({});
  const [timeLeft, setTimeLeft] = useState<number>(600); // 10 minutes in seconds
  const [testScore, setTestScore] = useState<{ score: number; total: number; percentage: number } | null>(null);
  const [testQuestionResults, setTestQuestionResults] = useState<Array<{ q: QuizQuestion; userAnswer: string; isCorrect: boolean }>>([]);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // High score tracking
  const [bestScore, setBestScore] = useState<number | null>(null);

  const effectivePrefix = storagePrefix || `hsk_score_${level}`;
  const storageKey = `${effectivePrefix}_${lesson.id}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setBestScore(parseInt(saved, 10));
      } else {
        setBestScore(null);
      }
    } catch (e) {
      // ignore
    }
  }, [storageKey]);

  // Reset round & test state when switching lessons
  useEffect(() => {
    setPracticeIdx(0);
    setPracticeRoundCompleted(false);
    setPracticeRoundStats({ correct: 0, answered: 0 });
    setTestState('intro');
    setTestMatchingSelected({});
  }, [lesson.id, effectivePrefix]);

  // Dynamic non-repeating practice set & full pool
  const practiceBundle = useMemo(() => {
    if (customQuestions && customQuestions.length > 0) {
      const localized = customQuestions.map(q => localizeQuizQuestion(q, scriptMode));
      return {
        questions: localized,
        totalPoolSize: localized.length,
        practicedCount: localized.length
      };
    }
    return generateNonRepeatingPracticeSet(lesson, scriptMode, effectivePrefix, sessionNonce, 12);
  }, [lesson, scriptMode, effectivePrefix, sessionNonce, customQuestions]);

  const fullLessonPool = useMemo(() => {
    if (customQuestions && customQuestions.length > 0) {
      return customQuestions.map(q => localizeQuizQuestion(q, scriptMode));
    }
    return buildFullLessonQuestionPool(lesson, scriptMode, sessionNonce);
  }, [lesson, scriptMode, sessionNonce, customQuestions]);

  const availableQuizzes = practiceBundle.questions;

  const filteredQuestions = useMemo(() => {
    if (filterCategory === 'all') return availableQuizzes;
    return fullLessonPool.filter(q => {
      if (filterCategory === 'listening') return q.type === 'listening';
      if (filterCategory === 'matching') return q.type === 'matching';
      if (filterCategory === 'pinyin') return q.type === 'pinyin';
      if (filterCategory === 'blank') return q.type === 'blank';
      if (filterCategory === 'reorder') return q.type === 'reorder';
      if (filterCategory === 'choice') return q.type === 'choice' || q.type === 'translation';
      return true;
    }).slice(0, 15);
  }, [filterCategory, availableQuizzes, fullLessonPool]);

  const currentPracticeQ: QuizQuestion | undefined = filteredQuestions[practiceIdx] || filteredQuestions[0];

  const practiceReordered = useMemo(() => {
    if (!currentPracticeQ?.sentenceParts) return [];
    return practiceReorderedIndices.map(i => currentPracticeQ.sentenceParts![i]).filter(Boolean);
  }, [practiceReorderedIndices, currentPracticeQ]);

  // Independently shuffled right column for Practice Matching so row 1 isn't always row 1
  const shuffledPracticeRightPairs = useMemo(() => {
    if (!currentPracticeQ?.pairs) return [];
    return [...currentPracticeQ.pairs].sort((a, b) => {
      const hashA = (a.right + currentPracticeQ.id).split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
      const hashB = (b.right + currentPracticeQ.id).split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
      return (hashA % 17) - (hashB % 17) || a.right.localeCompare(b.right);
    });
  }, [currentPracticeQ]);

  // Reset practice inputs when changing question or lesson
  useEffect(() => {
    setPracticeSubmitted(false);
    setPracticeSelectedAnswer('');
    setPracticeTextAnswer('');
    setPracticeReorderedIndices([]);
    setMatchedPairs([]);
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchingError(false);
  }, [practiceIdx, filterCategory, sessionNonce, lesson.id, effectivePrefix]);

  const handleStartNewPracticeRound = () => {
    setSessionNonce(prev => prev + 1);
    setPracticeIdx(0);
    setPracticeRoundCompleted(false);
    setPracticeRoundStats({ correct: 0, answered: 0 });
  };

  // Audio vocalizer
  const playSpeech = (text: string, rate: number = 1.0) => {
    if (!text || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = scriptMode === 'traditional' ? 'zh-TW' : 'zh-CN';
    utterance.rate = rate;
    setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);
    window.speechSynthesis.speak(utterance);
  };

  // Sound effects feedback
  const playChime = (isSuccess: boolean) => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (isSuccess) {
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.15); // E5
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } else {
        osc.frequency.setValueAtTime(329.63, ctx.currentTime); // E4
        osc.frequency.exponentialRampToValueAtTime(261.63, ctx.currentTime + 0.2); // C4
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      }
    } catch (e) {
      // AudioContext unavailable or restricted
    }
  };

  // Practice Interactive Matching handler
  const handleSelectMatchingItem = (type: 'left' | 'right', value: string, currentQ: QuizQuestion) => {
    if (!currentQ.pairs) return;

    if (type === 'left') {
      setSelectedLeft(value);
      if (selectedRight) {
        checkMatchPair(value, selectedRight, currentQ.pairs);
      }
    } else {
      setSelectedRight(value);
      if (selectedLeft) {
        checkMatchPair(selectedLeft, value, currentQ.pairs);
      }
    }
  };

  const checkMatchPair = (leftVal: string, rightVal: string, pairs: MatchingPair[]) => {
    const found = pairs.find(p => p.left === leftVal && p.right === rightVal);
    if (found) {
      playChime(true);
      playSpeech(found.left);
      const newMatched = [...matchedPairs, found.id];
      setMatchedPairs(newMatched);
      setSelectedLeft(null);
      setSelectedRight(null);
      if (newMatched.length === pairs.length) {
        setPracticeSubmitted(true);
        setPracticeRoundStats(prev => ({ correct: prev.correct + 1, answered: prev.answered + 1 }));
      }
    } else {
      playChime(false);
      setMatchingError(true);
      setTimeout(() => {
        setMatchingError(false);
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 600);
    }
  };

  // Practice Submission
  const handleCheckPracticeAnswer = () => {
    if (!currentPracticeQ || practiceSubmitted) return;

    let isCorrect = false;
    if (currentPracticeQ.type === 'choice' || currentPracticeQ.type === 'pinyin' || currentPracticeQ.type === 'listening' || currentPracticeQ.type === 'translation') {
      isCorrect = practiceSelectedAnswer === currentPracticeQ.answer;
    } else if (currentPracticeQ.type === 'blank') {
      isCorrect = practiceTextAnswer.trim().toLowerCase() === currentPracticeQ.answer.trim().toLowerCase();
    } else if (currentPracticeQ.type === 'reorder') {
      isCorrect = practiceReordered.join('') === currentPracticeQ.answer;
    } else if (currentPracticeQ.type === 'matching') {
      isCorrect = matchedPairs.length === (currentPracticeQ.pairs?.length || 0);
    }

    playChime(isCorrect);
    setPracticeSubmitted(true);
    setPracticeRoundStats(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      answered: prev.answered + 1
    }));

    if (currentPracticeQ.audioText) {
      playSpeech(currentPracticeQ.audioText, speechRate);
    } else if (currentPracticeQ.answer && currentPracticeQ.type !== 'matching') {
      playSpeech(currentPracticeQ.answer, speechRate);
    }
  };

  // Next Practice Question
  const handleNextPractice = () => {
    if (practiceIdx + 1 < filteredQuestions.length) {
      setPracticeIdx(prev => prev + 1);
    } else {
      setPracticeRoundCompleted(true);
    }
  };

  // ==================== TEST MODE LOGIC ====================
  const startTest = () => {
    const freshBatch = (customQuestions && customQuestions.length > 0)
      ? customQuestions.map(q => localizeQuizQuestion(q, scriptMode))
      : generateNonRepeatingPracticeSet(lesson, scriptMode, `${effectivePrefix}_test`, Date.now() % 100000, 10).questions;
    const selected = freshBatch.slice(0, Math.min(10, freshBatch.length));
    setTestQuestions(selected);
    setTestCurrentIdx(0);
    setTestAnswers({});
    setTestReorderIndices({});
    setTestMatchingState({});
    setTestMatchingSelected({});
    setTimeLeft(Math.min(600, selected.length * 60)); // 60s per question
    setTestState('active');
  };

  // Re-localize active test questions if user changes scriptMode during a test
  useEffect(() => {
    if (testState === 'active' && testQuestions.length > 0) {
      setTestQuestions(prev => prev.map(q => localizeQuizQuestion(q, scriptMode)));
    }
  }, [scriptMode]);

  // Countdown timer
  useEffect(() => {
    if (testState === 'active') {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            submitTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [testState, testQuestions, testAnswers, testReorderIndices, testMatchingState]);

  const handleTestChoice = (qId: string, answer: string) => {
    setTestAnswers(prev => ({ ...prev, [qId]: answer }));
  };

  const handleTestReorderToggle = (qId: string, wordIdx: number) => {
    const current = testReorderIndices[qId] || [];
    if (current.includes(wordIdx)) {
      setTestReorderIndices(prev => ({ ...prev, [qId]: current.filter(i => i !== wordIdx) }));
    } else {
      setTestReorderIndices(prev => ({ ...prev, [qId]: [...current, wordIdx] }));
    }
  };

  const handleTestMatchingPair = (qId: string, type: 'left' | 'right', val: string, pairs: MatchingPair[]) => {
    const currentMatched = testMatchingState[qId] || [];
    const currentSel = testMatchingSelected[qId] || { left: null, right: null };

    const activeLeft = type === 'left' ? val : currentSel.left;
    const activeRight = type === 'right' ? val : currentSel.right;

    if (activeLeft && activeRight) {
      const found = pairs.find(p => p.left === activeLeft && p.right === activeRight);
      if (found && !currentMatched.includes(found.id)) {
        playChime(true);
        setTestMatchingState(prev => ({
          ...prev,
          [qId]: [...currentMatched, found.id]
        }));
      } else {
        playChime(false);
      }
      setTestMatchingSelected(prev => ({ ...prev, [qId]: { left: null, right: null } }));
    } else {
      setTestMatchingSelected(prev => ({
        ...prev,
        [qId]: { left: activeLeft, right: activeRight }
      }));
    }
  };

  const submitTest = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    let correctCount = 0;
    const results: Array<{ q: QuizQuestion; userAnswer: string; isCorrect: boolean }> = [];

    testQuestions.forEach(q => {
      let isCorrect = false;
      let userAns = '';

      if (q.type === 'choice' || q.type === 'pinyin' || q.type === 'listening' || q.type === 'translation') {
        userAns = testAnswers[q.id] || '(Chưa chọn)';
        isCorrect = userAns === q.answer;
      } else if (q.type === 'blank') {
        userAns = testAnswers[q.id] || '';
        isCorrect = userAns.trim().toLowerCase() === q.answer.trim().toLowerCase();
      } else if (q.type === 'reorder') {
        const indices = testReorderIndices[q.id] || [];
        const assembled = indices.map(i => q.sentenceParts?.[i] || '').join('');
        userAns = assembled || '(Chưa sắp xếp)';
        isCorrect = assembled === q.answer;
      } else if (q.type === 'matching') {
        const matched = testMatchingState[q.id] || [];
        userAns = `Đã ghép ${matched.length}/${q.pairs?.length || 0} cặp`;
        isCorrect = matched.length === (q.pairs?.length || 0);
      }

      if (isCorrect) correctCount++;
      results.push({ q, userAnswer: userAns, isCorrect });
    });

    const total = testQuestions.length;
    const percentage = Math.round((correctCount / total) * 100);

    setTestScore({ score: correctCount, total, percentage });
    setTestQuestionResults(results);
    setTestState('results');

    // Update best score
    if (bestScore === null || percentage > bestScore) {
      setBestScore(percentage);
      try {
        localStorage.setItem(storageKey, percentage.toString());
      } catch (e) {
        // ignore
      }
    }

    if (onTestCompleted) {
      onTestCompleted(lesson.id, correctCount, total);
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Top Header Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-stone-50 p-3 sm:p-4 rounded-2xl border border-stone-200">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-china-red/10 border border-china-red/20 text-china-red flex items-center justify-center font-bold">
            {subTab === 'practice' ? '🧩' : '⏱️'}
          </div>
          <div>
            <h4 className="font-bold text-stone-800 text-sm sm:text-base">
              {subTab === 'practice' ? 'Ôn Tập & Luyện Tập Đa Hình Thức' : 'Bài Kiểm Tra Đánh Giá Năng Lực'}
            </h4>
            <p className="text-xs text-stone-500">
              {subTab === 'practice' 
                ? 'Luyện nghe, ghép cặp, phiên âm, điền từ & sắp xếp câu với phản hồi tức thì' 
                : `Đề thi chuẩn hóa tính giờ, chấm điểm tự động & cấp xếp loại ${systemLabel}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-stone-200/80 p-1 rounded-xl flex items-center shadow-inner">
            <button
              onClick={() => setSubTab('practice')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                subTab === 'practice'
                  ? 'bg-white text-china-red shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              📖 Ôn tập tự do
            </button>
            <button
              onClick={() => { setSubTab('test'); if (testState === 'results') setTestState('intro'); }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                subTab === 'test'
                  ? 'bg-white text-china-red shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <span>⏱️ Thi kiểm tra</span>
              {bestScore !== null && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                  bestScore >= 80 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {bestScore}%
                </span>
              )}
            </button>
          </div>

          {/* Toggle Summary Button */}
          <button
            onClick={() => setShowSummary(!showSummary)}
            className={`p-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
              showSummary 
                ? 'bg-amber-500 text-white border-amber-600' 
                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
            title="Tóm tắt trọng tâm bài học"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            <span className="hidden md:inline">Trọng tâm bài</span>
          </button>
        </div>
      </div>

      {/* Collapsible Lesson Core Knowledge Summary */}
      {showSummary && (
        <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 sm:p-5 space-y-4 animate-scale-up">
          <div className="flex justify-between items-center border-b border-amber-200 pb-2">
            <h5 className="font-bold text-amber-900 text-sm flex items-center gap-2">
              <span>📋 TÓM TẮT TRỌNG TÂM KIẾN THỨC BÀI {lesson.id}</span>
            </h5>
            <span className="text-xs text-amber-700 font-medium">{lesson.vocab.length} từ vựng • {lesson.grammar.length} cấu trúc ngữ pháp</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* Vocab preview */}
            <div className="space-y-2">
              <span className="font-bold text-stone-700 uppercase tracking-wider block">Từ vựng then chốt:</span>
              <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
                {lesson.vocab.map(v => (
                  <button
                    key={v.id}
                    onClick={() => playSpeech(scriptMode === 'traditional' ? v.traditional : v.simplified)}
                    className="bg-white border border-amber-200 hover:border-china-red rounded-lg px-2.5 py-1 text-left shadow-2xs hover:shadow-sm transition-all flex items-center gap-1.5 group"
                  >
                    <span className="font-serif text-sm font-bold text-stone-800 group-hover:text-china-red">
                      {scriptMode === 'traditional' ? v.traditional : v.simplified}
                    </span>
                    <span className="text-[11px] text-stone-400 font-mono">({v.pinyin})</span>
                    <span className="text-[11px] text-stone-600">: {v.vietnamese}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Grammar preview */}
            <div className="space-y-2">
              <span className="font-bold text-stone-700 uppercase tracking-wider block">Mẫu câu ngữ pháp cốt lõi:</span>
              <div className="space-y-2">
                {lesson.grammar.map((g, gIdx) => (
                  <div key={gIdx} className="bg-white border border-amber-200 rounded-xl p-2.5 space-y-1">
                    <span className="font-bold text-china-red block">{g.title}</span>
                    <code className="text-[11px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded font-mono block">
                      {g.structure}
                    </code>
                    <p className="text-[11px] text-stone-600 line-clamp-2">{g.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* SUB-TAB 1: PRACTICE MODE (ÔN TẬP ĐA DẠNG & KHÔNG TRÙNG LẶP)    */}
      {/* ============================================================== */}
      {subTab === 'practice' && (
        <div className="space-y-4">
          {/* Dynamic Non-Repeating Session Header Bar */}
          {!customQuestions && (
            <div className="flex flex-wrap items-center justify-between gap-2 bg-white border border-stone-200 rounded-xl px-3.5 py-2.5 shadow-2xs">
              <div className="flex items-center gap-2 flex-wrap text-xs">
                <span className="bg-china-red/10 text-china-red font-bold px-2 py-0.5 rounded-md">
                  Lượt ôn #{sessionNonce + 1}
                </span>
                <span className="text-stone-500">
                  Ngân hàng thực tế: <strong className="text-stone-700">{practiceBundle.practicedCount}/{practiceBundle.totalPoolSize}</strong> câu đã khám phá
                </span>
              </div>
              <button
                onClick={handleStartNewPracticeRound}
                className="px-3 py-1.5 bg-stone-800 hover:bg-china-red text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shadow-2xs"
                title="Tạo ngay một bộ câu hỏi mới không trùng với những câu bạn vừa làm"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                <span>Đổi bộ câu hỏi mới</span>
              </button>
            </div>
          )}

          {/* Format Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
            {[
              { id: 'all', label: 'Bộ hỗn hợp mới', icon: '⚡' },
              { id: 'listening', label: 'Luyện nghe', icon: '🎧' },
              { id: 'matching', label: 'Ghép cặp', icon: '🧩' },
              { id: 'pinyin', label: 'Phiên âm & Dấu', icon: '🔤' },
              { id: 'blank', label: 'Điền tình huống', icon: '📝' },
              { id: 'reorder', label: 'Sắp xếp câu', icon: '🧱' },
              { id: 'choice', label: 'Hội thoại & Dịch', icon: '💬' },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => { setFilterCategory(cat.id); setPracticeIdx(0); setPracticeRoundCompleted(false); }}
                className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                  filterCategory === cat.id
                    ? 'bg-stone-800 text-white border-stone-800 shadow-sm'
                    : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {practiceRoundCompleted ? (
            <div className="bg-gradient-to-br from-amber-50 via-white to-rose-50 border border-amber-200 rounded-2xl p-6 sm:p-8 text-center space-y-5 shadow-sm animate-scale-up">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-3xl shadow-xs">
                🎉
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-lg sm:text-xl text-stone-800">
                  Hoàn Thành Lượt Ôn Tập #{sessionNonce + 1}!
                </h4>
                <p className="text-xs sm:text-sm text-stone-600">
                  Bạn trả lời đúng <strong className="text-china-red font-mono text-base">{practiceRoundStats.correct}/{filteredQuestions.length}</strong> câu trong lượt này.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto pt-1">
                <button
                  onClick={handleStartNewPracticeRound}
                  className="flex-1 py-3 px-5 bg-china-red hover:bg-red-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>✨ Luyện bộ câu hỏi mới (Không trùng)</span>
                </button>
                <button
                  onClick={() => {
                    setPracticeRoundCompleted(false);
                    setPracticeIdx(0);
                    setPracticeRoundStats({ correct: 0, answered: 0 });
                  }}
                  className="py-3 px-4 bg-white border border-stone-200 hover:bg-stone-100 text-stone-700 font-bold rounded-xl text-xs transition-all"
                >
                  Làm lại lượt này
                </button>
              </div>
            </div>
          ) : filteredQuestions.length === 0 ? (
            <div className="text-center py-10 bg-stone-50 rounded-2xl border border-stone-200 text-stone-400 text-xs">
              Không có câu hỏi nào thuộc phân loại này trong bài học. Hãy chọn "Bộ hỗn hợp mới" để ôn luyện đầy đủ.
            </div>
          ) : currentPracticeQ ? (
            <div className="bg-stone-50/70 border border-stone-200 rounded-2xl p-4 sm:p-6 space-y-5 shadow-2xs">
              {/* Question progress and category badge */}
              <div className="flex flex-wrap justify-between items-center gap-2 border-b border-stone-200 pb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono font-bold text-stone-500">
                    CÂU {practiceIdx + 1} / {filteredQuestions.length}
                  </span>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                    currentPracticeQ.type === 'listening' ? 'bg-indigo-100 text-indigo-700' :
                    currentPracticeQ.type === 'matching' ? 'bg-amber-100 text-amber-800' :
                    currentPracticeQ.type === 'pinyin' ? 'bg-cyan-100 text-cyan-800' :
                    currentPracticeQ.type === 'blank' ? 'bg-purple-100 text-purple-700' :
                    currentPracticeQ.type === 'reorder' ? 'bg-emerald-100 text-emerald-800' :
                    'bg-rose-100 text-rose-700'
                  }`}>
                    {currentPracticeQ.type === 'listening' ? '🎧 Luyện nghe' :
                     currentPracticeQ.type === 'matching' ? '🧩 Ghép cặp' :
                     currentPracticeQ.type === 'pinyin' ? '🔤 Thanh điệu' :
                     currentPracticeQ.type === 'blank' ? '📝 Điền ngữ cảnh' :
                     currentPracticeQ.type === 'reorder' ? '🧱 Sắp xếp câu' :
                     currentPracticeQ.type === 'translation' ? '🔄 Dịch thực tế' :
                     '🎯 Trắc nghiệm'}
                  </span>
                  {currentPracticeQ.scenarioTag && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white border border-stone-200 text-stone-600 shadow-2xs">
                      {currentPracticeQ.scenarioTag}
                    </span>
                  )}
                </div>

                {/* Speech rate controller if audio available */}
                {currentPracticeQ.audioText && (
                  <div className="flex items-center gap-1.5 text-xs text-stone-500 font-mono">
                    <span className="text-[10px] text-stone-400">Tốc độ:</span>
                    <button
                      onClick={() => setSpeechRate(prev => prev === 1.0 ? 0.75 : 1.0)}
                      className={`px-2 py-0.5 rounded border text-[11px] font-bold ${
                        speechRate < 1.0 ? 'bg-amber-500 text-white border-amber-600' : 'bg-white text-stone-700 border-stone-200'
                      }`}
                    >
                      {speechRate === 1.0 ? '1.0x Chuẩn' : '0.75x Chậm'}
                    </button>
                  </div>
                )}
              </div>

              {/* Question prompt */}
              <div className="space-y-2">
                <h5 className="font-bold text-stone-800 text-base sm:text-lg leading-snug">
                  {currentPracticeQ.question}
                </h5>
                {currentPracticeQ.subQuestion && (
                  <p className="text-xs text-stone-500 font-sans">{currentPracticeQ.subQuestion}</p>
                )}

                {/* Real-life context / dialogue bubble for choice & translation */}
                {(currentPracticeQ.type === 'choice' || currentPracticeQ.type === 'translation') && currentPracticeQ.contextSentence && (
                  <div className="mt-2 p-3.5 bg-white border border-stone-200 rounded-xl flex items-center justify-between gap-3 shadow-inner">
                    <p className="font-serif text-base sm:text-lg text-stone-800 font-medium leading-relaxed">
                      {currentPracticeQ.contextSentence}
                    </p>
                    {currentPracticeQ.audioText && (
                      <button
                        onClick={() => playSpeech(currentPracticeQ.audioText!, speechRate)}
                        className="flex-shrink-0 px-3 py-1.5 bg-rose-50 hover:bg-china-red text-china-red hover:text-white border border-rose-200 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                        title="Nghe câu tình huống"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                        <span>Nghe</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* ============================================== */}
              {/* FORMAT 1: LISTENING AUDIO PLAYER               */}
              {/* ============================================== */}
              {currentPracticeQ.type === 'listening' && (
                <div className="flex flex-col items-center justify-center p-6 bg-white border border-stone-200/80 rounded-2xl shadow-inner gap-3">
                  <div className="relative">
                    <button
                      onClick={() => playSpeech(currentPracticeQ.audioText || currentPracticeQ.answer, speechRate)}
                      className={`w-20 h-20 rounded-full flex items-center justify-center text-white transition-all transform active:scale-95 shadow-md ${
                        isPlayingAudio 
                          ? 'bg-indigo-600 ring-8 ring-indigo-100 scale-105' 
                          : 'bg-china-red hover:bg-red-700'
                      }`}
                      title="Nhấn để nghe phát âm"
                    >
                      <svg className={`w-10 h-10 ${isPlayingAudio ? 'animate-pulse' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      </svg>
                    </button>
                    {isPlayingAudio && (
                      <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-indigo-500"></span>
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-stone-500 font-medium">Chạm vào loa để nghe lại đoạn âm thanh</span>
                </div>
              )}

              {/* ============================================== */}
              {/* FORMAT 2: INTERACTIVE MATCHING GAME            */}
              {/* ============================================== */}
              {currentPracticeQ.type === 'matching' && currentPracticeQ.pairs && (
                <div className="space-y-4">
                  <div className="text-xs text-stone-500 flex justify-between items-center">
                    <span>Chạm vào từ ở cột trái, rồi chạm vào nghĩa khớp ở cột phải:</span>
                    <span className="font-bold text-china-red">Đã nối: {matchedPairs.length} / {currentPracticeQ.pairs.length}</span>
                  </div>

                  <div className={`grid grid-cols-2 gap-4 ${matchingError ? 'animate-shake' : ''}`}>
                    {/* Left Column (Hanzi) */}
                    <div className="space-y-2.5">
                      <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block text-center">Cột Hán tự</span>
                      {currentPracticeQ.pairs.map(pair => {
                        const isMatched = matchedPairs.includes(pair.id);
                        const isSelected = selectedLeft === pair.left;
                        return (
                          <button
                            key={`left-${pair.id}`}
                            disabled={isMatched || practiceSubmitted}
                            onClick={() => handleSelectMatchingItem('left', pair.left, currentPracticeQ)}
                            className={`w-full p-3 rounded-xl border text-center transition-all ${
                              isMatched 
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold opacity-80 cursor-default' 
                                : isSelected 
                                ? 'bg-china-red/10 border-china-red text-china-red ring-2 ring-china-red/30 font-bold scale-[1.02]' 
                                : 'bg-white border-stone-200 hover:bg-stone-50 text-stone-800 font-semibold shadow-2xs'
                            }`}
                          >
                            <span className="font-serif text-lg">{pair.left}</span>
                            {isMatched && <span className="ml-1 text-emerald-600 text-xs">✓</span>}
                          </button>
                        );
                      })}
                    </div>

                    {/* Right Column (Vietnamese / Pinyin / Response - Independently Shuffled!) */}
                    <div className="space-y-2.5">
                      <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block text-center">Cột Ghép Tương Ứng</span>
                      {shuffledPracticeRightPairs.map(pair => {
                        const isMatched = matchedPairs.includes(pair.id);
                        const isSelected = selectedRight === pair.right;
                        return (
                          <button
                            key={`right-${pair.id}`}
                            disabled={isMatched || practiceSubmitted}
                            onClick={() => handleSelectMatchingItem('right', pair.right, currentPracticeQ)}
                            className={`w-full p-3 rounded-xl border text-center transition-all ${
                              isMatched 
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold opacity-80 cursor-default' 
                                : isSelected 
                                ? 'bg-china-red/10 border-china-red text-china-red ring-2 ring-china-red/30 font-bold scale-[1.02]' 
                                : 'bg-white border-stone-200 hover:bg-stone-50 text-stone-700 text-xs sm:text-sm font-medium shadow-2xs'
                            }`}
                          >
                            <span>{pair.right}</span>
                            {isMatched && <span className="ml-1 text-emerald-600 text-xs">✓</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ============================================== */}
              {/* FORMAT 3: PINYIN & TONE DRILL                  */}
              {/* ============================================== */}
              {currentPracticeQ.type === 'pinyin' && (
                <div className="space-y-4">
                  <div className="flex flex-col items-center justify-center p-6 bg-white border border-stone-200 rounded-2xl shadow-inner">
                    <span className="text-xs text-stone-400 font-sans mb-1">Chữ Hán cần xác định phiên âm:</span>
                    <span className="font-serif text-5xl font-bold text-stone-800 mb-2">
                      {currentPracticeQ.audioText}
                    </span>
                    <button
                      onClick={() => playSpeech(currentPracticeQ.audioText || '', speechRate)}
                      className="px-3 py-1 bg-stone-100 hover:bg-stone-200 border border-stone-200 rounded-full text-xs font-semibold text-stone-600 flex items-center gap-1.5 transition-colors"
                    >
                      <svg className="w-3.5 h-3.5 text-china-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                      <span>Nghe phát âm chuẩn</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ============================================== */}
              {/* FORMAT 4: CLOZE (SENTENCE BLANK)               */}
              {/* ============================================== */}
              {currentPracticeQ.type === 'blank' && (
                <div className="space-y-4">
                  {currentPracticeQ.contextSentence && (
                    <div className="p-4 bg-white border border-stone-200 rounded-2xl text-center space-y-1 shadow-inner">
                      <span className="text-[10px] text-stone-400 font-bold uppercase block">Ngữ cảnh câu:</span>
                      <p className="font-serif text-lg text-stone-800">
                        {currentPracticeQ.contextSentence}
                      </p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <input
                      type="text"
                      disabled={practiceSubmitted}
                      value={practiceTextAnswer}
                      onChange={(e) => setPracticeTextAnswer(e.target.value)}
                      placeholder="Gõ chữ Hán hoặc chọn từ gợi ý bên dưới..."
                      className="w-full p-3.5 border border-stone-200 rounded-xl font-medium text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:border-china-red focus:ring-1 focus:ring-china-red/30 bg-white"
                    />

                    {/* Word bank chips for easy tap */}
                    {currentPracticeQ.options && (
                      <div className="flex flex-wrap gap-2 items-center pt-1">
                        <span className="text-xs text-stone-400 font-medium">Từ gợi ý:</span>
                        {currentPracticeQ.options.map((opt, oIdx) => (
                          <button
                            key={oIdx}
                            disabled={practiceSubmitted}
                            onClick={() => setPracticeTextAnswer(opt)}
                            className="px-3 py-1.5 bg-white border border-stone-200 hover:border-china-red text-stone-700 hover:text-china-red text-xs font-serif font-bold rounded-lg shadow-2xs transition-all"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ============================================== */}
              {/* FORMAT 5: SENTENCE REORDER                     */}
              {/* ============================================== */}
              {currentPracticeQ.type === 'reorder' && (
                <div className="space-y-4">
                  {/* Assembled sentence workspace */}
                  <div className="p-4 min-h-[64px] bg-stone-100/70 border-2 border-dashed border-stone-300 rounded-2xl flex flex-wrap gap-2 items-center">
                    {practiceReordered.length === 0 ? (
                      <span className="text-xs text-stone-400 italic">
                        Chạm vào các khối từ bên dưới để đưa vào câu theo đúng thứ tự...
                      </span>
                    ) : (
                      practiceReorderedIndices.map((origIdx, posIdx) => {
                        const token = currentPracticeQ.sentenceParts?.[origIdx] || '';
                        return (
                          <button
                            key={posIdx}
                            disabled={practiceSubmitted}
                            onClick={() => {
                              if (!practiceSubmitted) {
                                setPracticeReorderedIndices(practiceReorderedIndices.filter((_, idx) => idx !== posIdx));
                              }
                            }}
                            className="px-3.5 py-1.5 bg-china-red text-white font-serif text-sm font-bold rounded-xl shadow-xs border border-red-700 hover:bg-red-700 active:scale-95 transition-all flex items-center gap-1.5"
                            title="Chạm để gỡ từ này"
                          >
                            <span>{token}</span>
                            <span className="text-[10px] opacity-75">✕</span>
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* Scrambled Word bank */}
                  <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                    {(currentPracticeQ.sentenceParts || []).map((token, tIdx) => {
                      const isChosen = practiceReorderedIndices.includes(tIdx);
                      return (
                        <button
                          key={tIdx}
                          disabled={isChosen || practiceSubmitted}
                          onClick={() => setPracticeReorderedIndices([...practiceReorderedIndices, tIdx])}
                          className={`px-4 py-2.5 rounded-xl text-sm font-medium font-serif border transition-all ${
                            isChosen
                              ? 'bg-stone-100 border-stone-200 text-stone-300 shadow-inner scale-95 pointer-events-none'
                              : 'bg-white border-stone-250 hover:border-china-red text-stone-800 shadow-2xs hover:bg-red-50/40 active:scale-95'
                          }`}
                        >
                          {token}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ============================================== */}
              {/* FORMAT 6 & 7: OPTIONS CHOICES (Listening, Pinyin, Choice, Translation) */}
              {/* ============================================== */}
              {(currentPracticeQ.type === 'choice' || currentPracticeQ.type === 'listening' || currentPracticeQ.type === 'pinyin' || currentPracticeQ.type === 'translation') && currentPracticeQ.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {currentPracticeQ.options.map((opt, oIdx) => {
                    const isSelected = practiceSelectedAnswer === opt;
                    return (
                      <button
                        key={oIdx}
                        disabled={practiceSubmitted}
                        onClick={() => setPracticeSelectedAnswer(opt)}
                        className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-red-50 border-china-red text-china-red ring-1 ring-china-red/30 font-bold shadow-xs'
                            : 'bg-white border-stone-200 hover:bg-stone-50 text-stone-700 font-medium shadow-2xs'
                        }`}
                      >
                        <span className={currentPracticeQ.type === 'listening' || currentPracticeQ.type === 'choice' && opt.length <= 4 ? 'font-serif text-base' : 'font-sans'}>
                          {opt}
                        </span>
                        <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                          isSelected ? 'border-china-red bg-china-red text-white' : 'border-stone-300'
                        }`}>
                          {isSelected ? '✓' : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* ============================================== */}
              {/* FEEDBACK & EXPLANATION PANEL                   */}
              {/* ============================================== */}
              {practiceSubmitted && (
                <div className={`p-4 rounded-2xl border space-y-2 animate-scale-up ${
                  (currentPracticeQ.type === 'choice' || currentPracticeQ.type === 'pinyin' || currentPracticeQ.type === 'listening' || currentPracticeQ.type === 'translation') && practiceSelectedAnswer === currentPracticeQ.answer ||
                  currentPracticeQ.type === 'blank' && practiceTextAnswer.trim().toLowerCase() === currentPracticeQ.answer.trim().toLowerCase() ||
                  currentPracticeQ.type === 'reorder' && practiceReordered.join('') === currentPracticeQ.answer ||
                  currentPracticeQ.type === 'matching' && matchedPairs.length === (currentPracticeQ.pairs?.length || 0)
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50/80 border-rose-200 text-rose-900'
                }`}>
                  <div className="flex items-center gap-2 font-bold text-sm">
                    {(currentPracticeQ.type === 'choice' || currentPracticeQ.type === 'pinyin' || currentPracticeQ.type === 'listening' || currentPracticeQ.type === 'translation') && practiceSelectedAnswer === currentPracticeQ.answer ||
                    currentPracticeQ.type === 'blank' && practiceTextAnswer.trim().toLowerCase() === currentPracticeQ.answer.trim().toLowerCase() ||
                    currentPracticeQ.type === 'reorder' && practiceReordered.join('') === currentPracticeQ.answer ||
                    currentPracticeQ.type === 'matching' && matchedPairs.length === (currentPracticeQ.pairs?.length || 0) ? (
                      <>
                        <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">✓</span>
                        <span>CHÍNH XÁC! Bạn nắm kiến thức rất chắc chắn.</span>
                      </>
                    ) : (
                      <>
                        <span className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-xs">✕</span>
                        <span>CHƯA CHÍNH XÁC. Hãy ghi nhớ lời giải dưới đây nhé!</span>
                      </>
                    )}
                  </div>

                  {currentPracticeQ.type !== 'matching' && (
                    <div className="text-xs pt-1 flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-stone-600">Đáp án chuẩn:</span>
                      <span className="bg-white px-2 py-0.5 rounded border border-stone-200 font-mono font-bold text-china-red text-sm shadow-2xs">
                        {currentPracticeQ.answer}
                      </span>
                      <button
                        onClick={() => playSpeech(currentPracticeQ.audioText || currentPracticeQ.answer, speechRate)}
                        className="p-1 rounded hover:bg-stone-200/50 text-china-red"
                        title="Nghe phát âm chuẩn"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                      </button>
                    </div>
                  )}

                  {currentPracticeQ.explanation && (
                    <p className="text-xs text-stone-600 leading-relaxed font-sans pt-1">
                      {currentPracticeQ.explanation}
                    </p>
                  )}
                </div>
              )}

              {/* Practice Action buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-stone-200">
                <button
                  disabled={practiceIdx === 0}
                  onClick={() => setPracticeIdx(prev => Math.max(0, prev - 1))}
                  className="px-3 py-1.5 border border-stone-200 rounded-lg text-xs font-semibold text-stone-600 hover:bg-stone-100 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  ← Câu trước
                </button>

                {!practiceSubmitted ? (
                  <button
                    onClick={handleCheckPracticeAnswer}
                    disabled={
                      currentPracticeQ.type === 'matching' 
                        ? matchedPairs.length < (currentPracticeQ.pairs?.length || 0)
                        : currentPracticeQ.type === 'blank'
                        ? !practiceTextAnswer.trim()
                        : currentPracticeQ.type === 'reorder'
                        ? practiceReordered.length === 0
                        : !practiceSelectedAnswer
                    }
                    className="px-6 py-2 bg-china-red hover:bg-red-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm disabled:bg-stone-200 disabled:text-stone-400 transition-all active:scale-95"
                  >
                    Kiểm Tra Đáp Án
                  </button>
                ) : (
                  <button
                    onClick={handleNextPractice}
                    className="px-6 py-2 bg-stone-800 hover:bg-stone-900 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-all active:scale-95"
                  >
                    {practiceIdx + 1 >= filteredQuestions.length ? 'Xem Kết Quả Lượt Ôn →' : 'Câu Tiếp Theo →'}
                  </button>
                )}
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* ============================================================== */}
      {/* SUB-TAB 2: ASSESSMENT TEST (BÀI KIỂM TRA ĐÁNH GIÁ TÍNH GIỜ)      */}
      {/* ============================================================== */}
      {subTab === 'test' && (
        <div className="space-y-6">
          {/* STATE 1: TEST INTRO */}
          {testState === 'intro' && (
            <div className="bg-stone-50 rounded-2xl p-6 sm:p-8 border border-stone-200 text-center max-w-xl mx-auto space-y-6 shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-china-red/10 border border-china-red/20 text-china-red flex items-center justify-center mx-auto text-3xl shadow-xs">
                📝
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-lg sm:text-xl text-stone-800">
                  Bài Kiểm Tra Tổng Hợp Bài {lesson.id}
                </h4>
                <p className="text-xs sm:text-sm text-stone-500">
                  Đánh giá toàn diện 4 kỹ năng: Nghe, Phiên âm, Từ vựng, Ngữ pháp & Sắp xếp câu.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 p-4 bg-white border border-stone-200/80 rounded-2xl text-xs shadow-inner">
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase font-bold">Số lượng</span>
                  <span className="font-mono text-base font-bold text-stone-800">
                    {Math.min(10, availableQuizzes.length)} câu
                  </span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase font-bold">Thời gian</span>
                  <span className="font-mono text-base font-bold text-stone-800">10:00</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase font-bold">Điểm đạt</span>
                  <span className="font-mono text-base font-bold text-emerald-600">≥ 60%</span>
                </div>
              </div>

              {bestScore !== null && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-center justify-center gap-2">
                  <span>🏆 Kỷ lục điểm thi cao nhất của bạn:</span>
                  <span className="font-mono font-bold text-base text-china-red">{bestScore}%</span>
                </div>
              )}

              <button
                onClick={startTest}
                className="w-full py-3.5 bg-china-red hover:bg-red-700 text-white rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.99] flex items-center justify-center gap-2"
              >
                <span>Bắt Đầu Làm Bài Kiểm Tra</span>
                <span>→</span>
              </button>
            </div>
          )}

          {/* STATE 2: ACTIVE TEST */}
          {testState === 'active' && testQuestions.length > 0 && (
            <div className="bg-stone-50/70 border border-stone-200 rounded-2xl p-4 sm:p-6 space-y-5 shadow-2xs">
              {/* Test Header Bar */}
              <div className="flex flex-wrap justify-between items-center gap-3 border-b border-stone-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-stone-500">
                    CÂU {testCurrentIdx + 1} / {testQuestions.length}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-stone-200 text-stone-700 rounded-full uppercase">
                    {testQuestions[testCurrentIdx].type}
                  </span>
                </div>

                {/* Countdown Timer */}
                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-xl font-mono text-sm font-bold border ${
                  timeLeft <= 60 
                    ? 'bg-rose-100 text-rose-700 border-rose-300 animate-pulse' 
                    : timeLeft <= 180 
                    ? 'bg-amber-100 text-amber-800 border-amber-300' 
                    : 'bg-white text-stone-700 border-stone-200'
                }`}>
                  <svg className="w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span>{formatTimer(timeLeft)}</span>
                </div>
              </div>

              {/* Question Navigation Bubbles */}
              <div className="flex flex-wrap gap-1.5">
                {testQuestions.map((q, idx) => {
                  const hasAnswer = testAnswers[q.id] || (testReorderIndices[q.id] && testReorderIndices[q.id].length > 0) || (testMatchingState[q.id] && testMatchingState[q.id].length > 0);
                  const isCurrent = testCurrentIdx === idx;
                  return (
                    <button
                      key={q.id}
                      onClick={() => setTestCurrentIdx(idx)}
                      className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition-all ${
                        isCurrent
                          ? 'bg-china-red text-white ring-2 ring-china-red/30'
                          : hasAnswer
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Active Test Question Body */}
              {(() => {
                const currentQ = testQuestions[testCurrentIdx];
                return (
                  <div className="space-y-4 pt-2">
                    <div className="space-y-2">
                      {currentQ.scenarioTag && (
                        <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-stone-200 text-stone-600 shadow-2xs">
                          {currentQ.scenarioTag}
                        </span>
                      )}
                      <h5 className="font-bold text-stone-800 text-base sm:text-lg">
                        {currentQ.question}
                      </h5>
                      {currentQ.subQuestion && (
                        <p className="text-xs text-stone-500 font-sans">{currentQ.subQuestion}</p>
                      )}
                      {(currentQ.type === 'choice' || currentQ.type === 'translation') && currentQ.contextSentence && (
                        <div className="p-3 bg-white border border-stone-200 rounded-xl flex items-center justify-between gap-3 shadow-inner">
                          <span className="font-serif text-base text-stone-800 font-medium">{currentQ.contextSentence}</span>
                          {currentQ.audioText && (
                            <button
                              onClick={() => playSpeech(currentQ.audioText!)}
                              className="px-2.5 py-1 bg-rose-50 hover:bg-china-red text-china-red hover:text-white border border-rose-200 rounded-lg text-xs font-bold transition-colors"
                            >
                              🔊 Nghe
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Listening item */}
                    {currentQ.type === 'listening' && (
                      <div className="flex flex-col items-center justify-center p-5 bg-white border border-stone-200 rounded-xl gap-2 shadow-inner">
                        <button
                          onClick={() => playSpeech(currentQ.audioText || currentQ.answer)}
                          className="w-16 h-16 rounded-full bg-china-red hover:bg-red-700 text-white flex items-center justify-center shadow-md active:scale-95 transition-all"
                        >
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                        </button>
                        <span className="text-xs text-stone-500">Chạm để nghe âm thanh</span>
                      </div>
                    )}

                    {/* Pinyin item */}
                    {currentQ.type === 'pinyin' && (
                      <div className="p-4 bg-white border border-stone-200 rounded-xl text-center shadow-inner">
                        <span className="font-serif text-4xl font-bold text-stone-800">{currentQ.audioText}</span>
                      </div>
                    )}

                    {/* Cloze Sentence Context */}
                    {currentQ.type === 'blank' && currentQ.contextSentence && (
                      <div className="p-3.5 bg-white border border-stone-200 rounded-xl text-center">
                        <span className="font-serif text-base text-stone-800">{currentQ.contextSentence}</span>
                      </div>
                    )}

                    {/* Choice / Listening / Pinyin / Translation options */}
                    {(currentQ.type === 'choice' || currentQ.type === 'listening' || currentQ.type === 'pinyin' || currentQ.type === 'translation') && currentQ.options && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {currentQ.options.map((opt, oIdx) => {
                          const isSelected = testAnswers[currentQ.id] === opt;
                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleTestChoice(currentQ.id, opt)}
                              className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between ${
                                isSelected
                                  ? 'bg-red-50 border-china-red text-china-red ring-1 ring-china-red/30 font-bold shadow-xs'
                                  : 'bg-white border-stone-200 hover:bg-stone-50 text-stone-700 font-medium'
                              }`}
                            >
                              <span>{opt}</span>
                              <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                                isSelected ? 'border-china-red bg-china-red text-white' : 'border-stone-300'
                              }`}>
                                {isSelected ? '✓' : ''}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Blank text input */}
                    {currentQ.type === 'blank' && (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={testAnswers[currentQ.id] || ''}
                          onChange={(e) => handleTestChoice(currentQ.id, e.target.value)}
                          placeholder="Nhập câu trả lời..."
                          className="w-full p-3.5 border border-stone-200 rounded-xl font-medium text-sm text-stone-800 focus:outline-none focus:border-china-red bg-white"
                        />
                        {currentQ.options && (
                          <div className="flex flex-wrap gap-2 items-center">
                            <span className="text-xs text-stone-400">Chọn gợi ý:</span>
                            {currentQ.options.map((hint, hIdx) => (
                              <button
                                key={hIdx}
                                onClick={() => handleTestChoice(currentQ.id, hint)}
                                className="px-2.5 py-1 bg-white border border-stone-200 text-xs rounded-lg hover:border-china-red text-stone-700"
                              >
                                {hint}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Sentence Reorder in Test */}
                    {currentQ.type === 'reorder' && (
                      <div className="space-y-3">
                        <div className="p-3.5 min-h-[56px] bg-stone-100 border-2 border-dashed border-stone-300 rounded-xl flex flex-wrap gap-2 items-center">
                          {(testReorderIndices[currentQ.id] || []).length === 0 ? (
                            <span className="text-xs text-stone-400 italic">Chạm vào các khối từ bên dưới để ghép câu...</span>
                          ) : (
                            (testReorderIndices[currentQ.id] || []).map((origIdx, posIdx) => {
                              const token = currentQ.sentenceParts?.[origIdx] || '';
                              return (
                                <button
                                  key={posIdx}
                                  onClick={() => handleTestReorderToggle(currentQ.id, origIdx)}
                                  className="px-3 py-1 bg-china-red text-white font-serif text-sm font-bold rounded-lg"
                                >
                                  {token} ✕
                                </button>
                              );
                            })
                          )}
                        </div>

                        <div className="flex flex-wrap gap-2 justify-center">
                          {(currentQ.sentenceParts || []).map((token, tIdx) => {
                            const isChosen = (testReorderIndices[currentQ.id] || []).includes(tIdx);
                            return (
                              <button
                                key={tIdx}
                                disabled={isChosen}
                                onClick={() => handleTestReorderToggle(currentQ.id, tIdx)}
                                className={`px-3.5 py-2 rounded-xl text-sm font-serif border ${
                                  isChosen ? 'bg-stone-100 text-stone-300 pointer-events-none' : 'bg-white border-stone-200 text-stone-800 hover:border-china-red'
                                }`}
                              >
                                {token}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Matching in Test */}
                    {currentQ.type === 'matching' && currentQ.pairs && (
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="space-y-2">
                          <span className="font-bold text-stone-400 block text-center">Cột Trái</span>
                          {currentQ.pairs.map(p => {
                            const matched = (testMatchingState[currentQ.id] || []).includes(p.id);
                            const isSelected = testMatchingSelected[currentQ.id]?.left === p.left;
                            return (
                              <button
                                key={p.id}
                                disabled={matched}
                                onClick={() => handleTestMatchingPair(currentQ.id, 'left', p.left, currentQ.pairs!)}
                                className={`w-full p-2.5 rounded-lg border text-center font-serif text-base transition-all ${
                                  matched
                                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold'
                                    : isSelected
                                    ? 'bg-china-red/10 border-china-red text-china-red ring-2 ring-china-red/30 font-bold'
                                    : 'bg-white border-stone-200 hover:bg-stone-50'
                                }`}
                              >
                                {p.left} {matched ? '✓' : ''}
                              </button>
                            );
                          })}
                        </div>
                        <div className="space-y-2">
                          <span className="font-bold text-stone-400 block text-center">Cột Phải</span>
                          {[...currentQ.pairs].sort((a, b) => {
                            const hA = (a.right + currentQ.id).split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
                            const hB = (b.right + currentQ.id).split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
                            return (hA % 17) - (hB % 17) || a.right.localeCompare(b.right);
                          }).map(p => {
                            const matched = (testMatchingState[currentQ.id] || []).includes(p.id);
                            const isSelected = testMatchingSelected[currentQ.id]?.right === p.right;
                            return (
                              <button
                                key={p.id}
                                disabled={matched}
                                onClick={() => handleTestMatchingPair(currentQ.id, 'right', p.right, currentQ.pairs!)}
                                className={`w-full p-2.5 rounded-lg border text-center text-xs transition-all ${
                                  matched
                                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold'
                                    : isSelected
                                    ? 'bg-china-red/10 border-china-red text-china-red ring-2 ring-china-red/30 font-bold'
                                    : 'bg-white border-stone-200 hover:bg-stone-50'
                                }`}
                              >
                                {p.right} {matched ? '✓' : ''}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Navigation & Submit button */}
              <div className="flex items-center justify-between pt-4 border-t border-stone-200">
                <button
                  disabled={testCurrentIdx === 0}
                  onClick={() => setTestCurrentIdx(prev => Math.max(0, prev - 1))}
                  className="px-3.5 py-2 border border-stone-200 rounded-lg text-xs font-semibold text-stone-600 hover:bg-stone-100 disabled:opacity-40"
                >
                  ← Câu trước
                </button>

                {testCurrentIdx + 1 < testQuestions.length ? (
                  <button
                    onClick={() => setTestCurrentIdx(prev => prev + 1)}
                    className="px-5 py-2 bg-stone-800 hover:bg-stone-900 text-white rounded-xl text-xs sm:text-sm font-bold"
                  >
                    Câu tiếp theo →
                  </button>
                ) : (
                  <button
                    onClick={submitTest}
                    className="px-6 py-2 bg-china-red hover:bg-red-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md animate-bounce"
                  >
                    Nộp Bài Kiểm Tra
                  </button>
                )}
              </div>
            </div>
          )}

          {/* STATE 3: TEST RESULTS & COMPREHENSIVE ASSESSMENT */}
          {testState === 'results' && testScore && (
            <div className="space-y-6">
              {/* Scorecard Hero */}
              <div className="bg-stone-50 rounded-2xl p-6 sm:p-8 border border-stone-200 text-center max-w-xl mx-auto space-y-5 shadow-sm">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto text-3xl shadow-sm border border-china-gold/30 bg-china-gold/15">
                  {testScore.percentage >= 90 ? '🏆' : testScore.percentage >= 75 ? '🌟' : testScore.percentage >= 60 ? '👍' : '📖'}
                </div>

                <div className="space-y-1">
                  <h4 className="text-xl font-bold text-stone-800">
                    {testScore.percentage >= 90 ? 'Xuất Sắc! Bạn Đạt Huy Hiệu Vàng' :
                     testScore.percentage >= 75 ? 'Rất Tốt! Đạt Xếp Loại Giỏi' :
                     testScore.percentage >= 60 ? 'Đạt Yêu Cầu Hoàn Thành Bài' :
                     'Cần Cố Gắng & Ôn Luyện Thêm'}
                  </h4>
                  <p className="text-xs text-stone-500">
                    {testScore.percentage >= 60 
                      ? `Chúc mừng bạn đã hoàn thành bài thi Bài ${lesson.id} với kết quả ấn tượng!`
                      : 'Đừng nản lòng, hãy xem lại các câu chưa đúng và làm lại bài thi để bứt phá nhé!'}
                  </p>
                </div>

                {/* Score Ratio badge */}
                <div className="bg-white border border-stone-200 rounded-2xl p-4 inline-block font-mono max-w-[200px] mx-auto shadow-inner">
                  <div className="text-4xl font-extrabold text-china-red">
                    {testScore.percentage}%
                  </div>
                  <div className="text-[11px] text-stone-500 font-sans font-bold mt-1">
                    Đúng {testScore.score} / {testScore.total} câu
                  </div>
                </div>

                {/* Retake buttons */}
                <div className="flex gap-3 justify-center pt-2">
                  <button
                    onClick={startTest}
                    className="flex-1 py-2.5 px-4 bg-china-red text-white font-bold rounded-xl text-xs hover:bg-red-700 shadow-sm transition-all"
                  >
                    Thi lại bài này
                  </button>
                  <button
                    onClick={() => setSubTab('practice')}
                    className="flex-1 py-2.5 px-4 bg-white border border-stone-200 font-bold text-stone-700 rounded-xl text-xs hover:bg-stone-100 shadow-sm transition-all"
                  >
                    Về mục Ôn tập
                  </button>
                </div>
              </div>

              {/* Detailed Answers Review List */}
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-stone-200 pb-2">
                  <h5 className="font-bold text-stone-800 text-sm">
                    CHI TIẾT BÀI THI & GIẢI THÍCH TỪNG CÂU
                  </h5>
                  <div className="flex gap-1 text-xs">
                    <button
                      onClick={() => setReviewFilter('all')}
                      className={`px-2.5 py-1 rounded-lg font-semibold ${
                        reviewFilter === 'all' ? 'bg-stone-800 text-white' : 'bg-stone-100 text-stone-600'
                      }`}
                    >
                      Tất cả ({testQuestionResults.length})
                    </button>
                    <button
                      onClick={() => setReviewFilter('wrong')}
                      className={`px-2.5 py-1 rounded-lg font-semibold ${
                        reviewFilter === 'wrong' ? 'bg-rose-600 text-white' : 'bg-stone-100 text-stone-600'
                      }`}
                    >
                      Câu sai ({testQuestionResults.filter(r => !r.isCorrect).length})
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {testQuestionResults
                    .filter(r => reviewFilter === 'all' || !r.isCorrect)
                    .map((item, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-xl border space-y-2 ${
                          item.isCorrect 
                            ? 'bg-emerald-50/50 border-emerald-200/80' 
                            : 'bg-rose-50/50 border-rose-200/80'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono font-bold text-stone-500">Câu #{idx + 1}</span>
                          <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${
                            item.isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                          }`}>
                            {item.isCorrect ? '✓ Đúng' : '✕ Chưa đúng'}
                          </span>
                        </div>

                        <p className="font-semibold text-stone-800 text-sm">
                          {item.q.question}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                          <div className="bg-white/80 p-2.5 rounded-lg border border-stone-200/60">
                            <span className="text-stone-400 block text-[10px]">Câu trả lời của bạn:</span>
                            <span className={item.isCorrect ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
                              {item.userAnswer || '(Để trống)'}
                            </span>
                          </div>
                          <div className="bg-white/80 p-2.5 rounded-lg border border-stone-200/60">
                            <span className="text-stone-400 block text-[10px]">Đáp án chính xác:</span>
                            <span className="text-china-red font-mono font-bold">
                              {item.q.answer}
                            </span>
                          </div>
                        </div>

                        {item.q.explanation && (
                          <p className="text-xs text-stone-600 leading-relaxed pt-1">
                            <span className="font-bold text-stone-700">Giải thích:</span> {item.q.explanation}
                          </p>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
