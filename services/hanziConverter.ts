import { QuizQuestion, MatchingPair } from '../types';
import { getWordsForLevel } from '../hskVocabulary';

// Character-level mappings for accurate Traditional <-> Simplified conversion
const CHAR_MAP_SIMP_TO_TRAD: Record<string, string> = {
  // Pronouns, deictics & questions
  "这": "這", "那": "那", "谁": "誰", "什": "什", "么": "麼", "几": "幾", "岁": "歲", "门": "門", "们": "們",
  "个": "個", "两": "兩", "辆": "輛", "双": "雙", "只": "隻", "张": "張", "条": "條", "块": "塊", "点": "點", "钟": "鐘",
  "学": "學", "习": "習", "会": "會", "话": "話", "说": "說", "读": "讀", "写": "寫", "听": "聽",
  "书": "書", "画": "畫", "买": "買", "卖": "賣", "钱": "錢", "电": "電", "车": "車", "机": "機",
  "动": "動", "欢": "歡", "迎": "迎", "对": "對", "给": "給", "让": "讓", "边": "邊", "面": "面",
  "间": "間", "见": "見", "视": "視", "现": "現", "国": "國", "汉": "漢", "语": "語", "词": "詞",
  "问": "問", "题": "題", "试": "試", "考": "考", "练": "練", "错": "錯", "关": "關", "系": "係",
  "难": "難", "认": "認", "识": "識", "觉": "覺", "师": "師", "医": "醫", "院": "院", "馆": "館",
  "饭": "飯", "饮": "飲", "饱": "飽", "饿": "餓", "变": "變", "进": "進", "远": "遠", "运": "運",
  "乐": "樂", "热": "熱", "贵": "貴", "鸟": "鳥", "鸡": "雞", "鱼": "魚", "绿": "綠", "蓝": "藍",
  "红": "紅", "黄": "黃", "颜": "顏", "笔": "筆", "纸": "紙", "树": "樹", "开": "開", "脑": "腦",
  "气": "氣", "节": "節", "课": "課", "谢": "謝", "请": "請", "样": "樣", "怎": "怎", "吗": "嗎",
  "极": "極", "齐": "齊", "经": "經", "发": "發", "头": "頭", "长": "長", "办": "辦", "法": "法",
  "实": "實", "际": "際", "应": "應", "该": "該", "从": "從", "离": "離", "随": "隨", "便": "便",
  "常": "常", "帮": "幫", "助": "助", "总": "總", "结": "結", "虽": "雖", "然": "然", "为": "為",
  "还": "還", "过": "過", "号": "號", "东": "東", "西": "西", "南": "南", "北": "北", "后": "後",
  "里": "裡", "处": "處", "亲": "親", "专": "專", "业": "業", "选": "選", "择": "擇", "爱": "愛",
  "机": "機", "票": "票", "导": "導", "游": "遊", "旅": "旅", "行": "行", "护": "護", "照": "照",
  "检": "檢", "查": "查", "办": "辦", "理": "理", "公": "公", "司": "司", "职": "職", "员": "員",
  "经": "經", "理": "理", "报": "報", "告": "告", "会": "會", "议": "議", "联": "聯", "络": "絡",
  "签": "簽", "订": "訂", "合": "合", "同": "同", "项": "項", "目": "目", "设": "設", "计": "計",
  "生": "生", "产": "產", "质": "質", "量": "量", "价": "價", "格": "格", "折": "折", "扣": "扣",
  "发": "發", "票": "票", "现": "現", "金": "金", "卡": "卡", "账": "賬", "单": "單", "春": "春",
  "夏": "夏", "秋": "秋", "冬": "冬", "晴": "晴", "阴": "陰", "云": "雲", "雪": "雪", "风": "風",
  "温": "溫", "度": "度", "舒": "舒", "服": "服", "暖": "暖", "和": "和", "凉": "涼", "快": "快",
  "高": "高", "铁": "鐵", "飞": "飛", "船": "船", "出": "出", "租": "租", "自": "自", "行": "行",
  "停": "停", "票": "票", "路": "路", "口": "口", "红": "紅", "绿": "綠", "灯": "燈", "行": "行",
  "李": "李", "登": "登", "画": "畫", "唱": "唱", "歌": "歌", "跳": "跳", "舞": "舞", "球": "球",
  "照": "照", "相": "相", "比": "比", "赛": "賽", "健": "健", "康": "康", "疼": "疼", "痛": "痛",
  "药": "藥", "针": "針", "烧": "燒", "感": "感", "冒": "冒", "检": "檢", "查": "查", "身": "身",
  "体": "體", "眼": "眼", "睛": "睛", "耳": "耳", "朵": "朵", "嘴": "嘴", "巴": "巴", "鼻": "鼻",
  "子": "子", "手": "手", "脚": "腳", "前": "前", "后": "後", "左": "左", "右": "右", "东": "東",
  "南": "南", "西": "西", "北": "北", "里": "裡", "外": "外", "旁": "旁", "对": "對", "中": "中",
  "心": "心", "角": "角", "开": "開", "心": "心", "难": "難", "受": "受", "难": "難", "过": "過",
  "生": "生", "气": "氣", "担": "擔", "心": "心", "害": "害", "怕": "怕", "紧": "緊", "张": "張",
  "满": "滿", "意": "意", "希": "希", "望": "望", "准": "準", "备": "備", "决": "決", "定": "定",
  "计": "計", "划": "劃", "目": "目", "标": "標", "梦": "夢", "想": "想", "努": "努", "力": "力",
  "成": "成", "功": "功", "胜": "勝", "利": "利", "经": "經", "验": "驗", "挑": "挑", "战": "戰"
};

