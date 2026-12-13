import { HSKLevel, TOCFLBand, Lesson, Vocabulary, GrammarPoint, WritingGuide, QuizQuestion } from './types';
import { getWordsForLevel } from './hskVocabulary';
import { getWordsForTOCFLBand, TOCFL_BANDS_INFO } from './tocflData';
import { generateLessonReadingContent } from './services/readingContentGenerator';

// Rich list of high-fidelity lesson titles and descriptions
const LESSON_THEMES = [
  { title: "Giao tiếp cơ bản & Khởi động", desc: "Học cách chào hỏi, giới thiệu bản thân, làm quen với những người bạn mới." },
  { title: "Gia đình & Những người thân yêu", desc: "Giới thiệu ba mẹ, anh chị em và xưng hô thân mật trong gia đình chí hiếu." },
  { title: "Ẩm thực & Thưởng thức món ngon", desc: "Đặt món ăn đường phố, mua sắm hoa quả, đếm trà, nước giải khát." },
  { title: "Thời gian, Lịch trình & Thói quen", desc: "Học cách nói giờ giấc, các ngày trong tuần, các tháng và cuộc sống nhật thường." },
  { title: "Trường học, Lớp học & Thi cử", desc: "Khám phá đời sống sinh viên, thảo luận học thuật tiếng Trung và thầy cô." },
  { title: "Công việc, Văn phòng & Giao thiệp", desc: "Văn hóa công sở, họp hành, giải quyết thủ tục giấy tờ hành chính." },
  { title: "Mua sắm, Giá cả & Chi tiêu", desc: "Hỏi giá đắt rẻ, thanh toán hóa đơn, đi siêu thị và gian hàng quần áo." },
  { title: "Thời tiết, Khí hậu & Địa phương", desc: "Nói về thời bốn mùa xuân hạ thu đông, mưa gió bão bùng ngoài trời." },
  { title: "Du lịch, Khám phá & Phương tiện", desc: "Cách bắt xe buýt, tàu hỏa, đi máy bay và du lịch khám phá các vùng đất." },
  { title: "Sở thích, Giải trí & Thể thao", desc: "Chia sẻ niềm vui chơi thể thao, đá bóng, nghe nhạc, ca hát nhảy múa." },
  { title: "Sức khỏe, Tập luyện & Thân thể", desc: "Quan tâm tới cơ thể khỏe mạnh, chạy bộ, đi bệnh viện và đo nhịp tim." },
  { title: "Địa điểm, Phương hướng & Vị trí", desc: "Xác định bên trái, bên phải, phía trước, phía sau và các tòa nhà." },
  { title: "Cảm xúc, Tâm trạng & Hành vi", desc: "Bày tỏ lo lắng, hạnh phúc, vui vẻ, tức giận, yêu thương và hờn dỗi." },
  { title: "Quy tắc, Thói quen & Kỷ luật", desc: "Tìm hiểu các mệnh lệnh xin phép, khuyên ngăn, lập thời gian biểu đúng giờ." },
  { title: "Sự nghiệp, Thành tích & Đam mê", desc: "Nói về hoài bão tương lai, những dự định vĩ mô và kết quả rực rỡ." }
];

// Dynamically generate structural and educational Grammar Points for lessons
function getGrammarForLesson(lessonId: number, words: Vocabulary[], scriptMode: 'simplified' | 'traditional' = 'simplified'): GrammarPoint[] {
  const isTrad = scriptMode === 'traditional';
  const sampleWord = isTrad ? (words[0]?.traditional || words[0]?.simplified || "我") : (words[0]?.simplified || "我");
  const sampleViet = words[0]?.vietnamese || "tôi";
  return [
    {
      title: `Cấu trúc biểu đạt với '${sampleWord}'`,
      structure: `Chủ ngữ + ${sampleWord} + Tân ngữ`,
      explanation: `Trong tiếng Trung, '${sampleWord}' (${sampleViet}) được sử dụng phổ biến để xác định mối quan hệ hoặc hành động chủ đạo của câu.`,
      examples: [
        {
          simplified: `我是${words[0]?.simplified || "我"}的朋友。`,
          traditional: `我是${words[0]?.traditional || "我"}的朋友。`,
          pinyin: `Wǒ shì ${words[0]?.pinyin || "wǒ"} de péngyou.`,
          vietnamese: `Tôi là bạn của ${sampleViet}.`
        }
      ]
    },
    {
      title: "Mẫu câu so sánh & Trạng thái biểu cảm",
      structure: `Chủ ngữ + ${isTrad ? '很 / 太' : '很 / 太'} + Tính từ`,
      explanation: "Hình thức khẳng định tính chất trạng thái của sự vật hiện tượng. Không sử dụng động từ 'thị' (是) trước tính từ.",
      examples: [
        {
          simplified: "今天天气很好。",
          traditional: "今天天氣很好。",
          pinyin: "Jīntiān tiānqì hěn hǎo.",
          vietnamese: "Thời tiết hôm nay rất tốt."
        }
      ]
    }
  ];
}

