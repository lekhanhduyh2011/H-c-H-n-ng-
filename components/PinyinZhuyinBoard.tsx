import React, { useState } from 'react';
import { PINYIN_DATA } from '../constants';
import { ZHUYIN_ITEMS, ZhuyinItem, pinyinTextToZhuyin, syllableToZhuyin } from '../zhuyinData';
import { speakMandarin, speakPinyin, speakZhuyin, playToneSequence } from '../services/speechService';

export const PinyinZhuyinBoard: React.FC = () => {
  const [boardMode, setBoardMode] = useState<'pinyin' | 'zhuyin' | 'comparison' | 'lab'>('pinyin');
  const [zhuyinCategory, setZhuyinCategory] = useState<string>('all');
  const [speechRate, setSpeechRate] = useState<number>(0.85);
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const [selectedItemDetails, setSelectedItemDetails] = useState<ZhuyinItem | null>(null);

  // Sound Lab interactive builder states
  const [labInitial, setLabInitial] = useState<string>('h');
  const [labFinal, setLabFinal] = useState<string>('ao');
  const [labTone, setLabTone] = useState<number>(3);
  const [customLookup, setCustomLookup] = useState<string>('nǐ hǎo');

  // Helper to play audio with playing indicator
  const handlePlayAudio = async (text: string, type: 'pinyin' | 'zhuyin' | 'mandarin') => {
    setCurrentlyPlaying(text);
    try {
      if (type === 'pinyin') {
        await speakPinyin(text, speechRate);
      } else if (type === 'zhuyin') {
        await speakZhuyin(text, speechRate);
      } else {
        await speakMandarin(text, speechRate);
      }
    } finally {
      setCurrentlyPlaying(null);
    }
  };

  const handlePlayToneSequence = async (base: string) => {
    setCurrentlyPlaying(`tones-${base}`);
    try {
      await playToneSequence(base, speechRate);
    } finally {
      setCurrentlyPlaying(null);
    }
  };

  // Tone combining helper for Lab
  const getCombinedPinyin = (initial: string, final: string, tone: number): string => {
    const toneVowelMap: Record<string, string[]> = {
      a: ['a', 'ā', 'á', 'ǎ', 'à'],
      o: ['o', 'ō', 'ó', 'ǒ', 'ò'],
      e: ['e', 'ē', 'é', 'ě', 'è'],
      i: ['i', 'ī', 'í', 'ǐ', 'ì'],
      u: ['u', 'ū', 'ú', 'ǔ', 'ù'],
      ü: ['ü', 'ǖ', 'ǘ', 'ǚ', 'ǜ']
    };

    let base = initial + final;
    if (tone === 5) return base;

    // Rules for placing tone mark in Pinyin:
    // 1. If 'a' or 'e' is present, mark goes there.
    // 2. If 'ou' is present, mark goes on 'o'.
    // 3. Otherwise mark goes on the second vowel or last vowel.
    let targetVowel = '';
    if (final.includes('a')) targetVowel = 'a';
    else if (final.includes('e')) targetVowel = 'e';
    else if (final.includes('ou')) targetVowel = 'o';
    else {
      // Find the last vowel
      for (let i = final.length - 1; i >= 0; i--) {
        if ('aeiouü'.includes(final[i])) {
          targetVowel = final[i];
          break;
        }
      }
    }

    if (!targetVowel) return base;

    const markedVowel = toneVowelMap[targetVowel]?.[tone] || targetVowel;
    return initial + final.replace(targetVowel, markedVowel);
  };

  const filteredZhuyin = ZHUYIN_ITEMS.filter(item => {
    if (zhuyinCategory === 'all') return true;
    return item.category === zhuyinCategory;
  });

  return (
    <div className="space-y-6">
      {/* Navigation Tabs for Phonetics Hub */}
      <div className="bg-white p-2 rounded-2xl border border-stone-200 shadow-sm flex flex-wrap gap-1.5 items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setBoardMode('pinyin')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
              boardMode === 'pinyin'
                ? 'bg-china-red text-white shadow-sm ring-1 ring-china-red'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <span>🔤</span> Bảng Pinyin (Bính âm)
          </button>
          <button
            onClick={() => setBoardMode('zhuyin')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
              boardMode === 'zhuyin'
                ? 'bg-china-red text-white shadow-sm ring-1 ring-china-red'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <span>ㄅㄆㄇ</span> Bảng Chú âm (Zhuyin/Bopomofo)
          </button>
          <button
            onClick={() => setBoardMode('comparison')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
              boardMode === 'comparison'
                ? 'bg-china-red text-white shadow-sm ring-1 ring-china-red'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <span>🔄</span> Đối chiếu Pinyin ⇄ Chú âm
          </button>
          <button
            onClick={() => setBoardMode('lab')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
              boardMode === 'lab'
                ? 'bg-china-red text-white shadow-sm ring-1 ring-china-red'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <span>🎧</span> Phòng luyện ghép vần
          </button>
        </div>

        {/* Speed Selector */}
        <div className="flex items-center gap-2 px-2 py-1 bg-stone-50 rounded-lg border border-stone-200 text-xs text-stone-600">
          <span className="font-medium text-[11px] text-stone-500">Tốc độ phát âm:</span>
          <button
            onClick={() => setSpeechRate(0.7)}
            className={`px-2 py-0.5 rounded font-bold transition-colors ${
              speechRate === 0.7 ? 'bg-china-red text-white' : 'hover:bg-stone-200 text-stone-700'
            }`}
          >
            0.7x Chậm
          </button>
          <button
            onClick={() => setSpeechRate(0.9)}
            className={`px-2 py-0.5 rounded font-bold transition-colors ${
              speechRate === 0.9 ? 'bg-china-red text-white' : 'hover:bg-stone-200 text-stone-700'
            }`}
          >
            1.0x Chuẩn
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 1. BẢNG PINYIN (BÍNH ÂM LA-TINH) */}
      {/* ============================================================== */}
      {boardMode === 'pinyin' && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-red-900 via-rose-800 to-red-950 p-6 rounded-2xl text-white shadow-md relative overflow-hidden">
            <div className="max-w-2xl relative z-10">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded text-white/90">
                Ngữ âm tiêu chuẩn Hán ngữ
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-serif mt-2 mb-2 flex items-center gap-2">
                Hệ thống Pinyin (Bính âm La-tinh) & Âm thanh
              </h2>
              <p className="text-stone-200 text-xs sm:text-sm leading-relaxed">
                Nhấn vào từng ô hoặc nút loa <strong className="text-amber-300">🔊</strong> để nghe phát âm mẫu chuẩn xác. Cung cấp hướng dẫn đặt lưỡi, vị trí môi và so sánh âm tiếng Việt giúp người học nắm vững khẩu hình ngay từ đầu.
              </p>
            </div>
            <div className="absolute right-4 bottom-2 text-8xl font-serif font-black text-white/5 pointer-events-none select-none">
              拼音
            </div>
          </div>

          {/* Thanh mẫu (Initials) */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <div className="flex items-center justify-between mb-4 border-b border-red-100 pb-3">
              <h3 className="text-lg font-bold text-china-red flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-china-red"></span>
                23 Thanh mẫu (Phụ âm đầu - 声母)
              </h3>
              <span className="text-xs text-stone-500 bg-stone-100 px-2.5 py-1 rounded-full">
                Nhấn vào thẻ để nghe âm
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {PINYIN_DATA.initials.map(i => {
                const isPlaying = currentlyPlaying === i.char;
                return (
                  <div
                    key={i.char}
                    onClick={() => handlePlayAudio(i.char, 'pinyin')}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer group hover:shadow-md relative overflow-hidden ${
                      isPlaying
                        ? 'bg-rose-50 border-china-red ring-2 ring-china-red/30'
                        : 'bg-stone-50/80 hover:bg-white border-stone-200'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-2xl font-mono font-bold text-stone-900 group-hover:text-china-red transition-colors">
                        {i.char}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePlayAudio(i.char, 'pinyin');
                        }}
                        className={`p-1.5 rounded-full transition-all ${
                          isPlaying
                            ? 'bg-china-red text-white animate-pulse'
                            : 'bg-white text-stone-400 group-hover:text-china-red group-hover:bg-rose-50 shadow-sm'
                        }`}
                        title="Nghe âm này"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                        </svg>
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs font-semibold text-china-red bg-red-50 px-2 py-0.5 rounded">
                        Ví dụ: {i.example}
                      </span>
                    </div>

                    <p className="text-[11px] text-stone-600 mt-2 line-clamp-2 leading-tight font-sans">
                      {i.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Vận mẫu (Finals) */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <div className="flex items-center justify-between mb-4 border-b border-red-100 pb-3">
              <h3 className="text-lg font-bold text-china-red flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-china-red"></span>
                24 Vận mẫu cơ bản (Nguyên âm & Vần - 韵母)
              </h3>
              <span className="text-xs text-stone-500 bg-stone-100 px-2.5 py-1 rounded-full">
                Nhấn để nghe âm
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {PINYIN_DATA.finals.map(i => {
                const isPlaying = currentlyPlaying === i.char;
                return (
                  <div
                    key={i.char}
                    onClick={() => handlePlayAudio(i.example || i.char, 'mandarin')}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer group hover:shadow-md relative overflow-hidden ${
                      isPlaying
                        ? 'bg-rose-50 border-china-red ring-2 ring-china-red/30'
                        : 'bg-stone-50/80 hover:bg-white border-stone-200'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-2xl font-mono font-bold text-stone-900 group-hover:text-china-red transition-colors">
                        {i.char}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePlayAudio(i.example || i.char, 'mandarin');
                        }}
                        className={`p-1.5 rounded-full transition-all ${
                          isPlaying
                            ? 'bg-china-red text-white animate-pulse'
                            : 'bg-white text-stone-400 group-hover:text-china-red group-hover:bg-rose-50 shadow-sm'
                        }`}
                        title="Nghe vần này"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                        </svg>
                      </button>
                    </div>

                    <div className="mt-2">
                      <span className="text-xs font-semibold text-china-red bg-red-50 px-2 py-0.5 rounded">
                        Đọc: {i.example}
                      </span>
                    </div>

                    <p className="text-[11px] text-stone-500 mt-2 font-sans">
                      Tương đương tiếng Việt: <strong>{i.note}</strong>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Thanh điệu (Tones) */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 border-b border-red-100 pb-3">
              <h3 className="text-lg font-bold text-china-red flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-china-red"></span>
                4 Thanh điệu & Khinh thanh (声调)
              </h3>
              <button
                onClick={() => handlePlayToneSequence('ma')}
                className="px-3 py-1.5 bg-china-red text-white text-xs font-bold rounded-lg shadow-sm hover:bg-red-700 transition-colors flex items-center gap-1.5"
              >
                <span>▶️</span> Nghe chuỗi 4 thanh (mā, má, mǎ, mà, ma)
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PINYIN_DATA.tones.map(i => {
                const cleanWord = i.example.split(' ')[0];
                const isPlaying = currentlyPlaying === cleanWord;
                return (
                  <div
                    key={i.char}
                    onClick={() => handlePlayAudio(cleanWord, 'mandarin')}
                    className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all hover:shadow-md ${
                      isPlaying
                        ? 'bg-rose-50 border-china-red ring-2 ring-china-red/30'
                        : 'bg-stone-50 border-stone-200 hover:bg-white'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold text-stone-800 flex items-center gap-2">
                        <span>{i.char}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePlayAudio(cleanWord, 'mandarin');
                          }}
                          className="p-1 text-stone-400 hover:text-china-red transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                          </svg>
                        </button>
                      </div>
                      <div className="text-xs text-stone-500 mt-1 font-sans">{i.note}</div>
                    </div>
                    <div className="text-xl font-serif font-bold text-china-red bg-stone-100/80 px-3 py-1.5 rounded-lg border border-stone-200 shadow-inner">
                      {i.example}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 2. BẢNG CHỮ CÁI CHÚ ÂM (ZHUYIN / BOPOMOFO) */}
      {/* ============================================================== */}
      {boardMode === 'zhuyin' && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-amber-900 via-stone-800 to-amber-950 p-6 rounded-2xl text-white shadow-md relative overflow-hidden">
            <div className="max-w-2xl relative z-10">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded">
                Bopomofo (注音符號)
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-serif mt-2 mb-2 flex items-center gap-2">
                Bảng Chữ Cái Chú Âm & Cách Đọc Chi Tiết
              </h2>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                Hệ thống 37 ký tự Chú âm Phù hiệu kinh điển được sử dụng phổ biến tại Đài Loan và trong việc học tiếng Trung chính quy. Mỗi ký tự đều có phiên âm Pinyin, hướng dẫn khẩu hình đặt lưỡi, vị trí môi và nút nghe phát âm trực tiếp.
              </p>
            </div>
            <div className="absolute right-4 bottom-2 text-8xl font-serif font-black text-amber-500/10 pointer-events-none select-none">
              注音
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 items-center bg-white p-3 rounded-xl border border-stone-200">
            <span className="text-xs font-bold text-stone-500 mr-2">Phân loại:</span>
            {[
              { id: 'all', label: 'Tất cả (37 ký hiệu + Thanh)' },
              { id: 'initial', label: 'Thanh mẫu (21 âm)' },
              { id: 'medial', label: 'Giới mẫu (ㄧ ㄨ ㄩ)' },
              { id: 'final', label: 'Vận mẫu (13 âm)' },
              { id: 'tone', label: 'Thanh điệu (5 thanh)' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setZhuyinCategory(cat.id)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  zhuyinCategory === cat.id
                    ? 'bg-china-red text-white shadow-sm font-bold'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Zhuyin Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredZhuyin.map(item => {
              const isPlaying = currentlyPlaying === item.zhuyin;
              return (
                <div
                  key={item.zhuyin}
                  onClick={() => setSelectedItemDetails(item)}
                  className={`bg-white rounded-2xl p-4 border transition-all cursor-pointer hover:shadow-md relative overflow-hidden group ${
                    selectedItemDetails?.zhuyin === item.zhuyin
                      ? 'border-amber-500 ring-2 ring-amber-500/20 shadow-sm'
                      : 'border-stone-200 hover:border-amber-400'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-amber-50 border border-amber-200/60 rounded-xl flex items-center justify-center text-3xl font-serif font-black text-amber-950 group-hover:scale-105 transition-transform shadow-sm">
                        {item.zhuyin}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-stone-900 font-mono">
                            {item.pinyin}
                          </span>
                          <span className="text-[10px] text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded font-medium">
                            {item.name}
                          </span>
                        </div>
                        <div className="text-[11px] text-stone-500 mt-0.5">
                          {item.subCategory}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (item.category === 'tone') {
                          handlePlayAudio(item.examplePinyin, 'mandarin');
                        } else {
                          handlePlayAudio(item.zhuyin, 'zhuyin');
                        }
                      }}
                      className={`p-2 rounded-full transition-all ${
                        isPlaying
                          ? 'bg-amber-600 text-white animate-pulse'
                          : 'bg-stone-100 text-stone-500 hover:bg-amber-100 hover:text-amber-800'
                      }`}
                      title="Nghe phát âm Chú âm này"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      </svg>
                    </button>
                  </div>

                  {/* Reading summary */}
                  <div className="mt-3 pt-3 border-t border-stone-100 space-y-1.5 text-xs">
                    <p className="text-stone-700 font-medium line-clamp-2">
                      🗣️ <strong>Cách đọc:</strong> {item.vietnameseReading}
                    </p>
                    
                    <div className="bg-stone-50 p-2 rounded-lg flex items-center justify-between text-[11px] text-stone-600 border border-stone-200/50">
                      <div className="flex items-center gap-1.5">
                        <span className="font-serif text-base font-bold text-china-red">{item.exampleChar}</span>
                        <span className="font-mono text-stone-700 font-semibold">{item.examplePinyin}</span>
                        <span className="text-amber-800 font-serif font-bold">({item.exampleZhuyin})</span>
                      </div>
                      <span className="text-stone-500 italic">{item.exampleMeaning}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Modal / Detailed Drawer for selected Zhuyin item */}
          {selectedItemDetails && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
              <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-stone-200 space-y-4">
                <div className="flex justify-between items-start border-b border-stone-200 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 bg-amber-50 border-2 border-amber-400 rounded-2xl flex items-center justify-center text-4xl font-serif font-black text-amber-900 shadow-inner">
                      {selectedItemDetails.zhuyin}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                        <span>Pinyin: <strong className="font-mono text-china-red">{selectedItemDetails.pinyin}</strong></span>
                        <span className="text-xs bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-sans font-bold">
                          {selectedItemDetails.name}
                        </span>
                      </h4>
                      <p className="text-xs text-stone-500 mt-0.5">{selectedItemDetails.subCategory}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedItemDetails(null)}
                    className="p-1.5 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-700"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-stone-700 leading-relaxed font-sans">
                  <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-200/50">
                    <strong className="text-amber-900 block mb-1">👄 Khẩu hình & Vị trí lưỡi:</strong>
                    <p className="text-stone-800">{selectedItemDetails.mouthShape}</p>
                  </div>

                  <div>
                    <strong className="text-stone-900 block mb-1">📖 Hướng dẫn cách đọc chuẩn:</strong>
                    <p className="text-stone-600">{selectedItemDetails.readingGuide}</p>
                  </div>

                  <div>
                    <strong className="text-stone-900 block mb-1">🇻🇳 So sánh với ngữ âm tiếng Việt:</strong>
                    <p className="text-stone-600">{selectedItemDetails.vietnameseReading}</p>
                  </div>

                  <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-stone-500">Từ vựng ví dụ thực tế:</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-2xl font-serif font-bold text-china-red">{selectedItemDetails.exampleChar}</span>
                        <span className="font-mono font-bold text-stone-800">{selectedItemDetails.examplePinyin}</span>
                        <span className="text-amber-800 font-bold">({selectedItemDetails.exampleZhuyin})</span>
                        <span className="text-stone-500">— {selectedItemDetails.exampleMeaning}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handlePlayAudio(selectedItemDetails.exampleChar, 'mandarin')}
                      className="px-3 py-2 bg-china-red text-white rounded-lg text-xs font-bold hover:bg-red-700 shadow-sm flex items-center gap-1.5"
                    >
                      <span>🔊</span> Nghe từ
                    </button>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-stone-100">
                  <button
                    onClick={() => handlePlayAudio(selectedItemDetails.zhuyin, 'zhuyin')}
                    className="px-4 py-2 bg-amber-600 text-white rounded-xl text-xs font-bold hover:bg-amber-700 transition-colors shadow-sm flex items-center gap-1.5"
                  >
                    <span>🔊</span> Nghe âm {selectedItemDetails.zhuyin}
                  </button>
                  <button
                    onClick={() => setSelectedItemDetails(null)}
                    className="px-4 py-2 bg-stone-100 text-stone-700 rounded-xl text-xs font-semibold hover:bg-stone-200 transition-colors"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* 3. BẢNG ĐỐI CHIẾU PINYIN ⇄ CHÚ ÂM */}
      {/* ============================================================== */}
      {boardMode === 'comparison' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-china-red flex items-center gap-2 border-b border-red-100 pb-3">
              <span>🔄</span> Tra cứu & Đối chiếu Pinyin ⇄ Chú âm (Zhuyin)
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Nhập bất kỳ chữ Hán, phiên âm Pinyin hoặc đoạn câu để chuyển đổi tự động sang Chú âm (Bopomofo) và nghe giọng đọc trực tiếp.
            </p>

            <div className="flex gap-2">
              <input
                type="text"
                value={customLookup}
                onChange={(e) => setCustomLookup(e.target.value)}
                placeholder="Nhập chữ Hán hoặc Pinyin (VD: nǐ hǎo, péng you, xué xí)..."
                className="flex-1 px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-china-red/30 focus:border-china-red"
              />
              <button
                onClick={() => handlePlayAudio(customLookup, 'mandarin')}
                className="px-4 py-2.5 bg-china-red text-white text-xs sm:text-sm font-bold rounded-xl hover:bg-red-700 transition-colors shadow-sm flex items-center gap-1.5"
              >
                <span>🔊</span> Phát âm
              </button>
            </div>

            {/* Quick Suggestions */}
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="text-stone-400 font-medium py-1">Gợi ý nhanh:</span>
              {['nǐ hǎo (你好)', 'xiè xie (谢谢)', 'zài jiàn (再见)', 'tái wān (台湾)', 'hàn yǔ (汉语)', 'wǒ ài nǐ (我爱你)'].map(s => {
                const pinyinPart = s.split(' (')[0];
                return (
                  <button
                    key={s}
                    onClick={() => setCustomLookup(pinyinPart)}
                    className="px-2.5 py-1 bg-stone-100 hover:bg-rose-50 hover:text-china-red text-stone-600 rounded-lg text-xs transition-colors"
                  >
                    {s}
                  </button>
                );
              })}
            </div>

            {/* Result conversion card */}
            <div className="bg-stone-50 rounded-2xl p-5 border border-stone-200 space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                  <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block mb-1">
                    Phiên âm Pinyin (Bính âm La-tinh)
                  </span>
                  <div className="text-xl font-mono font-bold text-china-red">
                    {customLookup || '---'}
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                  <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block mb-1">
                    Ký hiệu Chú âm (Zhuyin / Bopomofo)
                  </span>
                  <div className="text-xl font-serif font-black text-amber-900 tracking-wider">
                    {pinyinTextToZhuyin(customLookup) || '---'}
                  </div>
                </div>
              </div>
            </div>

            {/* Comprehensive Comparison Table */}
            <div className="mt-6 border-t border-stone-200 pt-6">
              <h4 className="text-sm font-bold text-stone-800 mb-3 flex items-center gap-2">
                📋 Bảng quy đổi nhanh 21 Thanh mẫu
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border border-stone-200 rounded-xl overflow-hidden">
                  <thead className="bg-stone-100 text-stone-700 font-bold border-b border-stone-200">
                    <tr>
                      <th className="p-2.5">Chú âm</th>
                      <th className="p-2.5">Pinyin</th>
                      <th className="p-2.5">Tên âm</th>
                      <th className="p-2.5">Cách đọc tiếng Việt</th>
                      <th className="p-2.5">Nghe</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 bg-white">
                    {ZHUYIN_ITEMS.filter(i => i.category === 'initial').map(item => (
                      <tr key={item.zhuyin} className="hover:bg-stone-50/80 transition-colors">
                        <td className="p-2.5 font-serif font-bold text-base text-amber-900">{item.zhuyin}</td>
                        <td className="p-2.5 font-mono font-bold text-china-red">{item.pinyin}</td>
                        <td className="p-2.5 font-medium text-stone-800">{item.name}</td>
                        <td className="p-2.5 text-stone-600">{item.vietnameseReading}</td>
                        <td className="p-2.5">
                          <button
                            onClick={() => handlePlayAudio(item.zhuyin, 'zhuyin')}
                            className="p-1 rounded bg-stone-100 hover:bg-china-red hover:text-white text-stone-500 transition-colors"
                            title="Nghe"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 4. PHÒNG LUYỆN GHÉP VẦN & NGHE PHÁT ÂM (SOUND LAB) */}
      {/* ============================================================== */}
      {boardMode === 'lab' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold text-china-red flex items-center gap-2">
                <span>🎧</span> Phòng Ghép Vần & Kiểm Âm Tự Động (Syllable Sound Lab)
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Tự do chọn Thanh mẫu + Vận mẫu + Thanh điệu để ghép thành một âm tiết hoàn chỉnh. Hệ thống sẽ tính toán chính xác cả Pinyin và Chú âm kèm giọng đọc chuẩn Mandarin.
              </p>
            </div>

            {/* Selection Controls */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-stone-50 p-4 rounded-2xl border border-stone-200">
              {/* 1. Chọn Thanh mẫu */}
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1.5">
                  1. Chọn Phụ âm đầu (Thanh mẫu)
                </label>
                <select
                  value={labInitial}
                  onChange={(e) => setLabInitial(e.target.value)}
                  className="w-full p-2.5 bg-white border border-stone-200 rounded-xl text-sm font-mono focus:ring-2 focus:ring-china-red/30 focus:outline-none"
                >
                  <option value="">(Không có thanh mẫu)</option>
                  {PINYIN_DATA.initials.map(i => (
                    <option key={i.char} value={i.char}>
                      {i.char} — {i.example}
                    </option>
                  ))}
                </select>
              </div>

              {/* 2. Chọn Vận mẫu */}
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1.5">
                  2. Chọn Vần (Vận mẫu)
                </label>
                <select
                  value={labFinal}
                  onChange={(e) => setLabFinal(e.target.value)}
                  className="w-full p-2.5 bg-white border border-stone-200 rounded-xl text-sm font-mono focus:ring-2 focus:ring-china-red/30 focus:outline-none"
                >
                  {PINYIN_DATA.finals.map(i => (
                    <option key={i.char} value={i.char}>
                      {i.char} ({i.note})
                    </option>
                  ))}
                </select>
              </div>

              {/* 3. Chọn Thanh điệu */}
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1.5">
                  3. Chọn Thanh điệu (Dấu)
                </label>
                <div className="grid grid-cols-5 gap-1">
                  {[
                    { tone: 1, label: 'Thanh 1 (ˉ)' },
                    { tone: 2, label: 'Thanh 2 (ˊ)' },
                    { tone: 3, label: 'Thanh 3 (ˇ)' },
                    { tone: 4, label: 'Thanh 4 (ˋ)' },
                    { tone: 5, label: 'Khinh thanh' }
                  ].map(t => (
                    <button
                      key={t.tone}
                      onClick={() => setLabTone(t.tone)}
                      className={`py-2 rounded-lg text-xs font-bold transition-all ${
                        labTone === t.tone
                          ? 'bg-china-red text-white shadow-sm'
                          : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      {t.tone}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Big Output Preview Card */}
            {(() => {
              const syllablePinyin = getCombinedPinyin(labInitial, labFinal, labTone);
              const syllableZhuyin = syllableToZhuyin(syllablePinyin);

              return (
                <div className="bg-gradient-to-br from-rose-50 via-white to-amber-50 p-6 rounded-2xl border border-red-200/60 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="space-y-2 text-center sm:text-left">
                    <div className="flex flex-wrap items-baseline gap-3 justify-center sm:justify-start">
                      <span className="text-4xl sm:text-5xl font-mono font-black text-china-red">
                        {syllablePinyin}
                      </span>
                      <span className="text-3xl sm:text-4xl font-serif font-black text-amber-900 bg-amber-100/70 px-3 py-1 rounded-xl border border-amber-300/50">
                        {syllableZhuyin}
                      </span>
                    </div>
                    <p className="text-xs text-stone-500 font-sans">
                      Thanh mẫu: <strong>{labInitial || 'rỗng'}</strong> | Vận mẫu: <strong>{labFinal}</strong> | Thanh điệu: <strong>Thanh {labTone}</strong>
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handlePlayAudio(syllablePinyin, 'mandarin')}
                      className="px-6 py-3.5 bg-china-red text-white rounded-2xl font-bold text-sm hover:bg-red-700 transition-all shadow-md flex items-center gap-2"
                    >
                      <span>🔊</span> Nghe phát âm ngay
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