const CHAR_MAP_TRAD_TO_SIMP: Record<string, string> = {};
for (const [s, t] of Object.entries(CHAR_MAP_SIMP_TO_TRAD)) {
  CHAR_MAP_TRAD_TO_SIMP[t] = s;
}

// Build word-level maps from all HSK levels for maximum precision
const WORD_MAP_SIMP_TO_TRAD: [string, string][] = [];
const WORD_MAP_TRAD_TO_SIMP: [string, string][] = [];

// Populate from vocabulary database
try {
  for (let lvl = 1; lvl <= 6; lvl++) {
    const words = getWordsForLevel(lvl);
    for (const w of words) {
      if (w.simplified && w.traditional && w.simplified !== w.traditional) {
        WORD_MAP_SIMP_TO_TRAD.push([w.simplified, w.traditional]);
        WORD_MAP_TRAD_TO_SIMP.push([w.traditional, w.simplified]);
      }
    }
  }
  // Sort by word length descending so longer words replace first
  WORD_MAP_SIMP_TO_TRAD.sort((a, b) => b[0].length - a[0].length);
  WORD_MAP_TRAD_TO_SIMP.sort((a, b) => b[0].length - a[0].length);
} catch (e) {
  // Safe fallback if called during early initialization
}

/**
 * Converts Chinese text between Simplified and Traditional scripts.
 */
export function convertHanzi(text: string, toScript: 'simplified' | 'traditional'): string {
  if (!text) return '';
  if (toScript === 'simplified') {
    let result = text;
    for (const [trad, simp] of WORD_MAP_TRAD_TO_SIMP) {
      if (result.includes(trad)) {
        result = result.split(trad).join(simp);
      }
    }
    return result
      .split('')
      .map(ch => CHAR_MAP_TRAD_TO_SIMP[ch] || ch)
      .join('');
  } else {
    let result = text;
    for (const [simp, trad] of WORD_MAP_SIMP_TO_TRAD) {
      if (result.includes(simp)) {
        result = result.split(simp).join(trad);
      }
    }
    return result
      .split('')
      .map(ch => CHAR_MAP_SIMP_TO_TRAD[ch] || ch)
      .join('');
  }
}

/**
 * Adapts an entire QuizQuestion object to the target scriptMode.
 * Ensures questions, options, pairs, audio texts, and answers strictly match the user's preferred script.
 */
export function localizeQuizQuestion(q: QuizQuestion, scriptMode: 'simplified' | 'traditional'): QuizQuestion {
  const isTrad = scriptMode === 'traditional';

  // Localize text content
  const localizeText = (text?: string): string => {
    if (!text) return '';
    return convertHanzi(text, scriptMode);
  };

  // Localize options (only translate Chinese options; Vietnamese options remain unchanged)
  const localizedOptions = q.options?.map(opt => {
    // If option is a Chinese Hanzi string or contains Hanzi, convert it
    return convertHanzi(opt, scriptMode);
  });

  // Localize pairs
  const localizedPairs: MatchingPair[] | undefined = q.pairs?.map(p => ({
    id: p.id,
    left: convertHanzi(p.left, scriptMode),
    right: p.right // Vietnamese / pinyin definition remains intact
  }));

  // Localize sentence parts
  const localizedSentenceParts = q.sentenceParts?.map(part => convertHanzi(part, scriptMode));

  // Localize answer
  const localizedAnswer = convertHanzi(q.answer, scriptMode);

  // Localize context sentence if blank/reorder
  const localizedContext = q.contextSentence ? convertHanzi(q.contextSentence, scriptMode) : undefined;

  // Localize question and subQuestion
  let localizedQuestion = convertHanzi(q.question, scriptMode);
  if (isTrad) {
    localizedQuestion = localizedQuestion.replace('Giản thể', 'Phồn thể');
  } else {
    localizedQuestion = localizedQuestion.replace('Phồn thể', 'Giản thể');
  }

  // Localize explanation
  const localizedExplanation = q.explanation ? convertHanzi(q.explanation, scriptMode) : undefined;

  return {
    ...q,
    question: localizedQuestion,
    subQuestion: q.subQuestion,
    audioText: q.audioText ? convertHanzi(q.audioText, scriptMode) : localizedAnswer,
    options: localizedOptions,
    answer: localizedAnswer,
    sentenceParts: localizedSentenceParts,
    pairs: localizedPairs,
    contextSentence: localizedContext,
    explanation: localizedExplanation
  };
}
