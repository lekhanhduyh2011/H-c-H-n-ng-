import { TOCFLBand, TOCFLBandInfo } from './types';
import { ExtendedHSKWord, getWordsForLevel } from './hskVocabulary';

export interface ExtendedTOCFLWord extends ExtendedHSKWord {
  band: TOCFLBand;
}

export const TOCFL_BANDS_INFO: TOCFLBandInfo[] = [
  {
    band: TOCFLBand.A1,
    code: 'A1',
    zhName: '入門級',
    viName: 'Nhập môn (Band A1)',
    cefr: 'CEFR A1 · Level 1',
    targetWords: 500,
    lessonsCount: 25,
    description: 'Nền tảng tiếng Hoa Phồn thể (TOCFL Band A - Cấp 1): Chào hỏi, làm quen, số đếm, mua sắm, ẩm thực Đài Loan và sinh hoạt cơ bản.',
    badgeColor: 'emerald'
  },
  {
    band: TOCFLBand.A2,
    code: 'A2',
    zhName: '基礎級',
    viName: 'Cơ sở (Band A2)',
    cefr: 'CEFR A2 · Level 2',
    targetWords: 600,
    lessonsCount: 30,
    description: 'Giao tiếp thực tế hàng ngày (TOCFL Band A - Cấp 2): Giao thông MRT/tàu cao tốc, hỏi đường, y tế, thời tiết, đặt lịch và sở thích.',
    badgeColor: 'teal'
  },
  {
    band: TOCFLBand.B1,
    code: 'B1',
    zhName: '進階級',
    viName: 'Tiến cấp (Band B1)',
    cefr: 'CEFR B1 · Level 3',
    targetWords: 800,
    lessonsCount: 40,
    description: 'Trung cấp ứng dụng (TOCFL Band B - Cấp 3): Môi trường học đường, công sở Đài Loan, phỏng vấn, văn hóa địa phương và diễn đạt quan điểm.',
    badgeColor: 'amber'
  },
  {
    band: TOCFLBand.B2,
    code: 'B2',
    zhName: '高階級',
    viName: 'Cao cấp (Band B2)',
    cefr: 'CEFR B2 · Level 4',
    targetWords: 1000,
    lessonsCount: 50,
    description: 'Cao cấp chuyên sâu (TOCFL Band B - Cấp 4): Kinh tế, công nghệ, pháp luật, truyền thông báo chí và thảo luận chuyên đề xã hội.',
    badgeColor: 'orange'
  },
  {
    band: TOCFLBand.C,
    code: 'C',
    zhName: '流利精通級',
    viName: 'Lưu loát & Tinh thông (Band C)',
    cefr: 'CEFR C1–C2 · Level 5–6',
    targetWords: 1400,
    lessonsCount: 70,
    description: 'Đỉnh cao Hoa ngữ Phồn thể (TOCFL Band C - Cấp 5 & 6): Thành ngữ cổ điển (成語), nghị luận học thuật, văn chương, ngoại giao và kinh doanh quốc tế.',
    badgeColor: 'rose'
  }
];