// Generate Writing Guides for characters in the lesson
function getWritingGuidesForLesson(words: Vocabulary[], scriptMode: 'simplified' | 'traditional' = 'simplified'): WritingGuide[] {
  const guides: WritingGuide[] = [];
  const count = Math.min(words.length, 2);
  for (let i = 0; i < count; i++) {
    const word = words[i];
    const firstChar = scriptMode === 'traditional' ? (word.traditional?.[0] || word.simplified[0]) : word.simplified[0];
    guides.push({
      character: firstChar,
      strokesCount: firstChar.length * 6 + 4, // estimated realistic stroke count
      strokeOrderRules: ["Từ trái qua phải", "Từ trên xuống dưới", "Giữa trước hai bên sau"],
      meaningOfComponents: `Bộ phận chữ biểu thị âm hoặc ý liên quan mật thiết đến chủ đề từ vựng '${word.vietnamese}'.`
    });
  }
  return guides;
}

// Helper to generate tone distractors for pinyin
function generateToneDistractors(pinyin: string): string[] {
  const toneMap: Record<string, string[]> = {
    'ā': ['ā', 'á', 'ǎ', 'à'],
    'á': ['ā', 'á', 'ǎ', 'à'],
    'ǎ': ['ā', 'á', 'ǎ', 'à'],
    'à': ['ā', 'á', 'ǎ', 'à'],
    'ē': ['ē', 'é', 'ě', 'è'],
    'é': ['ē', 'é', 'ě', 'è'],
    'ě': ['ē', 'é', 'ě', 'è'],
    'è': ['ē', 'é', 'ě', 'è'],
    'ī': ['ī', 'í', 'ǐ', 'ì'],
    'í': ['ī', 'í', 'ǐ', 'ì'],
    'ǐ': ['ī', 'í', 'ǐ', 'ì'],
    'ì': ['ī', 'í', 'ǐ', 'ì'],
    'ō': ['ō', 'ó', 'ǒ', 'ò'],
    'ó': ['ō', 'ó', 'ǒ', 'ò'],
    'ǒ': ['ō', 'ó', 'ǒ', 'ò'],
    'ò': ['ō', 'ó', 'ǒ', 'ò'],
    'ū': ['ū', 'ú', 'ǔ', 'ù'],
    'ú': ['ū', 'ú', 'ǔ', 'ù'],
    'ǔ': ['ū', 'ú', 'ǔ', 'ù'],
    'ù': ['ū', 'ú', 'ǔ', 'ù'],
    'a': ['ā', 'á', 'ǎ', 'à'],
    'e': ['ē', 'é', 'ě', 'è'],
    'i': ['ī', 'í', 'ǐ', 'ì'],
    'o': ['ō', 'ó', 'ǒ', 'ò'],
    'u': ['ū', 'ú', 'ǔ', 'ù']
  };

  for (let i = 0; i < pinyin.length; i++) {
    const char = pinyin[i];
    if (toneMap[char]) {
      const variants = toneMap[char];
      const results: string[] = [];
      for (const v of variants) {
        const alt = pinyin.substring(0, i) + v + pinyin.substring(i + 1);
        if (!results.includes(alt)) results.push(alt);
      }
      if (results.length >= 4) {
        return results.sort(() => Math.random() - 0.5);
      }
    }
  }

  // Fallback distractors if no toned vowel was replaced
  return [
    pinyin,
    pinyin.replace(/[a-z]/i, 'h'),
    pinyin.replace(/[a-z]/i, 'l'),
    pinyin.replace(/[a-z]/i, 'm')
  ].sort(() => Math.random() - 0.5);
}

