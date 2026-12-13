import { GoogleGenAI, Type, Schema } from "@google/genai";
import { TranslationResponse, ExampleSentence, QuizQuestion } from "../types";

// Server-side initialization of GoogleGenAI
const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || "";
const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const modelName = "gemini-4-hydrogen";
const fallbackModelName = "gemini-3.5-flash-lite";

const callGeminiWithRetry = async (
  options: { model: string; contents: any; config?: any },
  maxRetries = 2,
  delayMs = 1000
): Promise<any> => {
  let attempt = 0;
  while (attempt <= maxRetries) {
    try {
      const response = await ai.models.generateContent(options);
      if (options.model !== modelName) {
        console.log(`[Gemini API] Successfully generated content using fallback model: ${options.model}`);
      }
      return response;
    } catch (error: any) {
      const errorStr = String(error?.message || error).toLowerCase();
      const is404 = error.status === 404 || errorStr.includes("404") || errorStr.includes("not_found") || errorStr.includes("no longer available");
      const is503 = errorStr.includes("503") || error.status === 503 || errorStr.includes("unavailable") || errorStr.includes("demand") || errorStr.includes("overburdened");

      if (is503 && attempt < maxRetries) {
        attempt++;
        console.log(`[Gemini API] Got 503 or Unavailable. Retrying attempt ${attempt}/${maxRetries} in ${delayMs}ms...`);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        delayMs *= 2.5;
        continue;
      }

      if ((is503 || is404) && options.model !== fallbackModelName) {
        console.log(`[Gemini API] "${options.model}" unavailable. Falling back to "${fallbackModelName}"...`);
        const response = await ai.models.generateContent({
          ...options,
          model: fallbackModelName
        });
        console.log(`[Gemini API] Successfully generated content using fallback model: ${fallbackModelName}`);
        return response;
      }
      throw error;
    }
  }
};

// Schema for Translation
const translationSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    simplified: { type: Type.STRING, description: "Text in Simplified Chinese" },
    traditional: { type: Type.STRING, description: "Text in Traditional Chinese" },
    pinyin: { type: Type.STRING, description: "Pinyin with tone marks" },
    vietnamese: { type: Type.STRING, description: "Vietnamese translation" },
    notes: { type: Type.STRING, description: "Short grammatical or cultural notes explaining the translation (in Vietnamese)" },
  },
  required: ["simplified", "traditional", "pinyin", "vietnamese", "notes"],
};

// Schema for Example Sentence
const exampleSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    simplified: { type: Type.STRING },
    traditional: { type: Type.STRING },
    pinyin: { type: Type.STRING },
    vietnamese: { type: Type.STRING },
  },
  required: ["simplified", "traditional", "pinyin", "vietnamese"],
};

// Schema for Etymology/Decomposition analysis
const etymologySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    character: { type: Type.STRING, description: "The single character or word analyzed" },
    pinyin: { type: Type.STRING, description: "Pinyin with tones" },
    sinoVietnamese: { type: Type.STRING, description: "Sino-Vietnamese sound (Hán Việt)" },
    components: {
      type: Type.ARRAY,
      description: "List of radicals or component characters",
      items: {
        type: Type.OBJECT,
        properties: {
          component: { type: Type.STRING, description: "The visual component or radical" },
          pinyin: { type: Type.STRING, description: "Pinyin of component" },
          meaning: { type: Type.STRING, description: "Meaning of component in Vietnamese" }
        },
        required: ["component", "meaning"]
      }
    },
    etymologyStory: { type: Type.STRING, description: "Decomposition analysis / mnemonics / story of the character in Vietnamese (Chiết tự)" },
    writingMnemonic: { type: Type.STRING, description: "Writing mnemonics or stroke sequence tips in Vietnamese" }
  },
  required: ["character", "pinyin", "sinoVietnamese", "components", "etymologyStory"],
};

// Schema for structured Quiz Questions list
const quizListSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      description: "List of exactly 4-5 practice quiz questions based on the vocabulary or grammar provided.",
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING, description: "Unique string ID like ai-q1, ai-q2" },
          type: { type: Type.STRING, description: "Question type: 'choice' (multiple choice), 'blank' (fill in blank), or 'reorder' (sentence order re-arrangement)" },
          question: { type: Type.STRING, description: "The quiz question in Vietnamese, introducing what to do." },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Exactly 4 options. Required if type is 'choice', but should be set for 'blank' too as hints, empty for 'reorder'."
          },
          answer: { type: Type.STRING, description: "Correct answer" },
          sentenceParts: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of words/phrases to rearrange if type is 'reorder'."
          },
          explanation: { type: Type.STRING, description: "Encouraging explanation explaining the grammar/vocab rule in Vietnamese." }
        },
        required: ["id", "type", "question", "answer", "explanation"]
      }
    }
  },
  required: ["questions"]
};

