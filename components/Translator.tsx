import React, { useState, useRef } from 'react';
import { translateText } from '../services/geminiService';
import { TranslationResponse } from '../types';

type InputMode = 'TEXT' | 'CAMERA' | 'DRAW';

interface TranslatorProps {
  scriptMode: 'simplified' | 'traditional';
}

export const Translator: React.FC<TranslatorProps> = ({ scriptMode }) => {
  const [mode, setMode] = useState<InputMode>('TEXT');
  const [inputText, setInputText] = useState('');
  const [imageData, setImageData] = useState<string | null>(null);
  const [result, setResult] = useState<TranslationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Canvas refs for drawing
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Text input handler
  const handleTranslate = async () => {
    if (mode === 'TEXT' && !inputText.trim()) return;
    if ((mode === 'CAMERA' || mode === 'DRAW') && !imageData) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const textToUse = mode === 'TEXT' ? inputText : '';
      const imageToUse = (mode === 'CAMERA' || mode === 'DRAW') ? imageData : undefined;
      
      const data = await translateText(textToUse, imageToUse);
      setResult(data);
    } catch (err) {
      setError("Có lỗi xảy ra. Vui lòng kiểm tra kết nối hoặc thử lại.");
    } finally {
      setLoading(false);
    }
  };

  // Camera handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageData(reader.result as string);
        setResult(null); // Reset previous result
      };
      reader.readAsDataURL(file);
    }
  };

  // Drawing handlers
  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : (e as React.MouseEvent).clientY - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#2c2c2c';
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Prevent scrolling when drawing on touch devices
    if ('touches' in e) {
        // e.preventDefault(); // Commented out to avoid passive listener warning, handled via touch-action css
    }

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : (e as React.MouseEvent).clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (canvasRef.current) {
        setImageData(canvasRef.current.toDataURL('image/png'));
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Fill white background for better AI recognition
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    setImageData(null);
    setResult(null);
  };

  // Initialize canvas background
  React.useEffect(() => {
      if (mode === 'DRAW' && canvasRef.current) {
          clearCanvas();
      }
  }, [mode]);

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6 animate-fade-in pb-20">
      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6">
        <h2 className="text-xl font-bold text-stone-800 mb-4 flex items-center justify-between">
          <div className="flex items-center">
             <svg className="w-6 h-6 mr-2 text-china-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
             </svg>
             Phiên dịch AI
          </div>
        </h2>

        {/* Input Mode Tabs */}
        <div className="flex space-x-2 mb-4 bg-stone-100 p-1 rounded-xl">
            <button 
                onClick={() => setMode('TEXT')}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'TEXT' ? 'bg-white text-china-red shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
            >
                Văn bản
            </button>
            <button 
                onClick={() => setMode('CAMERA')}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'CAMERA' ? 'bg-white text-china-red shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
            >
                Camera
            </button>
            <button 
                onClick={() => setMode('DRAW')}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'DRAW' ? 'bg-white text-china-red shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
            >
                Viết tay
            </button>
        </div>
        
        <div className="space-y-4">
          {mode === 'TEXT' && (
             <div>
                <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Nhập tiếng Việt hoặc tiếng Trung..."
                className="w-full h-32 p-4 rounded-xl border border-stone-200 bg-stone-50 focus:ring-2 focus:ring-china-red/50 focus:border-china-red outline-none resize-none text-stone-800"
                />
            </div>
          )}

          {mode === 'CAMERA' && (
              <div className="border-2 border-dashed border-stone-300 rounded-xl p-8 text-center bg-stone-50 hover:bg-stone-100 transition-colors relative">
                  <input 
                    type="file" 
                    accept="image/*" 
                    capture="environment"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  {imageData ? (
                      <div className="relative h-48 w-full flex items-center justify-center">
                          <img src={imageData} alt="Preview" className="max-h-full max-w-full rounded-lg shadow-sm" />
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center text-white text-xs opacity-0 hover:opacity-100 transition-opacity rounded-lg">Thay đổi ảnh</div>
                      </div>
                  ) : (
                      <div className="flex flex-col items-center text-stone-500">
                          <svg className="w-10 h-10 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                          <span className="font-medium">Chụp ảnh hoặc chọn từ thư viện</span>
                          <span className="text-xs mt-1">Hỗ trợ nhận dạng chữ trong ảnh</span>
                      </div>
                  )}
              </div>
          )}

          {mode === 'DRAW' && (
              <div className="relative">
                  <canvas
                    ref={canvasRef}
                    width={320}
                    height={320}
                    className="w-full h-64 bg-white border border-stone-300 rounded-xl cursor-crosshair touch-none shadow-inner"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                  />
                  <div className="absolute top-2 right-2">
                      <button onClick={clearCanvas} className="p-2 bg-stone-100 rounded-full hover:bg-stone-200 text-stone-500">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                  </div>
                  <p className="text-xs text-center text-stone-400 mt-2">Vẽ chữ Hán vào khung trên</p>
              </div>
          )}

          <button
            onClick={handleTranslate}
            disabled={loading || (mode === 'TEXT' && !inputText) || ((mode === 'CAMERA' || mode === 'DRAW') && !imageData)}
            className={`w-full py-3 px-6 rounded-xl font-semibold text-white transition-all transform active:scale-95 ${
              loading || (mode === 'TEXT' && !inputText) || ((mode === 'CAMERA' || mode === 'DRAW') && !imageData)
                ? 'bg-stone-300 cursor-not-allowed' 
                : 'bg-china-red hover:bg-red-700 shadow-lg shadow-red-200'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Đang xử lý...
              </span>
            ) : (
              'Dịch ngay'
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm text-center">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden mb-8">
          <div className="bg-stone-50 px-6 py-3 border-b border-stone-100 flex justify-between items-center">
             <span className="text-sm font-semibold text-stone-500 uppercase tracking-wider">Kết quả</span>
             <button 
                onClick={() => {navigator.clipboard.writeText(`${result.simplified}\n${result.pinyin}`)}}
                className="text-stone-400 hover:text-china-red transition-colors"
                title="Sao chép"
             >
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
             </button>
          </div>
          
          <div className="p-6 grid gap-6 md:grid-cols-2">
            
            {/* Main Characters */}
            <div className="space-y-4">
              {scriptMode === 'traditional' ? (
                <>
                  <div className="bg-red-50/50 p-4 rounded-xl border border-red-100 shadow-sm">
                    <span className="block text-xs text-red-500 mb-1 font-bold">Phồn thể</span>
                    <p className="text-3xl font-serif text-stone-800">{result.traditional}</p>
                  </div>
                  <div className="bg-stone-50 p-4 rounded-xl border border-stone-100">
                    <span className="block text-xs text-stone-400 mb-1 font-medium">Giản thể</span>
                    <p className="text-2xl font-serif text-stone-600">{result.simplified}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-red-50/50 p-4 rounded-xl border border-red-100 shadow-sm">
                    <span className="block text-xs text-red-500 mb-1 font-bold">Giản thể</span>
                    <p className="text-3xl font-serif text-stone-800">{result.simplified}</p>
                  </div>
                  <div className="bg-stone-50 p-4 rounded-xl border border-stone-100">
                    <span className="block text-xs text-stone-400 mb-1 font-medium">Phồn thể</span>
                    <p className="text-2xl font-serif text-stone-600">{result.traditional}</p>
                  </div>
                </>
              )}
            </div>

            {/* Details */}
            <div className="space-y-4 flex flex-col justify-center">
              <div>
                <span className="block text-xs text-stone-400 mb-1">Pinyin</span>
                <p className="text-lg font-medium text-china-red">{result.pinyin}</p>
              </div>
              
              <div className="border-t border-stone-100 pt-4">
                <span className="block text-xs text-stone-400 mb-1">Nghĩa tiếng Việt</span>
                <p className="text-lg text-stone-800">{result.vietnamese}</p>
              </div>

              {result.notes && (
                <div className="bg-amber-50 p-3 rounded-lg border border-amber-100 text-sm text-amber-900 mt-2">
                  <span className="font-bold mr-1">Ghi chú:</span> {result.notes}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};