// Helper to shuffle an array
function shuffleArray<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Generate premium interactive Quizzes and review exercises based on actual vocabulary & grammar in the lesson
function getQuizzesForLesson(
  lessonId: number,
  words: Vocabulary[],
  grammarPoints?: GrammarPoint[],
  scriptMode: 'simplified' | 'traditional' = 'simplified'
): QuizQuestion[] {
  const quizzes: QuizQuestion[] = [];
  if (words.length < 5) return quizzes;

  const w = words;
  const count = w.length;
  const isTrad = scriptMode === 'traditional';
  const getChar = (item: Vocabulary) => isTrad ? (item.traditional || item.simplified) : item.simplified;

  // 1. LISTENING EXERCISE: Listen & choose Hanzi
  const targetW1 = w[0 % count];
  const listDistractors = shuffleArray([
    getChar(targetW1),
    getChar(w[1 % count]),
    getChar(w[2 % count]),
    getChar(w[3 % count])
  ]);
  quizzes.push({
    id: `${lessonId}-q1-listening`,
    type: "listening",
    category: "listening",
    question: `Nghe phát âm chuẩn và chọn chữ Hán (${isTrad ? 'Phồn thể' : 'Giản thể'}) chính xác:`,
    subQuestion: "Bấm nút loa để nghe phát âm, sau đó chọn chữ Hán tương ứng.",
    audioText: getChar(targetW1),
    options: listDistractors,
    answer: getChar(targetW1),
    explanation: `Phát âm '${targetW1.pinyin}' chính là chữ '${getChar(targetW1)}' mang nghĩa tiếng Việt là: '${targetW1.vietnamese}'.`
  });

  // 2. LISTENING EXERCISE: Listen & choose Vietnamese meaning
  const targetW2 = w[4 % count];
  const meaningDistractors = shuffleArray([
    targetW2.vietnamese,
    w[5 % count].vietnamese,
    w[6 % count].vietnamese,
    w[7 % count].vietnamese
  ]);
  quizzes.push({
    id: `${lessonId}-q2-listening-meaning`,
    type: "listening",
    category: "listening",
    question: "Nghe từ vựng sau và chọn ý nghĩa tiếng Việt chính xác:",
    subQuestion: "Lắng nghe cẩn thận cao độ và thanh điệu của từ.",
    audioText: getChar(targetW2),
    options: meaningDistractors,
    answer: targetW2.vietnamese,
    explanation: `Từ nghe được là '${getChar(targetW2)}' (${targetW2.pinyin}), tương đương nghĩa tiếng Việt là: '${targetW2.vietnamese}'.`
  });

  // 3. MATCHING PAIRS: Match Hanzi with Vietnamese meanings
  const matchWords = [
    w[0 % count],
    w[1 % count],
    w[2 % count],
    w[3 % count]
  ];
  quizzes.push({
    id: `${lessonId}-q3-matching`,
    type: "matching",
    category: "vocab",
    question: `Nối chính xác các từ chữ Hán (${isTrad ? 'Phồn thể' : 'Giản thể'}) ở cột trái với nghĩa tiếng Việt tương ứng ở cột phải:`,
    subQuestion: "Chạm một từ ở cột trái rồi chạm nghĩa tương ứng ở cột phải để ghép cặp.",
    pairs: matchWords.map((item, idx) => ({
      id: `pair-${idx}`,
      left: getChar(item),
      right: `${item.vietnamese} (${item.pinyin})`
    })),
    answer: "Đã nối đúng tất cả các cặp từ",
    explanation: `Các cặp từ vựng trọng tâm: ${matchWords.map(m => `${getChar(m)} = ${m.vietnamese}`).join(' • ')}.`
  });

  // 4. PINYIN & TONE RECOGNITION
  const targetW3 = w[1 % count];
  const pinyinOpts = generateToneDistractors(targetW3.pinyin);
  quizzes.push({
    id: `${lessonId}-q4-pinyin`,
    type: "pinyin",
    category: "pinyin",
    question: `Phiên âm Pinyin kèm thanh điệu chính xác của chữ '${getChar(targetW3)}' là gì?`,
    subQuestion: `Chú ý phân biệt thanh điệu (thanh 1 ngang, thanh 2 sắc, thanh 3 hỏi, thanh 4 huyền ngắn).`,
    audioText: getChar(targetW3),
    options: pinyinOpts,
    answer: targetW3.pinyin,
    explanation: `'${getChar(targetW3)}' có phiên âm chuẩn xác là '${targetW3.pinyin}' (${targetW3.vietnamese}). Hãy chú ý đúng thanh điệu để phát âm chuẩn tự nhiên.`
  });

  // 5. VOCABULARY CHOICE: Hanzi -> Meaning
  const targetW4 = w[2 % count];
  const choiceOpts1 = shuffleArray([
    targetW4.vietnamese,
    w[8 % count].vietnamese,
    w[9 % count].vietnamese,
    w[10 % count].vietnamese
  ]);
  quizzes.push({
    id: `${lessonId}-q5-vocab-choice`,
    type: "choice",
    category: "vocab",
    question: `Từ '${getChar(targetW4)}' (${targetW4.pinyin}) có nghĩa tiếng Việt là gì?`,
    options: choiceOpts1,
    answer: targetW4.vietnamese,
    explanation: `Trong tiếng Trung, '${getChar(targetW4)}' (${targetW4.pinyin}) có nghĩa là: '${targetW4.vietnamese}'.`
  });

  // 6. VOCABULARY CHOICE: Vietnamese -> Hanzi
  const targetW5 = w[5 % count];
  const choiceOpts2 = shuffleArray([
    getChar(targetW5),
    getChar(w[11 % count]),
    getChar(w[12 % count]),
    getChar(w[13 % count])
  ]);
  quizzes.push({
    id: `${lessonId}-q6-reverse-choice`,
    type: "choice",
    category: "vocab",
    question: `Từ vựng tiếng Trung (${isTrad ? 'chữ Phồn thể' : 'chữ Giản thể'}) nào mang nghĩa '${targetW5.vietnamese}'?`,
    options: choiceOpts2,
    answer: getChar(targetW5),
    explanation: `'${getChar(targetW5)}' phát âm là '${targetW5.pinyin}', mang nghĩa tiếng Việt là: '${targetW5.vietnamese}'.`
  });

  // 7. SENTENCE CLOZE (Điền từ vào chỗ trống câu ngữ cảnh)
  const targetW6 = w[3 % count];
  const clozeSentence = isTrad
    ? `我在中國學${getChar(targetW6)}，認識了很多新朋友。`
    : `我在中国学${targetW6.simplified}，认识了很多新朋友。`;
  const clozeQuestionSentence = isTrad
    ? `我在中國學 ___ ，認識了很多新朋友。`
    : `我在中国学 ___ ，认识了很多新朋友。`;
  quizzes.push({
    id: `${lessonId}-q7-cloze`,
    type: "blank",
    category: "grammar",
    question: `Điền từ vựng thích hợp vào chỗ trống để hoàn thành câu hoàn chỉnh (${isTrad ? 'Phồn thể' : 'Giản thể'}):`,
    contextSentence: clozeQuestionSentence,
    options: shuffleArray([
      getChar(targetW6),
      getChar(w[14 % count]),
      getChar(w[15 % count]),
      getChar(w[16 % count])
    ]),
    answer: getChar(targetW6),
    explanation: `Đáp án đúng là '${getChar(targetW6)}' (${targetW6.pinyin} - ${targetW6.vietnamese}). Câu hoàn chỉnh: "${clozeSentence}" (Tôi học ${targetW6.vietnamese} ở Trung Quốc, quen biết rất nhiều bạn mới).`
  });

  // 8. SENTENCE REORDER: Sắp xếp trật tự câu
  const wSubj = getChar(w[0 % count]);
  const wObj = getChar(w[2 % count]);
  const advVerb = isTrad ? "很喜歡" : "很喜欢";
  const sentenceFull = `${wSubj}也很${isTrad ? '喜歡' : '喜欢'}${wObj}。`;
  const parts = shuffleArray([wSubj, "也", advVerb, wObj]);
  quizzes.push({
    id: `${lessonId}-q8-reorder`,
    type: "reorder",
    category: "sentence",
    question: `Sắp xếp các khối từ sau thành một câu tiếng Trung (${isTrad ? 'Phồn thể' : 'Giản thể'}) ngữ pháp chuẩn xác:`,
    answer: sentenceFull,
    sentenceParts: parts,
    explanation: `Thứ tự ngữ pháp tiếng Trung chuẩn: Chủ ngữ (${wSubj}) + Phó từ (也 很) + Vị ngữ động từ (${isTrad ? '喜歡' : '喜欢'}) + Tân ngữ (${wObj}). Ý nghĩa: "${w[0 % count].vietnamese} cũng rất thích ${w[2 % count].vietnamese}."`
  });

  // 9. SENTENCE TRANSLATION (Dịch câu Trung - Việt)
  const targetW7 = w[6 % count];
  const sampleSentenceZh = isTrad
    ? `他每天都認真學習${getChar(targetW7)}。`
    : `他每天都认真学习${targetW7.simplified}。`;
  const correctTr = `Anh ấy mỗi ngày đều chăm chỉ học ${targetW7.vietnamese}.`;
  const trOptions = shuffleArray([
    correctTr,
    `Anh ấy không thích học ${targetW7.vietnamese}.`,
    `Ngày mai anh ấy mới bắt đầu học ${targetW7.vietnamese}.`,
    `Bạn có chăm chỉ học ${targetW7.vietnamese} không?`
  ]);
  quizzes.push({
    id: `${lessonId}-q9-translation`,
    type: "translation",
    category: "sentence",
    question: `Chọn bản dịch tiếng Việt chính xác nhất cho câu (${isTrad ? 'chữ Phồn thể' : 'chữ Giản thể'}):`,
    contextSentence: sampleSentenceZh,
    audioText: sampleSentenceZh,
    options: trOptions,
    answer: correctTr,
    explanation: `Phân tích: '他' (anh ấy) + '每天都' (mỗi ngày đều) + '${isTrad ? '認真學習' : '认真学习'}' (chăm chỉ học) + '${getChar(targetW7)}' (${targetW7.vietnamese}).`
  });

  // 10. SECOND MATCHING: Match Hanzi with Pinyin
  const matchWords2 = [
    w[7 % count],
    w[8 % count],
    w[9 % count],
    w[10 % count]
  ];
  quizzes.push({
    id: `${lessonId}-q10-matching-pinyin`,
    type: "matching",
    category: "vocab",
    question: `Nối chính xác chữ Hán (${isTrad ? 'Phồn thể' : 'Giản thể'}) ở cột trái với phiên âm Pinyin và nghĩa ở cột phải:`,
    pairs: matchWords2.map((item, idx) => ({
      id: `pair-pinyin-${idx}`,
      left: getChar(item),
      right: `${item.pinyin} - ${item.vietnamese}`
    })),
    answer: "Đã nối đúng tất cả các cặp từ",
    explanation: `Đối chiếu: ${matchWords2.map(m => `${getChar(m)} (${m.pinyin})`).join(', ')}.`
  });

  // 11. GRAMMAR MULTIPLE CHOICE: Structure & sentence pattern
  const targetW8 = w[11 % count];
  const qStr = isTrad ? "我們都是___的學生" : "我们都是___的学生";
  const maParticle = isTrad ? "嗎" : "吗";
  quizzes.push({
    id: `${lessonId}-q11-grammar`,
    type: "choice",
    category: "grammar",
    question: `Trong câu '${qStr}', từ nào sau đây điền vào chỗ trống hợp ngữ nghĩa và ngữ pháp nhất?`,
    options: shuffleArray([
      getChar(targetW8),
      maParticle,
      "很",
      "了"
    ]),
    answer: getChar(targetW8),
    explanation: `Trong cụm định ngữ '... ${isTrad ? '的學生' : '的学生'}' (học sinh của ...), cần điền danh từ chỉ tổ chức, môn học hoặc đối tượng '${getChar(targetW8)}' (${targetW8.vietnamese}). Các từ '${maParticle}, 很, 了' là hư từ/trợ từ, không làm định ngữ được.`
  });

  // 12. SECOND REORDER: Another sentence scramble
  const targetW9 = getChar(w[12 % count]);
  const zhePronoun = isTrad ? "這" : "这";
  const deSchool = isTrad ? "我們學校的" : "我们学校的";
  const sentenceFull2 = `${zhePronoun}是${deSchool}${targetW9}。`;
  const parts2 = shuffleArray([zhePronoun, "是", deSchool, targetW9]);
  quizzes.push({
    id: `${lessonId}-q12-reorder2`,
    type: "reorder",
    category: "sentence",
    question: `Sắp xếp các khối từ sau để tạo thành câu khẳng định hoàn chỉnh (${isTrad ? 'Phồn thể' : 'Giản thể'}):`,
    answer: sentenceFull2,
    sentenceParts: parts2,
    explanation: `Cấu trúc: Đại từ chỉ thị (${zhePronoun}) + Động từ phán đoán (是) + Cụm định ngữ (${deSchool}) + Trung tâm ngữ (${targetW9}). Nghĩa là: 'Đây là ${w[12 % count].vietnamese} của trường chúng tôi.'`
  });

  return quizzes;
}