export const translateTextServer = async (text: string, imageBase64?: string): Promise<TranslationResponse> => {
  if (!text.trim() && !imageBase64) throw new Error("Input is empty");

  const promptText = `Translate the content. 
  - If input is Vietnamese, translate to Chinese (Simplified & Traditional).
  - If input is Chinese (text or handwritten image), translate to Vietnamese.
  - Return accurate Pinyin.
  - Provide a short note explaining key words or grammar.
  ${text ? `Input Text: "${text}"` : 'Input is an image.'}`;

  const parts: any[] = [{ text: promptText }];
  
  if (imageBase64) {
    const base64Data = imageBase64.split(',')[1] || imageBase64;
    parts.push({
      inlineData: {
        mimeType: "image/png",
        data: base64Data
      }
    });
  }

  try {
    const response = await callGeminiWithRetry({
      model: modelName,
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: translationSchema,
        systemInstruction: "You are an expert Vietnamese-Chinese translator assistant. Can read handwriting and standard text.",
      },
    });

    const result = JSON.parse(response.text || "{}");
    return result as TranslationResponse;
  } catch (error) {
    console.error("Translation error:", error);
    throw error;
  }
};

export const generateExampleServer = async (word: string): Promise<ExampleSentence> => {
  const prompt = `Create a simple example sentence using the Chinese word: "${word}". 
  Return the sentence in Simplified, Traditional, Pinyin, and its Vietnamese meaning.`;

  try {
    const response = await callGeminiWithRetry({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: exampleSchema,
      },
    });

    const result = JSON.parse(response.text || "{}");
    return result as ExampleSentence;
  } catch (error) {
    console.error("Example generation error:", error);
    throw error;
  }
};