// Curated authentic Traditional Chinese / Taiwanese TOCFL vocabulary per Band
const TOCFL_A1_CORE = [
  "你好|你好|nǐ hǎo|xin chào|Giao tiếp",
  "臺灣|台湾|Tái wān|Đài Loan|Địa danh",
  "台北|台北|Tái běi|Đài Bắc|Địa danh",
  "繁體字|繁体字|fán tǐ zì|chữ Phồn thể|Học tập",
  "注音|注音|zhù yīn|Chú âm (Bopomofo)|Học tập",
  "捷運|捷运|jié yùn|tàu điện ngầm (MRT)|Giao thông",
  "悠遊卡|悠游卡|yōu yóu kǎ|thẻ giao thông EasyCard|Giao thông",
  "便利商店|便利商店|biàn lì shāng diàn|cửa hàng tiện lợi|Địa điểm",
  "珍珠奶茶|珍珠奶茶|zhēn zhū nǎi chá|trà sữa trân châu|Ăn uống",
  "牛肉麵|牛肉面|niú ròu miàn|mì bò|Ăn uống",
  "便當|便当|biàn dāng|cơm hộp|Ăn uống",
  "夜市|夜市|yè shì|chợ đêm|Địa điểm",
  "早安|早安|zǎo ān|chào buổi sáng|Giao tiếp",
  "晚安|晚安|wǎn ān|chúc ngủ ngon|Giao tiếp",
  "請問|请问|qǐng wèn|xin hỏi|Giao tiếp",
  "不好意思|不好意思|bù hǎo yì si|xin lỗi / ngại quá|Giao tiếp",
  "沒關係|没关系|méi guān xi|không sao đâu|Giao tiếp",
  "謝謝|谢谢|xiè xie|cảm ơn|Giao tiếp",
  "不客氣|不客气|bú kè qi|đừng khách sáo|Giao tiếp",
  "多少錢|多少钱|duō shǎo qián|bao nhiêu tiền|Mua sắm"
];

const TOCFL_A2_CORE = [
  "高鐵|高铁|gāo tiě|tàu cao tốc (THSR)|Giao thông",
  "計程車|计程车|jì chéng chē|xe taxi|Giao thông",
  "腳踏車|脚踏车|jiǎo tà chē|xe đạp|Giao thông",
  "公車站|公车站|gōng chē zhàn|trạm xe buýt|Giao thông",
  "火車站|火车站|huǒ chē zhàn|ga tàu hỏa|Giao thông",
  "護照|护照|hù zhào|hộ chiếu|Giấy tờ",
  "健保卡|健保卡|jiàn bǎo kǎ|thẻ bảo hiểm y tế|Sức khỏe",
  "掛號|挂号|guà hào|đăng ký khám bệnh|Sức khỏe",
  "發燒|发烧|fā shāo|bị sốt|Sức khỏe",
  "感冒|感冒|gǎn mào|cảm cúm|Sức khỏe",
  "鳳梨|凤梨|fèng lí|quả dứa / thơm|Ăn uống",
  "西瓜|西瓜|xī guā|quả dưa hấu|Ăn uống",
  "早餐店|早餐店|zǎo cān diàn|tiệm ăn sáng|Địa điểm",
  "房東|房东|fáng dōng|chủ nhà trọ|Đời sống",
  "房租|房租|fáng zū|tiền thuê nhà|Đời sống",
  "垃圾|垃圾|lè sè|rác thải (phát âm Đài Loan)|Đời sống",
  "空調|空调|kōng tiáo|máy điều hòa|Đồ gia dụng",
  "網路|网络|wǎng lù|mạng Internet|Công nghệ",
  "聯絡|联络|lián luò|liên lạc|Giao tiếp",
  "祝你順心|祝你顺心|zhù nǐ shùn xīn|chúc bạn thuận lợi|Giao tiếp"
];

const TOCFL_B1_CORE = [
  "履歷表|履历表|lǚ lì biǎo|hồ sơ xin việc (CV)|Công việc",
  "面試|面试|miàn shì|phỏng vấn|Công việc",
  "薪水|薪水|xīn shuǐ|tiền lương|Công việc",
  "加班|加班|jiā bān|tăng ca, làm thêm giờ|Công việc",
  "同事|同事|tóng shì|đồng nghiệp|Công việc",
  "簡報|简报|jiǎn bào|bài thuyết trình|Công việc",
  "軟體|软件|ruǎn tǐ|phần mềm|Công nghệ",
  "硬體|硬件|yìng tǐ|phần cứng|Công nghệ",
  "電子信箱|电子信箱|diàn zǐ xìn xiāng|hộp thư điện tử (email)|Công nghệ",
  "居留證|居留证|jū liú zhèng|thẻ cư trú (ARC)|Giấy tờ",
  "獎學金|奖学金|jiǎng xué jīn|học bổng|Học tập",
  "交換學生|交换学生|jiāo huàn xué sheng|sinh viên trao đổi|Học tập",
  "學分|学分|xué fēn|tín chỉ học phần|Học tập",
  "圖書館|图书馆|tú shū guǎn|thư viện|Học tập",
  "環保|环保|huán bǎo|bảo vệ môi trường|Xã hội",
  "資源回收|资源回收|zī yuán huí shōu|tái chế rác thải|Xã hội",
  "傳統文化|传统文化|chuán tǒng wén huà|văn hóa truyền thống|Văn hóa",
  "端午節|端午节|duān wǔ jié|Tết Đoan Ngọ|Văn hóa",
  "中秋節|中秋节|zhōng qiū jié|Tết Trung Thu|Văn hóa",
  "壓力|压力|yā lì|áp lực|Cảm xúc"
];