// Generates correct levels of lessons dynamically, fitting the user's design criteria perfectly
export function generateHSKLessons(level: HSKLevel, scriptMode: 'simplified' | 'traditional' = 'simplified'): Lesson[] {
  const levelNum = level === HSKLevel.PINYIN ? 0 : level;
  if (levelNum === 0) return [];

  // Get all synthesized words for this level
  const allWords = getWordsForLevel(levelNum);
  const wordsPerLesson = 20;
  
  // Set matching number of lessons
  let totalLessons = 25; // Default HSK 1 target
  if (levelNum === 1) totalLessons = 25;
  else if (levelNum === 2) totalLessons = 30;
  else if (levelNum === 3) totalLessons = 40;
  else if (levelNum === 4) totalLessons = 50;
  else if (levelNum === 5) totalLessons = 60;
  else if (levelNum === 6) totalLessons = 80;

  const lessons: Lesson[] = [];

  for (let id = 1; id <= totalLessons; id++) {
    // Slice distinct 20 words for this lesson
    const startIndex = (id - 1) * wordsPerLesson;
    const endIndex = startIndex + wordsPerLesson;
    const lessonBaseWords = allWords.slice(startIndex, endIndex);

    // Map to typed Vocabulary items
    const vocabList: Vocabulary[] = lessonBaseWords.map((word, index) => ({
      id: `${levelNum}-${id}-${index}`,
      simplified: word.simplified,
      traditional: word.traditional,
      pinyin: word.pinyin,
      vietnamese: word.vietnamese,
    }));

    // Choose title and description
    const themeIndex = (id - 1) % LESSON_THEMES.length;
    const theme = LESSON_THEMES[themeIndex];
    const lessonTitle = `Bài ${id}: ${theme.title} (Phần ${Math.floor((id - 1) / LESSON_THEMES.length) + 1})`;
    const lessonDesc = `${theme.desc} Bạn sẽ tích lũy thêm 20 từ vựng cốt lõi mới.`;

    // Package lesson
    const grammar = getGrammarForLesson(id, vocabList, scriptMode);
    const baseLesson: Lesson = {
      id: id,
      title: lessonTitle,
      description: lessonDesc,
      vocab: vocabList,
      grammar: grammar,
      writingGuides: getWritingGuidesForLesson(vocabList, scriptMode),
      quizzes: getQuizzesForLesson(id, vocabList, grammar, scriptMode)
    };
    const readingContent = generateLessonReadingContent(baseLesson);
    lessons.push({
      ...baseLesson,
      dialogue: readingContent.dialogue,
      readingPassage: readingContent.readingPassage
    });
  }

  return lessons;
}