export const generateAIQuizServer = async (
  vocab: { simplified: string; traditional?: string; vietnamese: string; pinyin: string }[],
  grammarPoints: { title: string; structure: string; explanation: string }[],
  hskLevel: number,
  difficulty: string,
  scriptMode: 'simplified' | 'traditional' = 'simplified'
): Promise<QuizQuestion[]> => {
  const isTrad = scriptMode === 'traditional';
  const scriptText = isTrad ? "CHỮ HÁN PHỒN THỂ (繁體字)" : "CHỮ HÁN GIẢN THỂ (简体字)";
  const vocabList = vocab.map(v => `${isTrad && v.traditional ? v.traditional : v.simplified} (${v.pinyin} - ${v.vietnamese})`).join(", ");
  const grammarList = grammarPoints.map(g => `${g.title}: ${g.structure} (${g.explanation})`).join(" | ");
  
  const prompt = `Bạn là chuyên gia giáo dục Hán Ngữ HSK${hskLevel}. Hãy thiết kế đề trắc nghiệm ôn tập trình độ ${difficulty} cho bài học.
  QUY ĐỊNH BẮT BUỘC VỀ CHỮ VIẾT: Toàn bộ chữ Hán xuất hiện trong đề thi (trong câu hỏi, các lựa chọn options, đáp án answer, ngữ cảnh và sentenceParts) BẮT BUỘC phải dùng ${scriptText}! ${isTrad ? 'Tuyệt đối KHÔNG sử dụng chữ Giản thể (简体字), chỉ dùng chữ Phồn thể chuẩn (繁體字).' : 'Dùng chữ Giản thể chuẩn.'}
  
  Từ vựng của bài học: [ ${vocabList} ]
  Ngữ pháp của bài học: [ ${grammarList} ]
  
  Yêu cầu tạo ra đúng 4 câu hỏi phong phú gồm:
  1. Trắc nghiệm chọn đáp án đúng (type: 'choice') liên quan đến từ vựng hoặc ngữ pháp.
  2. Điền cụm từ vào chỗ trống phù hợp (type: 'blank') kiểm tra khả năng áp dụng cấu trúc.
  3. Sắp xếp các thành tố của câu để tạo thành câu hoàn chỉnh đúng trật tự ngữ pháp tiếng Trung (type: 'reorder'). Hãy đặt các từ cần sắp xếp vào trường 'sentenceParts'.
  4. Một câu hỏi phản xạ chọn pinyin hoặc nghĩa tiếng Việt tương ứng (type: 'choice').
  
  Đảm bảo phản hồi tuân thủ hoàn toàn định dạng Schema JSON được cung cấp. Tất cả câu hỏi bằng Tiếng Việt, chữ Hán thể hiện đúng ${scriptText}.`;

  try {
    const response = await callGeminiWithRetry({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: quizListSchema,
        systemInstruction: `Bạn là một giảng viên tiếng Trung chuyên nghiệp. Bạn chế tạo đề thi tiếng Trung cực kỳ chính xác cho phân loại HSK bằng ${scriptText}.`,
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return (parsed.questions || []) as QuizQuestion[];
  } catch (error) {
    console.error("Error generating AI quiz:", error);
    throw error;
  }
};

export const explainGrammarWithAIServer = async (
  title: string,
  structure: string,
  explanation: string,
  wordList: string[]
): Promise<string> => {
  const prompt = `Hãy giải thích chuyên sâu ngữ pháp tiếng Trung của bài này:
  - Tên ngữ pháp: ${title}
  - Cấu trúc: ${structure}
  - Mô tả gốc: ${explanation}
  - Các chữ liên quan: ${wordList.join(", ")}
  
  Hãy viết một bài phân tích sâu gồm 3 phần rõ rệt bằng Markdown:
  1. **Bản chất ngữ pháp**: Làm rõ ý nghĩa, cách định vị các thành phần câu (S + V + O) và một số lỗi sai thông thường người Việt hay mắc (ví dụ đặt trạng ngữ thời gian sai chỗ).
  2. **Bối cảnh hội thoại cụ thể**: Tạo một đoạn hội thoại ngắn 2 câu (kèm Hán tự, Pinyin, Việt dịch) ứng dụng trực tiếp mẫu câu ngữ pháp trên.
  3. **Mẹo vàng ghi nhớ cấu trúc**.`;

  try {
    const response = await callGeminiWithRetry({
      model: modelName,
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("Error explaining grammar with AI:", error);
    throw error;
  }
};

export const generateChatMessageServer = async (history: any[]): Promise<string> => {
  try {
    const systemInstruction = "Bạn là một trợ lý AI học tiếng Trung nhiệt tình. Hãy giúp người dùng luyện tập hội thoại, sửa lỗi ngữ pháp và giải thích từ vựng. Trả lời ngắn gọn, thân thiện, dùng cả tiếng Trung (kèm Pinyin) và tiếng Việt.";
    
    // Transform the history parameter into correct format for generateContent:
    // Some turns might have just string vs structured content. Map it cleanly.
    const contents = history.map((turn: any) => ({
      role: turn.role,
      parts: turn.parts.map((p: any) => ({ text: p.text }))
    }));

    const response = await callGeminiWithRetry({
      model: modelName,
      contents,
      config: {
        systemInstruction,
      }
    });

    return response.text || "Xin lỗi, mình gặp lỗi xử lý.";
  } catch (error) {
    console.error("Chat message generation error:", error);
    throw error;
  }
};

export const generateEtymologyServer = async (word: string): Promise<any> => {
  const prompt = `Phân tích chiết tự và cấu trúc chữ Hán của từ/chữ sau: "${word}".
  Hãy phân tích sâu tự nhiên bằng Tiếng Việt.
  
  Yêu cầu trả về cấu trúc JSON tuân thủ Schema:
  - character: Từ/Chữ gốc.
  - pinyin: Phiên âm Pinyin đầy đủ (kèm dấu thanh).
  - sinoVietnamese: Âm Hán Việt tương ứng (ví dụ: "Nhân", "Hảo").
  - components: Danh sách bộ thủ hoặc chữ thành phần dán kết tạo thành. Mỗi bộ gồm ký tự component, pinyin và nghĩa tiếng Việt sâu sắc.
  - etymologyStory: Câu chuyện chiết tự giảng giải nguồn gốc hoặc cách ghép các bộ thủ thành một câu chuyện sáng tạo giúp người học Việt ghi nhớ cực kỳ dễ dàng.
  - writingMnemonic: (Tuỳ chọn) Mẹo nhớ nét viết hoặc thứ tự nét viết đặc biệt.`;

  try {
    const response = await callGeminiWithRetry({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: etymologySchema,
        systemInstruction: "Bạn là giáo sư ngôn ngữ Hán học và chuyên gia chiết tự chữ Hán hàng đầu cho người Việt Nam.",
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result;
  } catch (error) {
    console.error("Etymology generation server error:", error);
    throw error;
  }
};
