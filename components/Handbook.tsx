import React, { useState } from 'react';
import { HANDBOOK_DATA } from '../constants';
import { COMPLETE_RADICALS_DATA } from '../radicalsData';

type Tab = 'RADICALS' | 'MEASURE' | 'PATTERNS';

const RADICAL_STROKE_FILTERS = [
  'Tất cả',
  '1 nét',
  '2 nét',
  '3 nét',
  '4 nét',
  '5 nét',
  '6 nét',
  '7 nét',
  '8-9 nét',
  '10-17 nét'
];

interface HandbookProps {
  scriptMode: 'simplified' | 'traditional';
}

const getRadicalDisplay = (char: string, scriptMode: 'simplified' | 'traditional') => {
  if (scriptMode === 'simplified') return char;
  
  const conversions: Record<string, string> = {
    "马": "馬",
    "鱼": "魚",
    "鸟": "鳥",
    "见": "見",
    "车": "車",
    "贝": "貝",
    "门": "門",
    "齿": "齒",
    "齐": "齊",
    "龟": "龜",
    "钅 / 金": "釒 / 金",
    "讠 / 言": "訁 / 言",
    "饣 / 食": "飠 / 食",
    "纟 / 糸": "糹 / 糸",
    "𻘚 / 足": "⻊ / 足"
  };
  
  return conversions[char] || char;
};

const getMeasureWordDisplay = (item: { char: string }, scriptMode: 'simplified' | 'traditional') => {
  if (scriptMode === 'simplified') return item.char;
  const wordMap: Record<string, string> = {
    "个": "個",
    "辆": "輛",
    "双": "雙",
    "张": "張",
    "只": "隻"
  };
  return wordMap[item.char] || item.char;
};

const convertHanziToTraditional = (text: string): string => {
  // Direct full-sentence mappings for absolute correctness
  const sentenceMap: Record<string, string> = {
    "一个人": "一個人",
    "一个苹果": "一個蘋果",
    "一只猫": "一隻貓",
    "一辆车": "一輛車",
    "一张纸": "一張紙",
    "一件衣服": "一件衣服",
    "一双筷子": "一雙筷子",
    "一杯茶": "一杯茶",
    "我是越南人": "我是越南人",
    "我不去": "我不去",
    "我在家": "我在家",
    "太好了": "太好了",
    "看一下": "看一下",
    "因为下雨，所以我不去": " because / 因為下雨，所以我不去",
    "虽然很难，但是我喜欢": "雖然很難，但是我喜歡",
    "一边吃饭，一边看电视": "一邊吃飯，一邊看電視"
  };
  
  const trimmed = text.trim();
  if (sentenceMap[trimmed]) return sentenceMap[trimmed];
  
  // Clean fallbacks
  let result = text;
  const wordMap: Record<string, string> = {
    "个": "個", "两": "兩", "辆": "輛", "双": "雙", "张": "張", "只": "隻", "车": "車", "纸": "紙", "猫": "貓", "苹果": "蘋果", "筷子": "筷子",
    "国": "國", "人": "人", "不": "不", "这": "這", "那": "那", "谁": "誰", "什": "什", "么": "麼", "几": "幾", "岁": "歲", 
    "书": "書", "谢谢": "謝謝", "再见": "再見", "请": "請", "对不起": "對不起", "没关系": "沒關係", "太": "太", "和": "和",
    "在": "在", "家": "家", "学校": "學校", "饭馆": "飯館", "商店": "商店", "医生": "醫生", "医院": "醫院", "老师": "老師", "学生": "學生",
    "汉语": "漢語", "爸爸": "爸爸", "因为": " because / 因為", "so-lo": "so-lo", "所以": "so-lo / 所以", "虽": "雖", "然": "然", "đầu": "đầu", "biên": "邊"
  };
  
  for (const [s, t] of Object.entries(wordMap)) {
    result = result.split(s).join(t);
  }
  return result;
};

