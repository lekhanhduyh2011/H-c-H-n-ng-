import React, { useState } from 'react';
import { AppMode } from './types';
import { HSKStudy } from './components/HSKStudy';
import { Translator } from './components/Translator';
import { Handbook } from './components/Handbook';
import { ChatBot } from './components/ChatBot';
import { WritingSheetGenerator } from './components/WritingSheetGenerator';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.LEARN);
  const [scriptMode, setScriptMode] = useState<'simplified' | 'traditional'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('hsk_script_mode');
      return (saved as 'simplified' | 'traditional') || 'simplified';
    }
    return 'simplified';
  });

  const handleScriptModeChange = (newMode: 'simplified' | 'traditional') => {
    setScriptMode(newMode);
    localStorage.setItem('hsk_script_mode', newMode);
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] font-sans flex flex-col print:bg-white">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-stone-200 print:hidden">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setMode(AppMode.LEARN)}>
            <div className="w-8 h-8 bg-china-red rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm">
              漢
            </div>
            <h1 className="font-bold text-base sm:text-lg text-stone-800 tracking-tight">
              Hán Ngữ <span className="text-china-red">Thông Minh</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Quick action to open Writing Sheet Generator */}
            <button
              onClick={() => setMode(AppMode.WRITING_SHEET)}
              className={`px-3 py-1.5 text-xs rounded-lg font-bold transition-all flex items-center gap-1.5 border ${
                mode === AppMode.WRITING_SHEET
                  ? 'bg-china-red text-white border-china-red shadow-sm'
                  : 'bg-rose-50 text-china-red border-red-200 hover:bg-rose-100'
              }`}
              title="Tạo file và in vở luyện viết chữ Hán"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              <span className="hidden sm:inline">In vở tập viết</span>
            </button>

            <div className="flex bg-stone-100 p-0.5 rounded-lg border border-stone-200 shadow-inner">
              <button
                onClick={() => handleScriptModeChange('simplified')}
                className={`px-2.5 sm:px-3 py-1 text-xs rounded-md font-bold transition-all ${
                  scriptMode === 'simplified'
                    ? 'bg-white text-china-red shadow-sm'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                Giản thể
              </button>
              <button
                onClick={() => handleScriptModeChange('traditional')}
                className={`px-2.5 sm:px-3 py-1 text-xs rounded-md font-bold transition-all ${
                  scriptMode === 'traditional'
                    ? 'bg-white text-china-red shadow-sm'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                Phồn thể
              </button>
            </div>
            
            <div className="text-[10px] font-bold bg-amber-500/10 text-amber-600 px-1.5 py-0.5 rounded uppercase tracking-wider hidden md:block">
              v2.2
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto print:max-w-none print:m-0 print:p-0">
        {mode === AppMode.LEARN && <HSKStudy scriptMode={scriptMode} onScriptModeChange={handleScriptModeChange} />}
        {mode === AppMode.HANDBOOK && <Handbook scriptMode={scriptMode} />}
        {mode === AppMode.WRITING_SHEET && <WritingSheetGenerator scriptMode={scriptMode} onBack={() => setMode(AppMode.LEARN)} />}
        {mode === AppMode.TRANSLATE && <Translator scriptMode={scriptMode} />}
        {mode === AppMode.CHAT && <ChatBot scriptMode={scriptMode} />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-stone-200 pb-safe z-20 print:hidden shadow-sm">
        <div className="max-w-3xl mx-auto flex justify-around items-center h-16 px-1">
          <button
            onClick={() => setMode(AppMode.LEARN)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
              mode === AppMode.LEARN ? 'text-china-red' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span className="text-[10px] font-medium">Học tập</span>
          </button>

          <button
            onClick={() => setMode(AppMode.HANDBOOK)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
              mode === AppMode.HANDBOOK ? 'text-china-red' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span className="text-[10px] font-medium">Sổ tay</span>
          </button>

          <button
            onClick={() => setMode(AppMode.WRITING_SHEET)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
              mode === AppMode.WRITING_SHEET ? 'text-china-red font-bold' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span className="text-[10px] font-medium">In tập viết</span>
          </button>

          <button
            onClick={() => setMode(AppMode.TRANSLATE)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
              mode === AppMode.TRANSLATE ? 'text-china-red' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
            </svg>
            <span className="text-[10px] font-medium">Phiên dịch</span>
          </button>

          <button
            onClick={() => setMode(AppMode.CHAT)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
              mode === AppMode.CHAT ? 'text-china-red' : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <span className="text-[10px] font-medium">Chat AI</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;