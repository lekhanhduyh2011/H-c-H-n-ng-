import React, { useState, useMemo } from 'react';
import { HSKLevel, TOCFLBand, Vocabulary } from '../types';
import { EXTENDED_HSK_VOCABULARY, getWordsForLevel } from '../hskVocabulary';
import { TOCFL_BANDS_INFO, getWordsForTOCFLBand } from '../tocflData';
import { COMPLETE_RADICALS_DATA } from '../radicalsData';
import { syllableToZhuyin } from '../zhuyinData';

interface WritingSheetGeneratorProps {
  scriptMode: 'simplified' | 'traditional';
  initialVocab?: Vocabulary[];
  onBack?: () => void;
}

type GridStyle = 'mige' | 'tianzige' | 'jiugong' | 'plain';
type GridColor = 'red' | 'gray' | 'green';

interface SheetItem {
  id: string;
  char: string;
  pinyin: string;
  zhuyin?: string;
  vietnamese: string;
  strokes?: number;
}

export const WritingSheetGenerator: React.FC<WritingSheetGeneratorProps> = ({
  scriptMode,
  initialVocab,
  onBack
}) => {
  // Preset source selection
  const [sourceType, setSourceType] = useState<'hsk' | 'tocfl' | 'radicals' | 'custom'>(
    initialVocab ? 'custom' : scriptMode === 'traditional' ? 'tocfl' : 'hsk'
  );
  const [selectedHskLevel, setSelectedHskLevel] = useState<number>(1);
  const [selectedTocflBand, setSelectedTocflBand] = useState<TOCFLBand>(TOCFLBand.A1);
  const [customText, setCustomText] = useState<string>(
    initialVocab 
      ? initialVocab.map(v => (scriptMode === 'traditional' ? v.traditional : v.simplified)).join(', ')
      : '你好, 谢谢, 再见, 学习, 汉语, 朋友, 老师, 越南, 喜欢, 中国'
  );

  // Configuration options
  const [gridStyle, setGridStyle] = useState<GridStyle>('mige');
  const [gridColor, setGridColor] = useState<GridColor>('red');
  const [boxesPerRow, setBoxesPerRow] = useState<number>(10);
  const [traceBoxesCount, setTraceBoxesCount] = useState<number>(2); // Number of faded trace cells
  const [showPinyin, setShowPinyin] = useState<boolean>(true);
  const [showZhuyin, setShowZhuyin] = useState<boolean>(true);
  const [showVietnamese, setShowVietnamese] = useState<boolean>(true);
  const [sheetTitle, setSheetTitle] = useState<string>('VỞ TẬP VIẾT CHỮ HÁN TIÊU CHUẨN');
  const [studentNameField, setStudentNameField] = useState<boolean>(true);

  // Quick word presets
  const PRESET_TOPICS = [
    { title: 'Chào hỏi & Xã giao', words: '你好, 谢谢, 不客气, 再见, 对不起, 没关系, 请问, 欢迎' },
    { title: 'Số đếm 1-10', words: '一, 二, 三, 四, 五, 六, 七, 八, 九, 十, 百, 千' },
    { title: 'Gia đình & Xưng hô', words: '爸爸, 妈妈, 哥哥, 姐姐, 弟弟, 妹妹, 爷爷, 奶奶, 朋友' },
    { title: 'Thời gian & Lịch', words: '今天, 明天, 昨天, 年, 月, 日, 星期, 点, 分, 早上, 晚上' },
    { title: 'Trường học & Học tập', words: '学习, 汉语, 书, 老师, 学生, 学校, 写字, 听力, 练习' }
  ];

  // Derive vocabulary items to display on the practice sheet
  const sheetItems: SheetItem[] = useMemo(() => {
    if (sourceType === 'hsk') {
      const vocabList = getWordsForLevel(selectedHskLevel) || [];
      return vocabList.slice(0, 20).map((v, idx) => {
        const char = scriptMode === 'traditional' ? v.traditional : v.simplified;
        return {
          id: `hsk-${idx}`,
          char,
          pinyin: v.pinyin,
          zhuyin: syllableToZhuyin(v.pinyin.split(' ')[0] || v.pinyin),
          vietnamese: v.vietnamese
        };
      });
    }

    if (sourceType === 'tocfl') {
      const vocabList = getWordsForTOCFLBand(selectedTocflBand) || [];
      return vocabList.slice(0, 20).map((v, idx) => ({
        id: `tocfl-${idx}`,
        char: v.traditional,
        pinyin: v.pinyin,
        zhuyin: syllableToZhuyin(v.pinyin.split(' ')[0] || v.pinyin),
        vietnamese: v.vietnamese
      }));
    }

    if (sourceType === 'radicals') {
      return COMPLETE_RADICALS_DATA.slice(0, 24).map((r, idx) => ({
        id: `radical-${idx}`,
        char: r.char.split(' ')[0],
        pinyin: r.pinyin,
        zhuyin: syllableToZhuyin(r.pinyin),
        vietnamese: `${r.vietnamese} (${r.meaning})`,
        strokes: r.strokes
      }));
    }

    // Custom items from user input
    const cleanChars = customText
      .split(/[,，\s\n、]+/)
      .map(w => w.trim())
      .filter(w => w.length > 0);

    return cleanChars.map((word, idx) => {
      // Look up if in extended vocabulary for pinyin and vietnamese
      let pinyin = '';
      let vietnamese = '';

      const found = EXTENDED_HSK_VOCABULARY.find(
        v => v.simplified === word || v.traditional === word
      );
      if (found) {
        pinyin = found.pinyin;
        vietnamese = found.vietnamese;
      }

      return {
        id: `custom-${idx}`,
        char: word,
        pinyin: pinyin || '',
        zhuyin: pinyin ? syllableToZhuyin(pinyin.split(' ')[0] || pinyin) : '',
        vietnamese: vietnamese || ''
      };
    });
  }, [sourceType, selectedHskLevel, selectedTocflBand, customText, scriptMode]);

  // Color mappings
  const colorMap = {
    red: {
      border: '#e11d48',
      dashed: '#fda4af',
      accent: '#be123c',
      label: 'Đỏ truyền thống'
    },
    gray: {
      border: '#57534e',
      dashed: '#d6d3d1',
      accent: '#292524',
      label: 'Xám tiết kiệm mực'
    },
    green: {
      border: '#059669',
      dashed: '#a7f3d0',
      accent: '#047857',
      label: 'Xanh ngọc bích'
    }
  };

  const currentColor = colorMap[gridColor];

  // Trigger browser print
  const handlePrint = () => {
    window.print();
  };

  // Download standalone HTML file for printing offline
  const handleDownloadHtml = () => {
    const printContent = document.getElementById('printable-practice-sheet')?.innerHTML || '';
    const fullHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>${sheetTitle}</title>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700&family=Inter:wght@400;600&display=swap" rel="stylesheet">
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm;
    }
    body {
      font-family: 'Inter', system-ui, sans-serif;
      margin: 0;
      padding: 10mm;
      color: #1c1917;
      background: #fff;
    }
    .print-sheet {
      max-width: 100%;
      margin: 0 auto;
    }
    .page-break {
      page-break-after: always;
    }
    .char-row {
      page-break-inside: avoid;
      break-inside: avoid;
    }
    ${document.querySelector('style')?.innerHTML || ''}
  </style>
</head>
<body>
  <div class="print-sheet">
    ${printContent}
  </div>
  <script>
    window.onload = function() { window.print(); }
  </script>
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tap-viet-chu-han-${Date.now()}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-20 animate-fade-in font-sans">
      {/* Interactive Controls & Setup (Hidden during actual print) */}
      <div className="print:hidden space-y-6">
        {/* Top Header Card */}
        <div className="bg-gradient-to-r from-red-900 via-rose-800 to-red-950 p-6 rounded-2xl text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {onBack && (
                <button
                  onClick={onBack}
                  className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                  title="Quay lại"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                </button>
              )}
              <span className="text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded">
                Công cụ Luyện Chữ
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif">
              Tạo Vở Luyện Viết Chữ Hán (In Ấn & PDF)
            </h2>
            <p className="text-stone-200 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
              Tạo các trang tập viết chuẩn theo ô Mễ tự cách (米字格) hoặc Điền tự cách (田字格). Định dạng hoàn hảo cho khổ giấy A4, có nét đồ mờ và thông tin phiên âm Pinyin, Chú âm.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 items-center">
            <button
              onClick={handlePrint}
              className="px-5 py-3 bg-white text-china-red rounded-xl font-bold text-sm hover:bg-stone-100 transition-all shadow-md flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              <span>In ngay / Lưu PDF</span>
            </button>

            <button
              onClick={handleDownloadHtml}
              className="px-4 py-3 bg-red-950/80 hover:bg-red-950 text-white rounded-xl font-medium text-xs sm:text-sm transition-all border border-white/20 flex items-center gap-2"
              title="Tải file HTML tự in ấn"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Tải file in (.html)</span>
            </button>
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-5">
          {/* Source Selector */}
          <div>
            <label className="text-xs font-bold text-stone-700 block mb-2">
              1. Chọn nguồn từ vựng cần luyện viết
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSourceType('hsk')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  sourceType === 'hsk'
                    ? 'bg-china-red text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                Theo cấp độ HSK (1-6)
              </button>
              <button
                onClick={() => setSourceType('tocfl')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  sourceType === 'tocfl'
                    ? 'bg-china-red text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                Theo Band TOCFL Phồn thể (A1-C)
              </button>
              <button
                onClick={() => setSourceType('radicals')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  sourceType === 'radicals'
                    ? 'bg-china-red text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                214 Bộ thủ Hán tự
              </button>
              <button
                onClick={() => setSourceType('custom')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  sourceType === 'custom'
                    ? 'bg-china-red text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                Nhập danh sách tùy chỉnh
              </button>
            </div>
          </div>

          {/* Sub-selectors depending on source */}
          {sourceType === 'hsk' && (
            <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold text-stone-700">Chọn cấp độ:</span>
              {[1, 2, 3, 4, 5, 6].map(lvl => (
                <button
                  key={lvl}
                  onClick={() => setSelectedHskLevel(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedHskLevel === lvl
                      ? 'bg-china-red text-white shadow-sm'
                      : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  HSK {lvl}
                </button>
              ))}
            </div>
          )}

          {sourceType === 'tocfl' && (
            <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold text-stone-700">Chọn Band TOCFL Phồn thể:</span>
              {TOCFL_BANDS_INFO.map(info => (
                <button
                  key={info.band}
                  onClick={() => setSelectedTocflBand(info.band)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    selectedTocflBand === info.band
                      ? 'bg-china-red text-white shadow-sm'
                      : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  <span>Band {info.code}</span>
                  <span className="font-serif opacity-80">({info.zhName})</span>
                </button>
              ))}
            </div>
          )}

          {sourceType === 'custom' && (
            <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-3">
              <label className="text-xs font-bold text-stone-700 block">
                Nhập các chữ Hán (ngăn cách bằng dấu phẩy, khoảng trắng hoặc xuống dòng):
              </label>
              <textarea
                rows={3}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="VD: 你好, 谢谢, 再见, 我爱你, 学习..."
                className="w-full p-3 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-china-red/30 focus:border-china-red font-serif"
              />
              <div className="flex flex-wrap gap-1.5 items-center">
                <span className="text-[11px] text-stone-400 font-medium">Chọn nhanh chủ đề mẫu:</span>
                {PRESET_TOPICS.map(topic => (
                  <button
                    key={topic.title}
                    onClick={() => setCustomText(topic.words)}
                    className="px-2 py-0.5 bg-white border border-stone-200 text-stone-600 rounded text-[11px] hover:text-china-red hover:border-china-red transition-colors"
                  >
                    {topic.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Grid Layout & Style Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-stone-100 pt-4">
            {/* Grid Style */}
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-1.5">
                Kiểu ô lưới
              </label>
              <select
                value={gridStyle}
                onChange={(e) => setGridStyle(e.target.value as GridStyle)}
                className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-china-red/30 focus:outline-none"
              >
                <option value="mige">Ô Mễ tự cách (米字格 - Chuẩn nét)</option>
                <option value="tianzige">Ô Điền tự cách (田字格 - Chữ thập)</option>
                <option value="jiugong">Ô Cửu cung cách (九宫格 - 9 ô)</option>
                <option value="plain">Ô vuông trơn (方格)</option>
              </select>
            </div>

            {/* Grid Color */}
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-1.5">
                Màu đường kẻ lưới
              </label>
              <div className="flex gap-2">
                {[
                  { id: 'red', label: 'Đỏ son', bg: 'bg-rose-500' },
                  { id: 'gray', label: 'Xám', bg: 'bg-stone-500' },
                  { id: 'green', label: 'Xanh ngọc', bg: 'bg-emerald-600' }
                ].map(c => (
                  <button
                    key={c.id}
                    onClick={() => setGridColor(c.id as GridColor)}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium border flex items-center justify-center gap-1.5 transition-all ${
                      gridColor === c.id
                        ? 'border-stone-800 bg-stone-100 font-bold'
                        : 'border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full ${c.bg}`}></span>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Trace count */}
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-1.5">
                Số ô đồ nét mờ
              </label>
              <select
                value={traceBoxesCount}
                onChange={(e) => setTraceBoxesCount(Number(e.target.value))}
                className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-china-red/30 focus:outline-none"
              >
                <option value={0}>Không đồ nét (Ô trống ngay)</option>
                <option value={1}>1 ô nét mờ</option>
                <option value={2}>2 ô nét mờ (Khuyên dùng)</option>
                <option value={3}>3 ô nét mờ</option>
              </select>
            </div>

            {/* Boxes per row */}
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-1.5">
                Số ô mỗi dòng
              </label>
              <select
                value={boxesPerRow}
                onChange={(e) => setBoxesPerRow(Number(e.target.value))}
                className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-china-red/30 focus:outline-none"
              >
                <option value={8}>8 ô (Ô to, dễ viết)</option>
                <option value={10}>10 ô (Tiêu chuẩn A4)</option>
                <option value={12}>12 ô (Nhiều ô luyện tập)</option>
              </select>
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-stone-700 border-t border-stone-100 pt-3">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showPinyin}
                onChange={(e) => setShowPinyin(e.target.checked)}
                className="rounded text-china-red focus:ring-china-red"
              />
              <span>Hiển thị Pinyin</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showZhuyin}
                onChange={(e) => setShowZhuyin(e.target.checked)}
                className="rounded text-china-red focus:ring-china-red"
              />
              <span>Hiển thị Chú âm (Zhuyin)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showVietnamese}
                onChange={(e) => setShowVietnamese(e.target.checked)}
                className="rounded text-china-red focus:ring-china-red"
              />
              <span>Hiển thị nghĩa Tiếng Việt</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={studentNameField}
                onChange={(e) => setStudentNameField(e.target.checked)}
                className="rounded text-china-red focus:ring-china-red"
              />
              <span>Khung Tên học viên & Ngày tháng</span>
            </label>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* PRINTABLE PREVIEW & PRINT TARGET AREA */}
      {/* ============================================================== */}
      <div className="bg-stone-200/60 p-4 sm:p-8 rounded-2xl flex justify-center print:p-0 print:bg-white print:rounded-none">
        <div
          id="printable-practice-sheet"
          className="bg-white shadow-xl rounded-xl print:rounded-none print:shadow-none p-6 sm:p-10 w-full max-w-[210mm] min-h-[297mm] text-stone-900 mx-auto"
          style={{
            fontFamily: "'Noto Serif SC', 'Inter', serif"
          }}
        >
          {/* Header of Worksheet */}
          <div className="border-b-2 pb-4 mb-6" style={{ borderColor: currentColor.border }}>
            <div className="flex justify-between items-start">
              <div>
                <h1
                  className="text-xl sm:text-2xl font-bold font-serif uppercase tracking-wider"
                  style={{ color: currentColor.accent }}
                >
                  {sheetTitle}
                </h1>
                <p className="text-xs text-stone-500 font-sans mt-0.5">
                  Tập viết Hán tự • Chữ mẫu, Nét đồ mờ & Lưới luyện nét bút thuận
                </p>
              </div>
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center font-serif text-white font-bold text-xl shadow-sm"
                style={{ backgroundColor: currentColor.accent }}
              >
                字
              </div>
            </div>

            {/* Student info fields */}
            {studentNameField && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-stone-600 mt-4 font-sans border-t border-dashed border-stone-200 pt-2.5">
                <div>Họ và tên: .................................</div>
                <div>Lớp: .......................................</div>
                <div>Ngày: ..... / ..... / 2026</div>
                <div>Điểm số: ......... / 10</div>
              </div>
            )}
          </div>

          {/* Rows of Characters */}
          <div className="space-y-5">
            {sheetItems.map((item, itemIdx) => {
              // Breakdown characters if multi-character word (e.g. 学习 -> 2 rows or cell for each)
              const chars = Array.from(item.char);

              return (
                <div key={item.id || itemIdx} className="char-row page-break-inside-avoid space-y-1.5">
                  {/* Word Info Header on top of grid row */}
                  <div className="flex flex-wrap items-baseline justify-between text-xs font-sans text-stone-700 px-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-base font-serif" style={{ color: currentColor.accent }}>
                        {item.char}
                      </span>
                      {showPinyin && item.pinyin && (
                        <span className="font-mono font-bold text-stone-800">
                          [{item.pinyin}]
                        </span>
                      )}
                      {showZhuyin && item.zhuyin && (
                        <span className="text-amber-800 font-serif font-bold">
                          ({item.zhuyin})
                        </span>
                      )}
                    </div>
                    {showVietnamese && item.vietnamese && (
                      <span className="text-stone-500 text-xs italic">
                        {item.vietnamese}
                      </span>
                    )}
                  </div>

                  {/* Render row for each character in word */}
                  {chars.map((singleChar, cIdx) => (
                    <div
                      key={cIdx}
                      className="flex border rounded-sm overflow-hidden"
                      style={{ borderColor: currentColor.border }}
                    >
                      {Array.from({ length: boxesPerRow }).map((_, boxIdx) => {
                        const isMainSample = boxIdx === 0;
                        const isTraceBox = boxIdx > 0 && boxIdx <= traceBoxesCount;

                        return (
                          <div
                            key={boxIdx}
                            className="relative aspect-square flex-1 flex items-center justify-center border-r last:border-r-0 select-none overflow-hidden"
                            style={{
                              borderColor: currentColor.border,
                              minWidth: '24px'
                            }}
                          >
                            {/* Inner Grid Lines (Mige / Tianzige / Jiugong) */}
                            {gridStyle === 'mige' && (
                              <svg
                                className="absolute inset-0 w-full h-full pointer-events-none"
                                viewBox="0 0 100 100"
                                preserveAspectRatio="none"
                              >
                                {/* Diagonal lines */}
                                <line x1="0" y1="0" x2="100" y2="100" stroke={currentColor.dashed} strokeWidth="0.8" strokeDasharray="2,2" />
                                <line x1="100" y1="0" x2="0" y2="100" stroke={currentColor.dashed} strokeWidth="0.8" strokeDasharray="2,2" />
                                {/* Cross lines */}
                                <line x1="50" y1="0" x2="50" y2="100" stroke={currentColor.dashed} strokeWidth="1" strokeDasharray="3,2" />
                                <line x1="0" y1="50" x2="100" y2="50" stroke={currentColor.dashed} strokeWidth="1" strokeDasharray="3,2" />
                              </svg>
                            )}

                            {gridStyle === 'tianzige' && (
                              <svg
                                className="absolute inset-0 w-full h-full pointer-events-none"
                                viewBox="0 0 100 100"
                                preserveAspectRatio="none"
                              >
                                <line x1="50" y1="0" x2="50" y2="100" stroke={currentColor.dashed} strokeWidth="1" strokeDasharray="3,2" />
                                <line x1="0" y1="50" x2="100" y2="50" stroke={currentColor.dashed} strokeWidth="1" strokeDasharray="3,2" />
                              </svg>
                            )}

                            {gridStyle === 'jiugong' && (
                              <svg
                                className="absolute inset-0 w-full h-full pointer-events-none"
                                viewBox="0 0 100 100"
                                preserveAspectRatio="none"
                              >
                                <line x1="33.3" y1="0" x2="33.3" y2="100" stroke={currentColor.dashed} strokeWidth="0.8" strokeDasharray="2,2" />
                                <line x1="66.6" y1="0" x2="66.6" y2="100" stroke={currentColor.dashed} strokeWidth="0.8" strokeDasharray="2,2" />
                                <line x1="0" y1="33.3" x2="100" y2="33.3" stroke={currentColor.dashed} strokeWidth="0.8" strokeDasharray="2,2" />
                                <line x1="0" y1="66.6" x2="100" y2="66.6" stroke={currentColor.dashed} strokeWidth="0.8" strokeDasharray="2,2" />
                              </svg>
                            )}

                            {/* Character inside box */}
                            {isMainSample && (
                              <span
                                className="relative z-10 font-serif font-bold text-2xl sm:text-3xl leading-none"
                                style={{ color: currentColor.accent }}
                              >
                                {singleChar}
                              </span>
                            )}

                            {isTraceBox && (
                              <span
                                className="relative z-10 font-serif font-bold text-2xl sm:text-3xl leading-none"
                                style={{ color: '#d1d5db' }} // Faint gray for tracing over
                              >
                                {singleChar}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Footer of Worksheet */}
          <div className="mt-8 pt-4 border-t border-stone-200 text-center text-[10px] text-stone-400 font-sans flex justify-between items-center">
            <span>Hán Ngữ Thông Minh • Phiên bản in ấn & tập viết tiêu chuẩn</span>
            <span>Khổ giấy A4 • Luyện viết chữ đẹp mỗi ngày</span>
          </div>
        </div>
      </div>
    </div>
  );
};