const TOCFL_B2_CORE = [
  "人工智慧|人工智能|rén gōng zhì huì|trí tuệ nhân tạo (AI)|Công nghệ",
  "半導體|半导体|bàn dǎo tǐ|chất bán dẫn|Công nghệ",
  "永續發展|可持续发展|yǒng xù fā zhǎn|phát triển bền vững|Xã hội",
  "全球化|全球化|quán qiú huà|toàn cầu hóa|Kinh tế",
  "通貨膨脹|通货膨胀|tōng huò péng zhàng|lạm phát|Kinh tế",
  "投資報酬率|投资回报率|tóu zī bào chóu lǜ|tỷ suất hoàn vốn (ROI)|Kinh tế",
  "智慧財產權|知识产权|zhì huì cái chǎn quán|quyền sở hữu trí tuệ|Pháp luật",
  "言論自由|言论自由|yán lùn zì yóu|tự do ngôn luận|Xã hội",
  "民主制度|民主制度|mín zhǔ zhì dù|chế độ dân chủ|Xã hội",
  "勞基法|劳基法|láo jī fǎ|Luật Lao động cơ bản|Pháp luật",
  "媒體識讀|媒体素养|méi tǐ shí dú|năng lực tiếp nhận truyền thông|Truyền thông",
  "輿論|舆论|yú lùn|dư luận xã hội|Truyền thông",
  "競爭力|竞争力|jìng zhēng lì|năng lực cạnh tranh|Kinh tế",
  "轉型|转型|zhuǎn xíng|chuyển đổi mô hình|Kinh tế",
  "妥協|妥协|tuǒ xié|thỏa hiệp, nhượng bộ|Giao tiếp",
  "辯論|辩论|biàn lùn|tranh luận|Học thuật",
  "客觀|客观|kè guān|khách quan|Tư duy",
  "主觀|主观|zhǔ guān|chủ quan|Tư duy",
  "效率|效率|xiào lǜ|hiệu suất, hiệu quả|Công việc",
  "趨勢|趋势|qū shì|xu hướng|Từ cao cấp"
];