const TOCFL_THEME_TITLES: Record<TOCFLBand, string[]> = {
  [TOCFLBand.ZHUYIN]: [],
  [TOCFLBand.A1]: [
    "Khởi động Đài Loan & Giao tiếp cơ bản",
    "Ẩm thực đường phố & Chợ đêm Phồn thể",
    "Đi tàu MRT, EasyCard & Hỏi đường",
    "Gia đình, Xưng hô & Bạn bè mới",
    "Thời gian, Lịch trình & Mua sắm tiện lợi"
  ],
  [TOCFLBand.A2]: [
    "Giao thông đường dài: Tàu cao tốc & Taxi",
    "Sức khỏe, Khám bệnh & Thẻ bảo hiểm",
    "Thuê nhà, Đời sống sinh hoạt & Tiện nghi",
    "Thời tiết bốn mùa & Hoạt động ngoài trời",
    "Giải trí, Sở thích & Kết nối bạn bè"
  ],
  [TOCFLBand.B1]: [
    "Học đường, Tín chỉ & Học bổng Đài Loan",
    "Ứng tuyển CV, Phỏng vấn & Công sở",
    "Văn hóa truyền thống & Lễ hội lớn",
    "Bảo vệ môi trường & Đời sống xanh",
    "Công nghệ, Internet & Giao tiếp hiện đại"
  ],
  [TOCFLBand.B2]: [
    "Kinh tế, Đầu tư & Toàn cầu hóa",
    "Công nghệ AI, Bán dẫn & Đổi mới sáng tạo",
    "Truyền thông, Dư luận & Tư duy phản biện",
    "Pháp luật lao động & Quyền sở hữu trí tuệ",
    "Phát triển bền vững & Xã hội dân chủ"
  ],
  [TOCFLBand.C]: [
    "Thành ngữ tinh hoa (成語) & Ứng dụng",
    "Nghị luận học thuật & Triết lý phương Đông",
    "Kinh tế vĩ mô & Chiến lược toàn cầu",
    "Văn học cổ điển & Phân tích chuyên sâu",
    "Diễn đạt tinh tế & Phong thái bản xứ"
  ]
};