export const Handbook: React.FC<HandbookProps> = ({ scriptMode }) => {
  const [activeTab, setActiveTab] = useState<Tab>('RADICALS');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filtering Radicals
  const filteredRadicals = COMPLETE_RADICALS_DATA.filter(item => {
    let matchesCategory = true;
    if (selectedCategory !== 'Tất cả') {
      if (selectedCategory === '1 nét') matchesCategory = item.strokes === 1;
      else if (selectedCategory === '2 nét') matchesCategory = item.strokes === 2;
      else if (selectedCategory === '3 nét') matchesCategory = item.strokes === 3;
      else if (selectedCategory === '4 nét') matchesCategory = item.strokes === 4;
      else if (selectedCategory === '5 nét') matchesCategory = item.strokes === 5;
      else if (selectedCategory === '6 nét') matchesCategory = item.strokes === 6;
      else if (selectedCategory === '7 nét') matchesCategory = item.strokes === 7;
      else if (selectedCategory === '8-9 nét') matchesCategory = item.strokes === 8 || item.strokes === 9;
      else if (selectedCategory === '10-17 nét') matchesCategory = item.strokes >= 10;
    }
    const matchesKeyword = searchQuery === '' || 
      item.char.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.pinyin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.vietnamese.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.meaning.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesKeyword;
  });

  // Filtering Measure Words
  const filteredMeasureWords = HANDBOOK_DATA.measureWords.filter(item => {
    return searchQuery === '' ||
      item.char.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.pinyin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.usage.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.example.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Filtering Sentence Patterns
  const filteredPatterns = HANDBOOK_DATA.patterns.filter(item => {
    return searchQuery === '' ||
      item.structure.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.usage.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.example.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Calculate counts for radicals categories
  const getCategoryCount = (cat: string) => {
    if (cat === 'Tất cả') return COMPLETE_RADICALS_DATA.length;
    if (cat === '1 nét') return COMPLETE_RADICALS_DATA.filter(r => r.strokes === 1).length;
    if (cat === '2 nét') return COMPLETE_RADICALS_DATA.filter(r => r.strokes === 2).length;
    if (cat === '3 nét') return COMPLETE_RADICALS_DATA.filter(r => r.strokes === 3).length;
    if (cat === '4 nét') return COMPLETE_RADICALS_DATA.filter(r => r.strokes === 4).length;
    if (cat === '5 nét') return COMPLETE_RADICALS_DATA.filter(r => r.strokes === 5).length;
    if (cat === '6 nét') return COMPLETE_RADICALS_DATA.filter(r => r.strokes === 6).length;
    if (cat === '7 nét') return COMPLETE_RADICALS_DATA.filter(r => r.strokes === 7).length;
    if (cat === '8-9 nét') return COMPLETE_RADICALS_DATA.filter(r => r.strokes === 8 || r.strokes === 9).length;
    if (cat === '10-17 nét') return COMPLETE_RADICALS_DATA.filter(r => r.strokes >= 10).length;
    return 0;
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6 pb-24 animate-fade-in font-sans">
        
        {/* Intro Banner */}
        <div className="bg-gradient-to-r from-china-red/10 via-amber-500/5 to-white p-5 rounded-2xl border border-china-red/10">
           <span className="text-china-red font-mono text-xs font-bold uppercase tracking-wider">Cẩm nang tra cứu</span>
           <h2 className="text-xl font-bold text-stone-900 border-b border-stone-200 pb-1.5 mt-0.5 font-serif">Sổ tay Hán Ngữ Trực Quan</h2>
           <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
             Khám phá quy luật cấu thành chữ Hán qua hệ thống bộ thủ chuyên nghiệp đầy đủ 214 bộ thủ Khang Hy, lượng từ tinh túy, và cấu trúc câu thông dụng nhất giúp nâng tầm giao tiếp.
           </p>
         </div>

         <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
              {/* Header Tabs Navigation */}
              <div className="flex border-b border-stone-100 overflow-x-auto scrollbar-hide">
                  <button 
                     onClick={() => { setActiveTab('RADICALS'); setSearchQuery(''); setSelectedCategory('Tất cả'); }}
                     className={`flex-1 py-4 px-4 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors flex justify-center items-center gap-1.5 ${activeTab === 'RADICALS' ? 'text-china-red border-b-2 border-china-red bg-red-50/20' : 'text-stone-400 hover:text-stone-600'}`}
                  >
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                     Bộ thủ ({COMPLETE_RADICALS_DATA.length})
                  </button>
                  <button 
                     onClick={() => { setActiveTab('MEASURE'); setSearchQuery(''); }}
                     className={`flex-1 py-4 px-4 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors flex justify-center items-center gap-1.5 ${activeTab === 'MEASURE' ? 'text-china-red border-b-2 border-china-red bg-red-50/20' : 'text-stone-400 hover:text-stone-600'}`}
                  >
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                     Lượng từ ({HANDBOOK_DATA.measureWords.length})
                  </button>
                  <button 
                     onClick={() => { setActiveTab('PATTERNS'); setSearchQuery(''); }}
                     className={`flex-1 py-4 px-4 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors flex justify-center items-center gap-1.5 ${activeTab === 'PATTERNS' ? 'text-china-red border-b-2 border-china-red bg-red-50/20' : 'text-stone-400 hover:text-stone-600'}`}
                  >
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                     Mẫu câu ({HANDBOOK_DATA.patterns.length})
                  </button>
              </div>

              {/* Search box utility */}
              <div className="p-4 bg-stone-50 border-b border-stone-100 flex flex-col sm:flex-row gap-3 items-center">
                   <div className="relative w-full">
                        <input 
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder={
                            activeTab === 'RADICALS' ? 'Tìm bộ thủ (chữ, nghĩa, tên hán việt, pinyin)...' :
                            activeTab === 'MEASURE' ? 'Tìm lượng từ...' : 'Tìm cấu trúc mẫu câu...'
                          }
                          className="w-full pl-9 pr-4 py-2 bg-white text-stone-700 text-sm rounded-xl border border-stone-200 focus:outline-none focus:border-china-red focus:ring-1 focus:ring-china-red/30 transition-all font-sans"
                        />
                        <svg className="w-4 h-4 text-stone-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        {searchQuery && (
                           <button 
                             onClick={() => setSearchQuery('')}
                             className="absolute right-3 top-3 text-stone-400 hover:text-stone-600"
                           >
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                           </button>
                        )}
                   </div>
              </div>

              {/* Sub Theme Selector for Radicals only */}
              {activeTab === 'RADICALS' && (
                   <div className="bg-stone-50 border-b border-stone-200/50 px-4 pb-3 flex flex-wrap gap-1.5 overflow-x-auto scrollbar-hide">
                       {RADICAL_STROKE_FILTERS.map((cat) => {
                           const isSel = selectedCategory === cat;
                           return (
                              <button
                                 key={cat}
                                 onClick={() => setSelectedCategory(cat)}
                                 className={`text-[11px] sm:text-xs font-semibold py-1.5 px-3 rounded-full border transition-all flex items-center gap-1 shrink-0 ${
                                   isSel
                                     ? 'bg-china-red text-white border-china-red shadow-sm'
                                     : 'bg-white text-stone-500 border-stone-200 hover:bg-stone-100'
                                 }`}
                              >
                                 <span>{cat}</span>
                                 <span className={`px-1.5 py-0.5 text-[9px] rounded-full font-mono ${isSel ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500 font-bold'}`}>
                                     {getCategoryCount(cat)}
                                 </span>
                              </button>
                           );
                       })}
                   </div>
              )}

             {/* Content Area */}
             <div className="p-6 bg-stone-50/50 min-h-[50vh]">
                  
                  {/* Tab 1: Radicals list categorized */}
                  {activeTab === 'RADICALS' && (
                      <div className="space-y-4">
                          {filteredRadicals.length > 0 ? (
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {filteredRadicals.map((item, idx) => (
                                    <div key={idx} className="bg-white p-4.5 rounded-xl border border-stone-200/80 flex items-start gap-4 hover:shadow-md hover:border-china-red/30 transition-all shadow-sm">
                                        <div className="w-12 h-12 shrink-0 bg-stone-800 text-white rounded-xl flex items-center justify-center text-2xl font-serif shadow-inner font-bold">
                                            {getRadicalDisplay(item.char, scriptMode)}
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-stone-100 pb-1">
                                                <span className="font-bold text-stone-800 text-[15px]">{item.vietnamese}</span>
                                                <span className="text-[10px] font-bold text-china-red font-mono bg-red-50 px-1.5 py-0.5 rounded">
                                                    Pinyin: {item.pinyin}
                                                </span>
                                            </div>
                                            <div className="text-[11px] text-stone-500 font-sans">
                                                Chữ Hán: <span className="font-bold text-stone-800 text-sm">{getRadicalDisplay(item.char, scriptMode)}</span>
                                            </div>
                                            <div className="text-xs text-stone-600 leading-relaxed font-sans">{item.meaning}</div>
                                            <div className="inline-block mt-2 font-sans font-bold text-[9px] text-amber-700 bg-amber-50 border border-amber-100/50 rounded-md px-1.5 py-0.5">
                                                🖊️ Số nét: {item.strokes} nét
                                            </div>
                                        </div>
                                    </div>
                                ))}
                             </div>
                          ) : (
                             <div className="text-center py-12 text-stone-400 text-sm italic font-sans">
                                 Không tìm thấy bộ thủ nào phù hợp với từ khóa tìm kiếm.
                             </div>
                          )}
                      </div>
                  )}

                  {/* Tab 2: Measure words list */}
                  {activeTab === 'MEASURE' && (
                      <div className="space-y-4">
                          {filteredMeasureWords.length > 0 ? (
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {filteredMeasureWords.map((item, idx) => (
                                    <div key={idx} className="bg-white p-4.5 rounded-xl border border-stone-200/80 hover:border-china-red/30 transition-colors shadow-sm space-y-2">
                                        <div className="flex justify-between items-baseline border-b border-stone-100 pb-1">
                                            <div className="flex items-center gap-2">
                                                <span className="text-2xl font-bold text-china-red font-serif">{getMeasureWordDisplay(item, scriptMode)}</span>
                                                <span className="text-xs text-stone-400 font-mono">({item.pinyin})</span>
                                            </div>
                                            <span className="text-[10px] font-bold text-stone-400">LƯỢNG TỪ</span>
                                        </div>
                                        <p className="text-xs text-stone-700 font-medium font-sans leading-relaxed">{item.usage}</p>
                                        <div className="bg-stone-50 px-3 py-1.5 rounded-lg text-xs text-stone-500 border border-stone-100 font-sans italic">
                                            <span className="font-bold text-stone-600 not-italic">Ví dụ:</span> {scriptMode === 'traditional' ? convertHanziToTraditional(item.example) : item.example}
                                        </div>
                                    </div>
                                ))}
                             </div>
                          ) : (
                             <div className="text-center py-12 text-stone-400 text-sm italic font-sans">
                                 Không tìm thấy lượng từ nào phù hợp với từ khóa tìm kiếm.
                             </div>
                          )}
                      </div>
                  )}

                  {/* Tab 3: Sentence structures */}
                  {activeTab === 'PATTERNS' && (
                      <div className="space-y-4">
                          {filteredPatterns.length > 0 ? (
                             <div className="space-y-4">
                                {filteredPatterns.map((item, idx) => (
                                    <div key={idx} className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm relative overflow-hidden">
                                        <div className="absolute top-0 left-0 w-1.5 h-full bg-china-red"></div>
                                        <div className="font-mono text-china-red font-bold text-sm sm:text-base mb-2 bg-red-50 inline-block px-2.5 py-1 rounded">
                                            {item.structure}
                                        </div>
                                        <p className="text-xs sm:text-sm text-stone-800 mb-3 font-medium font-sans">{item.usage}</p>
                                        <div className="pl-3 border-l-2 border-stone-300 font-sans">
                                            <p className="text-xs text-stone-600 italic">Cách nói: {scriptMode === 'traditional' ? convertHanziToTraditional(item.example) : item.example}</p>
                                        </div>
                                    </div>
                                ))}
                             </div>
                          ) : (
                             <div className="text-center py-12 text-stone-400 text-sm italic font-sans">
                                 Không tìm thấy mẫu câu nào phù hợp với từ khóa tìm kiếm.
                             </div>
                          )}
                      </div>
                  )}
             </div>
        </div>
    </div>
  );
};