const TOCFL_C_CORE = [
  "潛移默化|潜移默化|qián yí mò huà|mưa dầm thấm lâu, ảnh hưởng âm thầm|Thành ngữ",
  "一舉兩得|一举两得|yì jǔ liǎng dé|một công đôi việc|Thành ngữ",
  "實事求是|实事求是|shí shì qiú shì|thực tế cầu thị, nhìn thẳng sự thật|Thành ngữ",
  "循序漸進|循序渐进|xún xù jiàn jìn|tuần tự từng bước tiến lên|Thành ngữ",
  "居安思危|居安思危|jū ān sī wēi|lúc yên ổn phải nghĩ đến nguy cơ|Thành ngữ",
  "眾志成城|众志成城|zhòng zhì chéng chéng|đồng tâm hiệp lực tạo thành lũy|Thành ngữ",
  "不遺餘力|不遗余力|bù yí yú lì|dốc hết toàn lực không giữ lại|Thành ngữ",
  "精益求精|精益求精|jīng yì qiú jīng|đã tinh xảo lại càng muốn hoàn mỹ hơn|Thành ngữ",
  "舉足輕重|举足轻重|jǔ zú qīng zhòng|có vai trò then chốt, trọng yếu|Thành ngữ",
  "迫在眉睫|迫在眉睫|pò zài méi jié|cấp bách trước mắt|Thành ngữ",
  "宏觀調控|宏观调控|hóng guān tiáo kòng|điều tiết vĩ mô|Kinh tế",
  "典範轉移|范式转移|diǎn fàn zhuǎn yí|dịch chuyển hệ quy chiếu|Học thuật",
  "意識形態|意识形态|yì shí xíng tài|hệ tư tưởng, ý thức hệ|Triết học",
  "闡述|阐述|chǎn shù|trình bày, giải thích rõ ràng|Học thuật",
  "剖析|剖析|pōu xī|mổ xẻ, phân tích sâu sắc|Học thuật",
  "蘊含|蕴含|yùn hán|hàm chứa, ẩn chứa bên trong|Văn học",
  "權衡利弊|权衡利弊|quán héng lì bì|cân nhắc lợi hại|Tư duy",
  "相輔相成|相辅相成|xiāng fǔ xiāng chéng|bổ trợ lẫn nhau cùng phát triển|Thành ngữ",
  "融會貫通|融会贯通|róng huì guàn tōng|dung hội quán thông, hiểu sâu thấu suốt|Thành ngữ",
  "博大精深|博大精深|bó dà jīng shēn|uyên bác rộng lớn và sâu sắc|Thành ngữ"
];

function parseTOCFLEntries(entries: string[], levelNum: number): ExtendedHSKWord[] {
  return entries.map(entry => {
    const parts = entry.split('|');
    return {
      traditional: parts[0],
      simplified: parts[1],
      pinyin: parts[2],
      vietnamese: parts[3],
      level: levelNum,
      category: parts[4] || 'TOCFL Phồn thể'
    };
  });
}

export function tocflBandToHskLevel(band: TOCFLBand): number {
  switch (band) {
    case TOCFLBand.A1: return 1;
    case TOCFLBand.A2: return 2;
    case TOCFLBand.B1: return 3;
    case TOCFLBand.B2: return 4;
    case TOCFLBand.C: return 6;
    default: return 1;
  }
}

export function getWordsForTOCFLBand(band: TOCFLBand): ExtendedTOCFLWord[] {
  if (band === TOCFLBand.ZHUYIN) return [];

  const bandInfo = TOCFL_BANDS_INFO.find(b => b.band === band) || TOCFL_BANDS_INFO[0];
  let coreEntries: string[] = [];
  let baseWords: ExtendedHSKWord[] = [];

  switch (band) {
    case TOCFLBand.A1:
      coreEntries = TOCFL_A1_CORE;
      baseWords = getWordsForLevel(1);
      break;
    case TOCFLBand.A2:
      coreEntries = TOCFL_A2_CORE;
      baseWords = getWordsForLevel(2);
      break;
    case TOCFLBand.B1:
      coreEntries = TOCFL_B1_CORE;
      baseWords = getWordsForLevel(3);
      break;
    case TOCFLBand.B2:
      coreEntries = TOCFL_B2_CORE;
      baseWords = getWordsForLevel(4);
      break;
    case TOCFLBand.C:
      coreEntries = TOCFL_C_CORE;
      baseWords = [...getWordsForLevel(5), ...getWordsForLevel(6)];
      break;
  }

  const levelNum = tocflBandToHskLevel(band);
  const parsedCore = parseTOCFLEntries(coreEntries, levelNum);

  const seenTrad = new Set<string>();
  const combined: ExtendedTOCFLWord[] = [];

  for (const w of [...parsedCore, ...baseWords]) {
    if (combined.length >= bandInfo.targetWords) break;
    if (!seenTrad.has(w.traditional)) {
      seenTrad.add(w.traditional);
      combined.push({ ...w, band });
    }
  }

  return combined;
}