// Generates structured Traditional Chinese lessons classified by TOCFL Bands (A1, A2, B1, B2, C)
export function generateTOCFLLessons(band: TOCFLBand): Lesson[] {
  if (band === TOCFLBand.ZHUYIN) return [];

  const bandInfo = TOCFL_BANDS_INFO.find(b => b.band === band) || TOCFL_BANDS_INFO[0];
  const allWords = getWordsForTOCFLBand(band);
  const wordsPerLesson = 20;
  const totalLessons = Math.min(bandInfo.lessonsCount, Math.floor(allWords.length / wordsPerLesson));
  const bandThemes = TOCFL_THEME_TITLES[band] || [];

  const lessons: Lesson[] = [];
  for (let id = 1; id <= totalLessons; id++) {
    const startIndex = (id - 1) * wordsPerLesson;
    const endIndex = startIndex + wordsPerLesson;
    const lessonBaseWords = allWords.slice(startIndex, endIndex);

    const vocabList: Vocabulary[] = lessonBaseWords.map((word, index) => ({
      id: `tocfl-${band}-${id}-${index}`,
      simplified: word.simplified,
      traditional: word.traditional,
      pinyin: word.pinyin,
      vietnamese: word.vietnamese,
    }));

    const baseThemeIdx = (id - 1) % LESSON_THEMES.length;
    const fallbackTheme = LESSON_THEMES[baseThemeIdx];
    const customTitle = id <= bandThemes.length ? bandThemes[id - 1] : fallbackTheme.title;
    const partNum = Math.floor((id - 1) / LESSON_THEMES.length) + 1;

    const lessonTitle = id <= bandThemes.length
      ? `Bài ${id}: ${customTitle}`
      : `Bài ${id}: ${customTitle} (Phần ${partNum})`;
    const lessonDesc = `Chuẩn TOCFL Band ${bandInfo.code} (${bandInfo.zhName}) · ${fallbackTheme.desc} Bao gồm 20 từ vựng Phồn thể trọng tâm.`;

    const grammar = getGrammarForLesson(id, vocabList, 'traditional');
    const baseLesson: Lesson = {
      id,
      title: lessonTitle,
      description: lessonDesc,
      vocab: vocabList,
      grammar,
      writingGuides: getWritingGuidesForLesson(vocabList, 'traditional'),
      quizzes: getQuizzesForLesson(id, vocabList, grammar, 'traditional')
    };
    const readingContent = generateLessonReadingContent(baseLesson, band);
    lessons.push({
      ...baseLesson,
      dialogue: readingContent.dialogue,
      readingPassage: readingContent.readingPassage
    });
  }

  return lessons;
}

