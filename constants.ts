import { HSKData, HSKLevel, HandbookData, PinyinData } from "./types";

export const PINYIN_DATA: PinyinData = {
  initials: [
    { char: "b", example: "bā (số 8)", note: "Giống 'b' tiếng Việt" },
    { char: "p", example: "pà (sợ)", note: "Bật hơi mạnh, mím môi rồi bật hơi ra" },
    { char: "m", example: "mā (mẹ)", note: "Giống 'm' tiếng Việt" },
    { char: "f", example: "fēi (bay)", note: "Giống 'ph' tiếng Việt" },
    { char: "d", example: "dà (to)", note: "Giống 't' tiếng Việt" },
    { char: "t", example: "tā (cô ấy)", note: "Giống 'th' tiếng Việt" },
    { char: "n", example: "nǐ (bạn)", note: "Giống 'n' tiếng Việt" },
    { char: "l", example: "lái (đến)", note: "Giống 'l' tiếng Việt" },
    { char: "g", example: "gē (anh)", note: "Giống 'c/k' tiếng Việt" },
    { char: "k", example: "kā (cà phê)", note: "Bật hơi, khạc mạnh trong họng" },
    { char: "h", example: "hē (uống)", note: "Giống 'h', nhưng nhẹ hơn, hơi ma sát họng" },
    { char: "j", example: "jī (gà)", note: "Đọc giống 'chi', dẹt miệng, không bật hơi" },
    { char: "q", example: "qī (số 7)", note: "Bật hơi của 'j', dẹt miệng mạnh" },
    { char: "x", example: "xī (tây)", note: "Đọc giống 'xi', dẹt miệng" },
    { char: "z", example: "zài (ở)", note: "Giống 'ch' nhẹ, đầu lưỡi chạm răng trên, cười" },
    { char: "c", example: "cài (rau)", note: "Bật hơi của 'z', giống âm 'ts' tắc xát" },
    { char: "s", example: "sān (tam)", note: "Giống 'x' tiếng Việt, lưỡi thẳng" },
    { char: "zh", example: "zhōng (trung)", note: "Giống 'tr' tiếng Việt, cong lưỡi, không bật hơi" },
    { char: "ch", example: "chī (ăn)", note: "Bật hơi của 'zh', cong lưỡi mạnh" },
    { char: "sh", example: "shū (sách)", note: "Giống 's' nặng tiếng Việt, cong lưỡi" },
    { char: "r", example: "rén (người)", note: "Giống 'r' tiếng Việt, cong lưỡi, hơi rung" },
    { char: "y", example: "yī (một)", note: "Đứng đầu âm tiết, đọc là 'i' hoặc 'd' nhẹ" },
    { char: "w", example: "wǔ (năm)", note: "Đứng đầu âm tiết, đọc là 'u' hoặc 'g' nhẹ" },
  ],
  finals: [
    { char: "a", example: "bā", note: "A" },
    { char: "o", example: "bō", note: "Ô" },
    { char: "e", example: "gē", note: "Ơ / Ưa" },
    { char: "i", example: "yī", note: "I / Ư (sau z,c,s,zh,ch,sh,r)" },
    { char: "u", example: "wǔ", note: "U (tròn môi)" },
    { char: "ü", example: "nǚ", note: "Uy (tròn môi, huýt sáo)" },
    { char: "ai", example: "ài", note: "Ai" },
    { char: "ei", example: "fēi", note: "Ây" },
    { char: "ui", example: "duì", note: "Uây" },
    { char: "ao", example: "hǎo", note: "Ao" },
    { char: "ou", example: "kǒu", note: "Âu" },
    { char: "iu", example: "jiǔ", note: "Iêu" },
    { char: "ie", example: "jiě", note: "Iê" },
    { char: "üe", example: "yuè", note: "Uê" },
    { char: "er", example: "èr", note: "Ơ (cong lưỡi)" },
    { char: "an", example: "fàn", note: "An" },
    { char: "en", example: "rén", note: "Ân" },
    { char: "in", example: "jīn", note: "In" },
    { char: "un", example: "kūn", note: "Uân" },
    { char: "ün", example: "jūn", note: "Uyn" },
    { char: "ang", example: "bāng", note: "Ang" },
    { char: "eng", example: "dēng", note: "Âng (mũi)" },
    { char: "ing", example: "jīng", note: "Inh" },
    { char: "ong", example: "hóng", note: "Ung (tròn môi)" },
  ],
  tones: [
    { char: "Thanh 1 (ˉ)", example: "mā (mẹ)", note: "Cao, đều, ngân dài. Giống nốt Sol cao." },
    { char: "Thanh 2 (ˊ)", example: "má (tê)", note: "Lên giọng, giống dấu sắc tiếng Việt." },
    { char: "Thanh 3 (ˇ)", example: "mǎ (ngựa)", note: "Xuống thấp rồi lên cao. Giống dấu hỏi nhưng trầm hơn." },
    { char: "Thanh 4 (ˋ)", example: "mà (mắng)", note: "Xuống giọng dứt khoát, mạnh. Giống quát." },
    { char: "Thanh nhẹ", example: "ma (trợ từ)", note: "Ngắn, nhẹ, không dấu." },
  ]
};

export const HANDBOOK_DATA: HandbookData = {
  radicals: [
    // Theme 1: Con người & Cơ thể
    { char: "亻 / 人", pinyin: "rén", vietnamese: "Bộ Nhân (đứng/nằm)", meaning: "Liên quan đến con người, thân phận, hành vi tính cách (bạn, anh, họ...)", category: "Con người & Cơ thể" },
    { char: "口", pinyin: "kǒu", vietnamese: "Bộ Khẩu", meaning: "Cái miệng, tiếng nói, kêu gọi, ăn uống của con con người (ăn, uống, gọi...)", category: "Con người & Cơ thể" },
    { char: "目", pinyin: "mù", vietnamese: "Bộ Mục", meaning: "Con mắt, liên quan tới thị lực và hoạt động nhìn (mắt, nhìn, thấy...)", category: "Con người & Cơ thể" },
    { char: "扌 / 手", pinyin: "shǒu", vietnamese: "Bộ Thủ (tay)", meaning: "Hành động bằng tay, cầm nắm gạt ôm đẩy kéo (đẩy, kéo, tìm kiếm...)", category: "Con người & Cơ thể" },
    { char: "忄 / 心", pinyin: "xīn", vietnamese: "Bộ Tâm", meaning: "Tình cảm, suy nghĩ, tâm tư, ý nghĩ sầu muộn hay yêu ghét (yêu, ghét, nhớ, buồn...)", category: "Con người & Cơ thể" },
    { char: "女", pinyin: "nǚ", vietnamese: "Bộ Nữ", meaning: "Người phụ nữ, giống cái, quan hệ gia đình vai nữ (mẹ, cô, tốt đẹp...)", category: "Con người & Cơ thể" },
    { char: "𻘚 / 足", pinyin: "zú", vietnamese: "Bộ Túc", meaning: "Cái chân, bước đi, chạy dạo, hoạt động dẫm đạp đi lại (chạy, nhảy, đá bóng...)", category: "Con người & Cơ thể" },
    { char: "耳", pinyin: "ěr", vietnamese: "Bộ Nhĩ", meaning: "Lỗ tai, cơ quan nghe ngóng hay sự tiếp thu âm thanh (nghe, thính tài...)", category: "Con người & Cơ thể" },

    // Theme 2: Thiên nhiên & Vũ trụ
    { char: "氵 / 水", pinyin: "shuǐ", vietnamese: "Bộ Thủy", meaning: "Nước, chất lỏng, sông ngòi kênh rạch đại dương (sông, hồ, giặt giũ, say rượu...)", category: "Thiên nhiên & Vũ trụ" },
    { char: "灬 / 火", pinyin: "huǒ", vietnamese: "Bộ Hỏa", meaning: "Lửa, nhiệt độ sưởi ấm, nướng nấu thiêu hủy (nóng, nấu, nướng, đèn...)", category: "Thiên nhiên & Vũ trụ" },
    { char: "土", pinyin: "tǔ", vietnamese: "Bộ Thổ", meaning: "Đất đai, địa hình, bụi bẩn, công trình gạch xây dựng thành quách (đất, tường, thành...)", category: "Thiên nhiên & Vũ trụ" },
    { char: "木", pinyin: "mù", vietnamese: "Bộ Mộc", meaning: "Cây cối, gỗ, hoa thực vật, đồ dùng đóng bằng gỗ (rừng, bàn, ghế, tủ...)", category: "Thiên nhiên & Vũ trụ" },
    { char: "日", pinyin: "rì", vietnamese: "Bộ Nhật", meaning: "Mặt trời, ban ngày, thời gian khí hậu, độ sáng (ngày, sáng, xuân, ấm áp...)", category: "Thiên nhiên & Vũ trụ" },
    { char: "月", pinyin: "yuè", vietnamese: "Bộ Nguyệt", meaning: "Mặt trăng hoặc biến thể của bộ Nhục liên quan xương thịt cơ thể (bụng, bắp chân, tháng...)", category: "Thiên nhiên & Vũ trụ" },
    { char: "山", pinyin: "shān", vietnamese: "Bộ Sơn", meaning: "Núi non, gồ ghề, sự thô ráp hoang dã của thiên nhiên bờ đá dốc thẳm (mỏ, đồi...)", category: "Thiên nhiên & Vũ trụ" },
    { char: "雨", pinyin: "yǔ", vietnamese: "Bộ Vũ", meaning: "Mưa, thời tiết, các hiện tượng sương tuyết mây khói trên trời (tuyết, sương, lôi...)", category: "Thiên nhiên & Vũ trụ" },

    // Theme 3: Động vật & Thực vật
    { char: "艹 / 草", pinyin: "cǎo", vietnamese: "Bộ Thảo", meaning: "Cây cỏ, hoa lá, thảo mộc thảo dược, ngành ẩm thực thực vật (hoa, trà, thuốc...)", category: "Động vật & Thực vật" },
    { char: "⺮ / 竹", pinyin: "zhú", vietnamese: "Bộ Trúc", meaning: "Cây tre, trúc, sản phẩm dệt hay sọt nan, ghi chép ngày xưa (viết, bàn tính, sọt...)", category: "Động vật & Thực vật" },
    { char: "马", pinyin: "mǎ", vietnamese: "Bộ Mã", meaning: "Con ngựa, các xe cộ thồ hàng đi đường dài xa xôi (cưỡi, mắng, đồn bốt...)", category: "Động vật & Thực vật" },
    { char: "犭 / 犬", pinyin: "quǎn", vietnamese: "Bộ Khuyển", meaning: "Động vật thú bốn chân săn bắt nguy hiểm rừng xanh (chó, mèo, sói, khốn khó...)", category: "Động vật & Thực vật" },
    { char: "虫", pinyin: "chóng", vietnamese: "Bộ Trùng", meaning: "Côn trùng sâu bọ, loài bò sát máu lạnh hay lưỡng cư (ong, rắn, ếch, muỗi...)", category: "Động vật & Thực vật" },
    { char: "鱼", pinyin: "yú", vietnamese: "Bộ Ngư", meaning: "Loài cá sống dưới nước có vảy, thủy sản nói chung (cá thu, cá hồi, mực...)", category: "Động vật & Thực vật" },
    { char: "鸟", pinyin: "niǎo", vietnamese: "Bộ Điểu", meaning: "Loài chim có lông vũ dài bay lượn trên cao (gà, vịt, cú, bồ câu...)", category: "Động vật & Thực vật" },

    // Theme 4: Vật dụng & Cuộc sống
    { char: "刂 / 刀", pinyin: "dāo", vietnamese: "Bộ Đao", meaning: "Con dao, vũ khí, các hành động cắt bôi gọt phân thớ sắc lạnh (cắt, khía, khắc...)", category: "Vật dụng & Cuộc sống" },
    { char: "门", pinyin: "mén", vietnamese: "Bộ Môn", meaning: "Cánh cửa lớn, phòng ốc nơi kiểm soát không gian sinh hoạt ra vào (đóng, mở, hỏi han...)", category: "Vật dụng & Cuộc sống" },
    { char: "车", pinyin: "chē", vietnamese: "Bộ Xa", meaning: "Xe cộ, phương tiện lưu thông vận tải bằng bánh cơ học (tàu hỏa, ô tô...)", category: "Vật dụng & Cuộc sống" },
    { char: "钅 / 金", pinyin: "jīn", vietnamese: "Bộ Kim", meaning: "Kim loại quý, tiền tệ, vàng bạc kho báu, đồ nhôm thép cơ khí (tiền, sắt, thép...)", category: "Vật dụng & Cuộc sống" },
    { char: "讠 / 言", pinyin: "yán", vietnamese: "Bộ Ngôn", meaning: "Lời nói, đối thoại giao tiếp bằng thanh âm hoặc dịch từ ngữ (nói, đọc sách, dịch...)", category: "Vật dụng & Cuộc sống" },
    { char: "衣 / 衤", pinyin: "yī", vietnamese: "Bộ Y", meaning: "Trang phục áo quần thắt lưng che chắn giữ nhiệt người (áo khoác, quần, tay áo...)", category: "Vật dụng & Cuộc sống" },
    { char: "饣 / 食", pinyin: "shí", vietnamese: "Bộ Thực", meaning: "Thức ăn, dưỡng chất ẩm thực, quá trình đói no ăn (bánh bao, no ấm, đói...)", category: "Vật dụng & Cuộc sống" },
    { char: "纟 / 糸", pinyin: "mì", vietnamese: "Bộ Mịch", meaning: "Sợi tơ dài, sợi chỉ thêu ren dây dệt lụa liên kết chặt chẽ (màu hồng, xanh dệt...)", category: "Vật dụng & Cuộc sống" }
  ],
  measureWords: [
    { char: "个", pinyin: "gè", usage: "Lượng từ phổ biến nhất, dùng cho người, vật chung chung.", example: "一个人 (một người), 一个苹果 (một quả táo)" },
    { char: "只", pinyin: "zhī", usage: "Dùng cho động vật nhỏ, một chiếc của cặp (tay, mắt).", example: "一只猫 (một con mèo)" },
    { char: "本", pinyin: "běn", usage: "Dùng cho sách, vở, tạp chí.", example: "一本书 (một quyển sách)" },
    { char: "辆", pinyin: "liàng", usage: "Dùng cho xe cộ.", example: "一辆车 (một chiếc xe)" },
    { char: "张", pinyin: "zhāng", usage: "Dùng cho vật phẳng (giấy, bàn, giường, vé).", example: "一张纸 (một tờ giấy)" },
    { char: "件", pinyin: "jiàn", usage: "Dùng cho quần áo, sự việc.", example: "一件衣服 (một bộ quần áo)" },
    { char: "双", pinyin: "shuāng", usage: "Dùng cho đôi, cặp.", example: "一双筷子 (một đôi đũa)" },
    { char: "杯", pinyin: "bēi", usage: "Cốc, ly.", example: "一杯茶 (một ly trà)" },
  ],
  patterns: [
    { structure: "A + 是 + B", usage: "A là B (câu khẳng định)", example: "我是越南人 (Tôi là người Việt Nam)" },
    { structure: "A + 不 + Động từ/Tính từ", usage: "Phủ định (không)", example: "我不去 (Tôi không đi)" },
    { structure: "A + 在 + Địa điểm", usage: "A đang ở đâu", example: "我在家 (Tôi ở nhà)" },
    { structure: "太 + Tính từ + 了", usage: "Quá... rồi (biểu cảm)", example: "太好了 (Tốt quá rồi)" },
    { structure: "Động từ + 一下", usage: "Làm thử cái gì đó một chút", example: "看一下 (Xem một chút)" },
    { structure: "因为...所以...", usage: "Bởi vì... cho nên...", example: "因为下雨，所以我不去 (Vì mưa nên tôi không đi)" },
    { structure: "虽然...但是...", usage: "Tuy... nhưng...", example: "虽然很难，但是我喜欢 (Tuy khó nhưng tôi thích)" },
    { structure: "一边...一边...", usage: "Vừa... vừa...", example: "一边吃饭，一边看电视 (Vừa ăn cơm vừa xem tivi)" },
  ]
};

export const MOCK_HSK_DATA: HSKData = {
  [HSKLevel.HSK1]: [
    {
      id: 1,
      title: "Bài 1: Giao tiếp & Chào hỏi cơ bản",
      description: "Học cách chào hỏi, hỏi thăm và tự giới thiệu tên họ cơ bản bằng tiếng Trung.",
      vocab: [
        { id: "1-1", simplified: "你好", traditional: "你好", pinyin: "nǐ hǎo", vietnamese: "Xin chào" },
        { id: "1-2", simplified: "我", traditional: "我", pinyin: "wǒ", vietnamese: "Tôi, tớ, mình" },
        { id: "1-3", simplified: "叫", traditional: "叫", pinyin: "jiào", vietnamese: "Tên là, gọi là" },
        { id: "1-4", simplified: "什么", traditional: "什麼", pinyin: "shén me", vietnamese: "Cái gì" },
        { id: "1-5", simplified: "名字", traditional: "名字", pinyin: "míng zi", vietnamese: "Tên" },
        { id: "1-6", simplified: "是", traditional: "是", pinyin: "shì", vietnamese: "Là" },
        { id: "1-7", simplified: "越南人", traditional: "越南人", pinyin: "yuè nán rén", vietnamese: "Người Việt Nam" }
      ],
      grammar: [
        {
          title: "Định nghĩa câu khẳng định với '是' (Là)",
          structure: "Chủ ngữ (S) + 是 (shì) + Tân ngữ (O)",
          explanation: "Dùng để biểu thị mối quan hệ tương đồng giữa chủ ngữ và tân ngữ, tương tự như động từ 'to be' trong tiếng Anh hay 'là' trong tiếng Việt.",
          examples: [
            { simplified: "我是越南人", traditional: "我是越南人", pinyin: "Wǒ [shì] yuè nán rén", vietnamese: "Tôi là người Việt Nam." },
            { simplified: "他是中国人", traditional: "他是中國人", pinyin: "Tā [shì] zhōng guó rén", vietnamese: "Anh ấy là người Trung Quốc." }
          ]
        },
        {
          title: "Cách hỏi tên bằng mẫu câu đại từ nghi vấn '什么'",
          structure: "Chủ ngữ (S) + 叫 (jiào) + 什么 (shénme) + 名字 (míngzi) ?",
          explanation: "Trong tiếng Trung, câu hỏi có đại từ nghi vấn giữ nguyên vị trí ngữ pháp của thành phần cần hỏi, không đảo lên đầu câu.",
          examples: [
            { simplified: "你叫什么名字？", traditional: "你叫什麼名字？", pinyin: "Nǐ jiào shén me míng zi?", vietnamese: "Bạn tên là gì?" }
          ]
        }
      ],
      writingGuides: [
        {
          character: "你",
          strokesCount: 7,
          strokeOrderRules: ["Trái trước phải sau", "Phẩy trước mác sau"],
          meaningOfComponents: "Bên trái là bộ Nhân đứng (亻) biểu thị người, bên phải là chữ Nhĩ (尔) chỉ đại từ ngôi thứ hai."
        },
        {
          character: "我",
          strokesCount: 7,
          strokeOrderRules: ["Ngang trước sổ gập", "Từ trên xuống dưới"],
          meaningOfComponents: "Biểu tượng một thứ khí giới cổ, nay có nghĩa chỉ bản thân mình (Tôi / Ta)."
        }
      ],
      quizzes: [
        {
          id: "1-1-q1",
          type: "choice",
          question: "Đâu là phát âm chính xác của cụm từ '你好'?",
          options: ["nǐ hǎo", "lí hǎo", "wǒ hǎo", "mí hǎo"],
          answer: "nǐ hǎo",
          explanation: "Từ '你' mang thanh 3 kết hợp với '好' thanh 3, thanh 3 thứ nhất biến điệu thành thanh 2 đọc là 'nǐ hǎo'."
        },
        {
          id: "1-1-q2",
          type: "blank",
          question: "Điền từ thích hợp vào chỗ trống để tạo thành câu 'Tôi là người Việt Nam': 我 ___ 越南人。",
          answer: "是",
          explanation: "Động từ '是' đóng vai trò liên kết chủ ngữ '我' (Tôi) và tân ngữ '越南人' (Người Việt Nam)."
        },
        {
          id: "1-1-q3",
          type: "reorder",
          question: "Sắp xếp các khối từ sau để tạo thành câu hỏi tên hoàn chỉnh:",
          answer: "你叫什么名字",
          sentenceParts: ["叫", "名字", "ni", "你", "什么"],
          explanation: "Cấu trúc đúng là 'Chủ ngữ + 叫 + 什么 + 名字' -> 'ni' dư ra."
        }
      ]
    },
    {
      id: 2,
      title: "Bài 2: Số đếm & Tuổi tác gia đình",
      description: "Học đếm từ 1 đến 10, cấu trúc hỏi tuổi và giới thiệu các thành viên cơ bản trong gia đình.",
      vocab: [
        { id: "1-2-1", simplified: "一", traditional: "一", pinyin: "yī", vietnamese: "Một" },
        { id: "1-2-2", simplified: "二", traditional: "二", pinyin: "èr", vietnamese: "Hai" },
        { id: "1-2-3", simplified: "三", traditional: "三", pinyin: "sān", vietnamese: "Ba" },
        { id: "1-2-4", simplified: "十", traditional: "十", pinyin: "shí", vietnamese: "Mười" },
        { id: "1-2-5", simplified: "爸爸", traditional: "爸爸", pinyin: "bà ba", vietnamese: "Bố (ba)" },
        { id: "1-2-6", simplified: "妈妈", traditional: "媽媽", pinyin: "mā ma", vietnamese: "Mẹ (má)" },
        { id: "1-2-7", simplified: "家", traditional: "家", pinyin: "jiā", vietnamese: "Nhà, gia đình" },
        { id: "1-2-8", simplified: "有", traditional: "有", pinyin: "yǒu", vietnamese: "Có" }
      ],
      grammar: [
        {
          title: "Sử dụng động từ sở hữu '有' (Có)",
          structure: "S + 有 (yǒu) + Danh từ (O)",
          explanation: "Được dùng để nói về việc sở hữu cái gì đó hoặc số lượng thành viên/vật dụng có trong không gian/thuộc chủ thể. Khẩu ngữ phủ định bắt buộc phải dùng '没有' (không có).",
          examples: [
            { simplified: "我家有爸爸妈妈。", traditional: "我家有爸爸媽媽。", pinyin: "Wǒ jiā yǒu bàba māma.", vietnamese: "Gia đình tôi có bố và mẹ." },
            { simplified: "我没有爸爸。", traditional: "我沒有爸爸。", pinyin: "Wǒ méiyǒu bàba.", vietnamese: "Tôi không có bố (ví dụ mẫu câu)." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "家",
          strokesCount: 10,
          strokeOrderRules: ["Trên trước dưới sau", "Giữa trước hai bên sau"],
          meaningOfComponents: "Bên trên là bộ Miên (宀 - mái nhà), bên dưới là bộ Thệ (豕 - con heo). Ngày xưa nhà ở nuôi heo biểu đạt sự sum vầy thịnh vượng."
        }
      ],
      quizzes: [
        {
          id: "1-2-q1",
          type: "choice",
          question: "Từ nào sau đây có nghĩa là 'nhà, gia đình'?",
          options: ["家 (jiā)", "爸爸 (bàba)", "有 (yǒu)", "三 (sān)"],
          answer: "家 (jiā)",
          explanation: "Chữ '家' (pinyin: jiā) nghĩa là ngôi nhà, gia đình."
        },
        {
          id: "1-2-q2",
          type: "blank",
          question: "Phủ định của động từ 'Lock' là gì? Điền vào chỗ trống: 我 ___ 有。",
          answer: "没",
          explanation: "Khác với các động từ khác dùng '不' để phủ định, riêng động từ 'Yǒu' bắt buộc phải dùng 'Méi' để tạo thành 'Không có' (没有)."
        }
      ]
    },
    {
      id: 3,
      title: "Bài 3: Ngày tháng & Thứ ngày tuần tự",
      description: "Làm quen với mốc thời gian ngày, tháng, năm cơ bản và học cách hẹn gặp, trình bày lịch trình hoạt động.",
      vocab: [
        { id: "1-3-1", simplified: "今天", traditional: "今天", pinyin: "jīn tiān", vietnamese: "Hôm nay" },
        { id: "1-3-2", simplified: "明天", traditional: "明天", pinyin: "míng tiān", vietnamese: "Ngày mai" },
        { id: "1-3-3", simplified: "星期", traditional: "星期", pinyin: "xīng qī", vietnamese: "Thứ, tuần" },
        { id: "1-3-4", simplified: "月", traditional: "月", pinyin: "yuè", vietnamese: "Tháng" },
        { id: "1-3-5", simplified: "号", traditional: "號", pinyin: "hào", vietnamese: "Ngày, số mốc" },
        { id: "1-3-6", simplified: "去", traditional: "去", pinyin: "qù", vietnamese: "Đi tới" },
        { id: "1-3-7", simplified: "学校", traditional: "學校", pinyin: "xué xiào", vietnamese: "Trường học" }
      ],
      grammar: [
        {
          title: "Trạng ngữ chỉ thời gian đứng trước động từ chính",
          structure: "Chủ ngữ (S) + Trạng ngữ thời gian + Động từ + Tân ngữ",
          explanation: "Trong tiếng Trung, trạng ngữ chỉ thời gian luôn đứng trước động từ. Nó có thể đứng trước hoặc sau chủ ngữ trực tiếp, tuyệt đối không đứng ở cuối câu.",
          examples: [
            { simplified: "我今天去学校。", traditional: "我今天去學校。", pinyin: "Wǒ jīntiān qù xuéxiào.", vietnamese: "Hôm nay tôi đến trường học." },
            { simplified: "明天我去你家。", traditional: "明天我去你家。", pinyin: "Míngtiān wǒ qù nǐ jiā.", vietnamese: "Ngày mai tôi đi đến nhà bạn." }
          ]
        },
        {
          title: "Cách hỏi thứ trong tuần bằng '星期几'",
          structure: "S (Thời gian) + 星期几 (xīngqījǐ)?",
          explanation: "Đặt từ nghi vấn '几' vào sau từ '星期' để hỏi hôm nay là thứ mấy.",
          examples: [
            { simplified: "今天星期几？", traditional: "今天星期幾？", pinyin: "jīntiān xīngqījǐ?", vietnamese: "Hôm nay thứ mấy?" }
          ]
        }
      ],
      writingGuides: [
        {
          character: "明",
          strokesCount: 8,
          strokeOrderRules: ["Trái trước phải sau", "Từ trái qua phải"],
          meaningOfComponents: "Sự kết hợp giữa bộ Nhật (日 - mặt trời) bên trái và bộ Nguyệt (月 - mặt trăng) bên phải tạo thành sự sáng bừng, xán lạn (Minh)."
        },
        {
          character: "去",
          strokesCount: 5,
          strokeOrderRules: ["Ngang trước sổ dọc sau", "Nét chấm phía dưới cuối"],
          meaningOfComponents: "Ý nghĩa từ biểu tượng cổ là rời xa ngôi nhà để tiến bước đi ra ngoài dấn thân mới."
        }
      ],
      quizzes: [
        {
          id: "1-3-q1",
          type: "choice",
          question: "Đâu là nghĩa tiếng Việt của từ '学校'?",
          options: ["Trường học", "Nhà riêng", "Bệnh viện", "Công viên"],
          answer: "Trường học",
          explanation: "Chữ '学校' (xuéxiào) có nghĩa là học đường, trường học."
        },
        {
          id: "1-3-q2",
          type: "blank",
          question: "Sắp xếp ngày tháng: Ngày 12 tháng 5 sẽ được nói là 5月___号。",
          answer: "12",
          explanation: "Quy tắc nói ngày tháng năm của Trung Quốc luôn sắp xếp từ lớn đến nhỏ: Tháng (月) viết trước, Ngày (号/日) viết sau."
        }
      ]
    }
  ],
  [HSKLevel.HSK2]: [
    {
      id: 1,
      title: "Bài 1: Diễn đạt Thời gian & Giờ giấc",
      description: "Nhận biết thời gian trong ngày và học cách hỏi, trả lời giờ giấc, thói quen sinh hoạt cơ bản.",
      vocab: [
        { id: "2-1-1", simplified: "现在", traditional: "現在", pinyin: "xiàn zài", vietnamese: "Bây giờ" },
        { id: "2-1-2", simplified: "点", traditional: "點", pinyin: "diǎn", vietnamese: "Giờ (đồng hồ)" },
        { id: "2-1-3", simplified: "分", traditional: "分", pinyin: "fēn", vietnamese: "Phút" },
        { id: "2-1-4", simplified: "几点", traditional: "幾點", pinyin: "jǐ diǎn", vietnamese: "Mấy giờ" },
        { id: "2-1-5", simplified: "吃饭", traditional: "吃飯", pinyin: "chī fàn", vietnamese: "Ăn cơm" }
      ],
      grammar: [
        {
          title: "Cách biểu đạt thời gian trong tiếng Trung",
          structure: "Giờ + 点 (diǎn) [+ Số phút + 分 (fēn)]",
          explanation: "Khi nói mốc giờ chẵn hoặc lẻ, ta xếp theo trình tự lớn tới nhỏ. Trạng ngữ thời gian đứng trước động từ chính.",
          examples: [
            { simplified: "现在是八点二十分。", traditional: "現在是八點二十分。", pinyin: "Xiànzài shì bā diǎn èrshí fēn.", vietnamese: "Bây giờ là 8 giờ 20 phút." },
            { simplified: "我八点吃饭。", traditional: "我八點吃飯。", pinyin: "Wǒ bā diǎn chīfàn.", vietnamese: "Tôi ăn cơm lúc 8 giờ." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "点",
          strokesCount: 9,
          strokeOrderRules: ["Trên trước dưới sau", "Trái qua phải (cho bộ hỏa dưới)"],
          meaningOfComponents: "Gồm chữ Chiếm/Chiêm (占) ở trên và bộ Hỏa nằm (灬) ở dưới."
        }
      ],
      quizzes: [
        {
          id: "2-1-q1",
          type: "choice",
          question: "Cụm từ nào biểu thị mốc thời gian 'Mấy giờ'?",
          options: ["几点 (jǐ diǎn)", "现在 (xiànzài)", "吃饭 (chīfàn)", "十分 (shí fēn)"],
          answer: "几点 (jǐ diǎn)",
          explanation: "Từ '几' là mấy, '点' là giờ. Câu hỏi '几点' dùng hỏi thời gian."
        },
        {
          id: "2-1-q2",
          type: "reorder",
          question: "Sắp xếp cấu trúc chỉ mốc thời gian 'Bây giờ là 9 giờ':",
          answer: "现在是九点",
          sentenceParts: ["九点", "现在", "是"],
          explanation: "Thời gian hoặc danh từ chỉ thời gian thường đứng ở phần vị trí chủ ngữ/đầu câu: 现在 (bây giờ) + 是 (là) + 九点 (9 giờ)."
        }
      ]
    },
    {
      id: 2,
      title: "Bài 2: Mua sắm & Hỏi giá cả",
      description: "Thực hành giao tiếp đặt câu hỏi mua sắm, học thêm từ vựng về tiền tệ, khen chê đắt rẻ.",
      vocab: [
        { id: "2-2-1", simplified: "买", traditional: "買", pinyin: "mǎi", vietnamese: "Mua" },
        { id: "2-2-2", simplified: "钱", traditional: "錢", pinyin: "qián", vietnamese: "Tiền" },
        { id: "2-2-3", simplified: "贵", traditional: "貴", pinyin: "guì", vietnamese: "Đắt, quý" },
        { id: "2-2-4", simplified: "苹果", traditional: "蘋果", pinyin: "píng guǒ", vietnamese: "Trái táo" },
        { id: "2-2-5", simplified: "多少", traditional: "多少", pinyin: "duō shao", vietnamese: "Bao nhiêu" }
      ],
      grammar: [
        {
          title: "Câu hỏi số lượng/giá cả với '多少'",
          structure: "Danh từ + 多少钱 (duōshao qián) ?",
          explanation: "Khác với '几' dùng cho số lượng nhỏ hơn 10 (và thường cần bắt buộc có lượng từ), đại từ '多少' dùng cho số lượng không giới hạn và không bắt buộc đi kèm lượng từ.",
          examples: [
            { simplified: "苹果多少钱？", traditional: "蘋果多少錢？", pinyin: "Píngguǒ duōshao qián?", vietnamese: "Táo bao nhiêu tiền?" }
          ]
        }
      ],
      writingGuides: [
        {
          character: "买",
          strokesCount: 6,
          strokeOrderRules: ["Ngang móc dưới trước", "Trái qua phải"],
          meaningOfComponents: "Chữ giản thể giản lược từ bộ Bối (tiền bạc) bên dưới, thay vào đó là nét ngang móc."
        }
      ],
      quizzes: [
        {
          id: "2-2-q1",
          type: "blank",
          question: "Từ biểu thị ý nghĩa muốn phủ định 'Không đắt': 不 ___ !",
          answer: "贵",
          explanation: "'贵' nghĩa là đắt. Kết hợp với từ phủ định '不' tạo thành '不贵' nghĩa là Không đắt."
        }
      ]
    },
    {
      id: 3,
      title: "Bài 3: Di chuyển, Giao thông & Phương hướng",
      description: "Học cách đi lại bằng các loại phương tiện khác nhau và diễn đạt các mốc phương hướng như trái, phải, trước, sau.",
      vocab: [
        { id: "2-3-1", simplified: "走路", traditional: "走路", pinyin: "zǒu lù", vietnamese: "Đi bộ, đi dạo" },
        { id: "2-3-2", simplified: "坐", traditional: "坐", pinyin: "zuò", vietnamese: "Ngồi, đi xe (tàu, máy bay)" },
        { id: "2-3-3", simplified: "飞机", traditional: "飛機", pinyin: "fēi jī", vietnamese: "Máy bay" },
        { id: "2-3-4", simplified: "火车", traditional: "火車", pinyin: "huǒ chē", vietnamese: "Tàu hỏa" },
        { id: "2-3-5", simplified: "左边", traditional: "左邊", pinyin: "zuǒ bian", vietnamese: "Phía bên trái" },
        { id: "2-3-6", simplified: "右边", traditional: "右邊", pinyin: "yòu bian", vietnamese: "Phía bên phải" }
      ],
      grammar: [
        {
          title: "Cách dùng động từ '坐' (Đi phương tiện công cộng)",
          structure: "坐 (zuò) + Phương tiện giao thông (xe/máy bay) + 去 (qù) + Địa điểm",
          explanation: "Người Trung Quốc dùng '坐' (ngồi) để biểu thị việc di chuyển bằng các loại phương tiện công cộng cỡ rộng, loại có chỗ ngồi lái hộ.",
          examples: [
            { simplified: "我坐火车去北京。", traditional: "我坐火車去北京。", pinyin: "Wǒ zuò huǒchē qù Běijīng.", vietnamese: "Tôi đi tàu hỏa tới Bắc Kinh." },
            { simplified: "大家坐飞机去旅游。", traditional: "大家坐飛機去旅遊。", pinyin: "Dàjiā zuò fēijī qù lǚyóu.", vietnamese: "Mọi người đi máy bay đi du lịch." }
          ]
        },
        {
          title: "Cách dùng từ chỉ phương hướng định vị",
          structure: "Danh từ (N) + ...边 (bian)",
          explanation: "Chỉ định hướng định vị đông, tây, nam, bắc, trái, phải trong không gian.",
          examples: [
            { simplified: "学校在左边。", traditional: "學校在左邊。", pinyin: "Xuéxiào zài zuǒbian.", vietnamese: "Trường học nằm ở phía bên trái." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "车",
          strokesCount: 4,
          strokeOrderRules: ["Ngang trước sổ sau", "Ngang gập móc cuối"],
          meaningOfComponents: "Cổ tự vẽ hình một chiếc xe bò bốn bánh nhìn từ phía trực diện trên không gian."
        },
        {
          character: "坐",
          strokesCount: 7,
          strokeOrderRules: ["Bên trái trước, phải sau", "Ngang dài cuối cùng"],
          meaningOfComponents: "Vẽ hai bóng người (人) ngồi quây quần tán gẫu trên gò đất (土)."
        }
      ],
      quizzes: [
        {
          id: "2-3-q1",
          type: "choice",
          question: "Đâu là từ dùng cho 'Máy bay'?",
          options: ["飞机 (fēijī)", "火车 (huǒchē)", "车子 (chēzi)", "走路 (zǒulù)"],
          answer: "飞机 (fēijī)",
          explanation: "'飞机' trong đó '飞' nghĩa là bay, '机' nghĩa là động cơ/máy."
        },
        {
          id: "2-3-q2",
          type: "blank",
          question: "Điền từ phương hướng 'Bên phải': 学校 ở ___边 (yòubian)。",
          answer: "右",
          explanation: "Chữ '右' (hữu) là bên phải, đọc là 'yòu'."
        }
      ]
    }
  ],
  [HSKLevel.HSK3]: [
    {
      id: 1,
      title: "Bài 1: Dự định cho cuối tuần",
      description: "Học cách lập kế hoạch, hỏi han và rủ rê bạn bè tham gia các hoạt động vui chơi giải trí.",
      vocab: [
        { id: "3-1-1", simplified: "周末", traditional: "週末", pinyin: "zhōu mò", vietnamese: "Cuối tuần" },
        { id: "3-1-2", simplified: "打算", traditional: "打算", pinyin: "dǎ suàn", vietnamese: "Dự định, tính toán" },
        { id: "3-1-3", simplified: "跟", traditional: "跟", pinyin: "gēn", vietnamese: "Cùng, theo, với" },
        { id: "3-1-4", simplified: "一直", traditional: "一直", pinyin: "yì zhí", vietnamese: "Luôn luôn, thẳng" }
      ],
      grammar: [
        {
          title: "Cấu trúc giới từ '跟' (Cùng với ai)",
          structure: "A + 跟 (gēn) + B + Động từ / Cụm từ",
          explanation: "Giới từ '跟' chỉ hành động cùng đồng hành, liên kết đối tượng nhân vật làm việc chung.",
          examples: [
            { simplified: "我跟朋友去买苹果。", traditional: "I跟朋友去買蘋果。", pinyin: "Wǒ gēn péngyou qù mǎi píngguǒ.", vietnamese: "Tôi cùng bạn đi mua táo." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "跟",
          strokesCount: 13,
          strokeOrderRules: ["Trái trước phải sau", "Bộ Túc viết trước, Chữ Cấn viết sau"],
          meaningOfComponents: "Bên trái là bộ Túc (足 - cái chân) liên quan tới việc di chuyển bám đuôi, bên phải là chữ Cấn (艮)."
        }
      ],
      quizzes: [
        {
          id: "3-1-q1",
          type: "choice",
          question: "Đâu là nghĩa thích hợp nhất của động từ '打算'?",
          options: ["Dự định", "Đi chơi", "Mua sắm", "Ăn tối"],
          answer: "Dự định",
          explanation: "'打算' (dǎsuàn) ngoài nghĩa tính toán còn mang nghĩa chủ đạo là dự định làm việc gì."
        }
      ]
    },
    {
      id: 2,
      title: "Bài 2: Giải trí & Sở thích cá nhân",
      description: "Chia sẻ về thói quen cá nhân như chơi game, chơi thể thao, làm bài tập.",
      vocab: [
        { id: "3-2-1", simplified: "游戏", traditional: "遊戲", pinyin: "yóu xì", vietnamese: "Trò chơi, game" },
        { id: "3-2-2", simplified: "作业", traditional: "作業", pinyin: "zuò yè", vietnamese: "Bài tập" },
        { id: "3-2-3", simplified: "着急", traditional: "著急", pinyin: "zháo jí", vietnamese: "Lo lắng, vội vã" }
      ],
      grammar: [
        {
          title: "Sử dụng tính từ bổ ngữ '着急'",
          structure: "别 + 着急 (zháojí) / 极了 (jíle)",
          explanation: "Biểu thị tâm trạng bồn chồn, nôn nóng hoặc khuyên ngăn không được giận dữ, căng thẳng.",
          examples: [
            { simplified: "你别着急，作业做完了。", traditional: "你別著急，作業做完了。", pinyin: "Nǐ bié zháojí, zuòyè zuò wán le.", vietnamese: "Bạn đừng vội/đừng lo, bài tập làm xong rồi." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "业",
          strokesCount: 5,
          strokeOrderRules: ["Giữa trước hai bên sau", "Dọc lửng trước"],
          meaningOfComponents: "Chữ biểu thị mặt bằng dụng cụ dệt vải ngày xưa, nay đóng vai trò nghĩa là sự nghiệp, tổ chức."
        }
      ],
      quizzes: [
        {
          id: "3-2-q1",
          type: "blank",
          question: "Điền từ có nghĩa là 'Game/Trò chơi' viết giản thể: 我喜欢玩___。",
          answer: "游戏",
          explanation: "Từ '游戏' (yóuxì) có nghĩa là trò chơi giải trí."
        }
      ]
    },
    {
      id: 3,
      title: "Bài 3: Du lịch & Thời tiết bốn mùa",
      description: "Thuyết trình về các mùa yêu quý của bản thân cùng đặc điểm nhiệt độ thời tiết gió, tuyết, mưa bão.",
      vocab: [
        { id: "3-3-1", simplified: "旅游", traditional: "旅遊", pinyin: "lǚ yóu", vietnamese: "Du lịch, lữ hành" },
        { id: "3-3-2", simplified: "季节", traditional: "季節", pinyin: "jì jié", vietnamese: "Mùa trong năm" },
        { id: "3-3-3", simplified: "春天", traditional: "春天", pinyin: "chūn tiān", vietnamese: "Mùa xuân" },
        { id: "3-3-4", simplified: "刮风", traditional: "刮風", pinyin: "guā fēng", vietnamese: "Gió thổi, nổi bão" },
        { id: "3-3-5", simplified: "比", traditional: "比", pinyin: "bǐ", vietnamese: "So sánh, so với" },
        { id: "3-3-6", simplified: "觉得", traditional: "覺得", pinyin: "jué de", vietnamese: "Cảm thấy" }
      ],
      grammar: [
        {
          title: "Cấu trúc câu so sánh cơ bản với '比'",
          structure: "Đối tượng A + 比 (bǐ) + Đối tượng B + Tính từ (Adj)",
          explanation: "Sử dụng '比' để đối so sánh chênh lệch giữa hai phẩm chất thuộc tính đối tượng.",
          examples: [
            { simplified: "今天比昨天冷。", traditional: "今天比昨天冷。", pinyin: "Jīntiān bǐ zuótiān lěng.", vietnamese: "Hôm nay lạnh hơn hôm qua." },
            { simplified: "我的汉字比你写得好。", traditional: "我的漢字比你寫得好。", pinyin: "Wǒ de hànzì bǐ nǐ xiě de hǎo.", vietnamese: "Chữ Hán của tôi viết tốt hơn bạn." }
          ]
        },
        {
          title: "Bổ ngữ trạng thái chỉ mức độ biểu cảm '得'",
          structure: "Động từ (V) + 得 (de) + Trạng từ + Tính từ",
          explanation: "Đánh giá mức độ hoàn thành hay tình cảm chân thực của một hành động đã/đang xảy ra.",
          examples: [
            { simplified: "他跑得非常快。", traditional: "他跑得非常快。", pinyin: "Tā pǎo de fēicháng kuài.", vietnamese: "Anh ấy chạy vô cùng nhanh." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "春",
          strokesCount: 9,
          strokeOrderRules: ["Ngang ngang ngang từ trên xuống", "Đặt bộ Nhật (日) ở đáy dưới cùng"],
          meaningOfComponents: "Cây cỏ nảy mầm rực rỡ dưới ánh nắng ấm của ban mai mặt trời sau chuỗi ngày tuyết giá đông."
        },
        {
          character: "比",
          strokesCount: 4,
          strokeOrderRules: ["Trái viết trước, phải bám sau"],
          meaningOfComponents: "Vẽ hai người song song quay mặt nhìn về cùng một hướng để đo đạc mấp mô tương thích cấu hình."
        }
      ],
      quizzes: [
        {
          id: "3-3-q1",
          type: "choice",
          question: "Đâu là nghĩa của tự '季节'?",
          options: ["Mùa trong năm", "Nhiệt độ", "Phong cảnh", "Gió mùa"],
          answer: "Mùa trong năm",
          explanation: "Chữ '季节' (jìjié) có lịch trình là thời tiết các tháng mùa thu hoành hành xuân ấm..."
        },
        {
          id: "3-3-q2",
          type: "reorder",
          question: "Sắp xếp cấu trúc so sánh 'Anh ấy cao hơn tôi':",
          answer: "他比我高",
          sentenceParts: ["我", "高", "他", "比"],
          explanation: "Trật tự câu: S1 (他) + 比 + S2 (我) + Adj (高)."
        }
      ]
    }
  ],
  [HSKLevel.HSK4]: [
    {
      id: 1,
      title: "Bài 1: Tình yêu & Gắn kết cảm xúc",
      description: "Thảo luận về mối quan hệ gia đình, tình yêu, sự sắp xếp an toàn trong cuộc sống hiện đại.",
      vocab: [
        { id: "4-1-1", simplified: "爱情", traditional: "愛情", pinyin: "ài qíng", vietnamese: "Tình yêu" },
        { id: "4-1-2", simplified: "安排", traditional: "安排", pinyin: "ān pái", vietnamese: "Sắp xếp, bố trí" },
        { id: "4-1-3", simplified: "安全", traditional: "安全", pinyin: "ān quán", vietnamese: "An toàn" }
      ],
      grammar: [
        {
          title: "Sử dụng danh từ có ý nghĩa trừu tượng '爱情'",
          structure: "A + 和 + B + 的 + 爱情",
          explanation: "Nói về mối tình sâu đậm hoặc sự khăng khít trọn vẹn của hai chủ thể trong cuộc sống hôn nhân.",
          examples: [
            { simplified: "他们的爱情很浪漫。", traditional: "他們的愛情很浪漫。", pinyin: "Tāmen de àiqíng hěn làngmàn.", vietnamese: "Tình yêu của họ thật lãng mạn." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "爱",
          strokesCount: 10,
          strokeOrderRules: ["Trên xuống dưới", "Trái qua phải"],
          meaningOfComponents: "Giản thể lược bộ Tâm (心) ở giữa chữ phồn thể 愛, thay thành nét ngang gập móc."
        }
      ],
      quizzes: [
        {
          id: "4-1-q1",
          type: "choice",
          question: "Đâu là pinyin chính xác của từ sắp xếp, bố trí '安排'?",
          options: ["ān pái", "àn pái", "ān bēn", "àn bǎi"],
          answer: "ān pái",
          explanation: "Nét âm '安' thanh 1 và '排' thanh 2 cấu thành: ān pái."
        }
      ]
    },
    {
      id: 2,
      title: "Bài 2: Tính quy tắc trong công việc",
      description: "Trao đổi các nhiệm vụ, hoàn thành đúng giờ và các điều khoản hoạt động bao gồm.",
      vocab: [
        { id: "4-2-1", simplified: "按时", traditional: "按時", pinyin: "àn shí", vietnamese: "Đúng giờ" },
        { id: "4-2-2", simplified: "按照", traditional: "按照", pinyin: "àn zhào", vietnamese: "Căn cứ theo, dựa vào" },
        { id: "4-2-3", simplified: "包含", traditional: "包含", pinyin: "bāo hán", vietnamese: "Bao gồm, chứa đựng" }
      ],
      grammar: [
        {
          title: "Sử dụng giới từ '按照' chỉ căn cứ hành vi",
          structure: "按照 (ànzhào) + Căn cứ/Quy phạm + S + V",
          explanation: "Chỉ thị mọi người thực hiện hành động dựa theo các quy tắc, chỉ định, tài liệu hoặc lời dặn dò định sẵn.",
          examples: [
            { simplified: "按照安排，我们按时去。", traditional: "按照安排，我們可以按時去。", pinyin: "Ànzhào ānpái, wǒmen ànshí qù.", vietnamese: "Theo như sắp xếp, chúng ta đi đúng giờ." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "照",
          strokesCount: 13,
          strokeOrderRules: ["Trên trước dưới sau", "Giữa trước"],
          meaningOfComponents: "Gồm bộ Nhật (日) ở trên cùng, chữ Chiêu / Triệu (昭) ở giữa và bộ Hỏa nằm (灬) ở đáy."
        }
      ],
      quizzes: [
        {
          id: "4-2-q1",
          type: "reorder",
          question: "Sắp xếp câu 'Chúng tôi hoàn thành đúng giờ':",
          answer: "我们按时完成",
          sentenceParts: ["完成", "我们", "按时"],
          explanation: "Trạng từ chỉ phương thức '按时' (đúng giờ) đứng trước động từ '完成' (hoàn thành): 主语 + 状语 + 动词."
        }
      ]
    },
    {
      id: 3,
      title: "Bài 3: Phỏng vấn xin việc & Sự tự tin",
      description: "Học các từ vựng nghiệp vụ hành chính nhân sự, diễn tả tâm thái tự tin khi ứng tuyển vào các công ty đa quốc gia.",
      vocab: [
        { id: "4-3-1", simplified: "面试", traditional: "面試", pinyin: "miàn shì", vietnamese: "Phỏng vấn" },
        { id: "4-3-2", simplified: "专业", traditional: "專業", pinyin: "zhuān yè", vietnamese: "Chuyên ngành, chuyên nghiệp" },
        { id: "4-3-3", simplified: "能够", traditional: "néng gòu", vietnamese: "Có thể, có năng lực" },
        { id: "4-3-4", simplified: "简历", traditional: "簡歷", pinyin: "jiǎn lì", vietnamese: "Sơ yếu lý lịch, CV" },
        { id: "4-3-5", simplified: "信心", traditional: "信心", pinyin: "xìn xīn", vietnamese: "Lòng tin, sự tự tin" },
        { id: "4-3-6", simplified: "挺", traditional: "挺", pinyin: "tǐng", vietnamese: "Khá là, rất" }
      ],
      grammar: [
        {
          title: "Sử dụng phó từ chỉ mức độ thân mật '挺'",
          structure: "挺 (tǐng) + Tính từ (Adj) + 的 (de)",
          explanation: "Được dùng rất rộng rãi trong khẩu ngữ thường ngày thay thế cho '很' để miêu tả đặc điểm tích cực.",
          examples: [
            { simplified: "他的专业水平挺好的。", traditional: "他的專業水平挺好的。", pinyin: "Tā de zhuānyè shuǐpíng tǐng hǎo de.", vietnamese: "Trình độ chuyên môn của anh ấy khá tốt đấy." }
          ]
        },
        {
          title: "Cách áp dụng động từ năng nguyện '能够'",
          structure: "能够 (nénggòu) + Động từ (V)",
          explanation: "Biểu thị năng lực vốn có của bản thân hoặc điều kiện hoàn cảnh khách quan đầy đủ cho phép hành vi diễn ra.",
          examples: [
            { simplified: "我相信自己能够通过面试。", traditional: "我相信自己能够通過面試。", pinyin: "Wǒ xiāngxìn zìjǐ nénggòu tōngguò miànshì.", vietnamese: "Tôi tin tưởng bản thân có thể đỗ phỏng vấn." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "试",
          strokesCount: 8,
          strokeOrderRules: ["Bộ Ngôn viết trước", "Nét mác chéo góc lên sau cùng"],
          meaningOfComponents: "Bên trái là bộ Ngôn (讠- nói), bên phải là chữ Thức (式 - quy chế khuôn mẫu), thể hiện rà soát khả năng tương chuẩn."
        },
        {
          character: "信",
          strokesCount: 9,
          strokeOrderRules: ["Trái trước phải sau", "Ngang trên kéo dài dẹp"],
          meaningOfComponents: "Sự cấu kết giữa con người (人) phát ra lời nói chất lượng (言) tạo nên chữ tín, lòng tin vững bền."
        }
      ],
      quizzes: [
        {
          id: "4-3-q1",
          type: "choice",
          question: "Đâu là nghĩa của danh từ '简历'?",
          options: ["Sơ yếu lý lịch (CV)", "Kết quả thi", "Bảng giá cả", "Hợp đồng lao động"],
          answer: "Sơ yếu lý lịch (CV)",
          explanation: "'简历' trong đó '简' là đơn giản tinh lọc, '历' là lịch sử kinh nghiệm dời trải."
        },
        {
          id: "4-3-q2",
          type: "blank",
          question: "Điền từ mức độ tương đương 'khá là đắt': ___ 贵的 (tǐng guì de)。",
          answer: "挺",
          explanation: "Cấu trúc '挺...的' thể hiện mức độ đánh giá cảm thán khẩu ngữ: 挺贵的 (Khá đắt đấy)."
        }
      ]
    }
  ],
  [HSKLevel.HSK5]: [
    {
      id: 1,
      title: "Bài 1: Triết lý Cuộc sống & Sự Trân trọng",
      description: "Thảo luận về tâm lý, an ủi con người và nắm bắt lấy cơ hội vàng để bứt phá giới hạn.",
      vocab: [
        { id: "5-1-1", simplified: "爱惜", traditional: "愛惜", pinyin: "ài xī", vietnamese: "Trân trọng, yêu quý" },
        { id: "5-1-2", simplified: "安慰", traditional: "安慰", pinyin: "ān wèi", vietnamese: "An ủi" },
        { id: "5-1-3", simplified: "把握", traditional: "把握", pinyin: "bǎ wò", vietnamese: "Nắm giữ, nắm chặt, bảo đảm" }
      ],
      grammar: [
        {
          title: "Khả năng đi kèm của động từ '把握'",
          structure: "把握 + Danh từ chỉ cơ hội/thời cơ (O)",
          explanation: "Nghĩa đen là dùng tay cầm chắc, nghĩa bóng sử dụng thường xuyên trong văn viết chỉ việc chủ động nắm lấy vận may, cơ hội tuyệt vời.",
          examples: [
            { simplified: "我们要把握好这次机会。", traditional: "我們要把握好這次機會。", pinyin: "Wǒmen yào bǎwò hǎo zhè cì jīhuì.", vietnamese: "Chúng ta cần phải nắm giữ tốt cơ hội lần này." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "慰",
          strokesCount: 15,
          strokeOrderRules: ["Trên trước dưới sau", "Bộ Tâm ở đáy"],
          meaningOfComponents: "Bên trên là chữ Uý (尉 - an ủi quân sĩ), bên dưới là bộ Tâm (心) liên quan tấm lòng tình cảm ấm áp."
        }
      ],
      quizzes: [
        {
          id: "5-1-q1",
          type: "choice",
          question: "Nghĩa của từ '爱惜' khác gì so với '普通喜欢'?",
          options: ["Trân trọng, yêu thương giữ gìn tốt", "Chỉ ghét bỏ", "Thấy phiền hà", "Ăn uống vô tội vạ"],
          answer: "Trân trọng, yêu thương giữ gìn tốt",
          explanation: "'爱惜' thường dùng cho thời gian, đồ báu vật, tính mạng: coi trọng và trân quý sử dụng tiết kiệm."
        }
      ]
    },
    {
      id: 2,
      title: "Bài 2: Giao dịch & Quản lý quy trình",
      description: "Các thuật ngữ thương mại nâng cao như làm thủ tục, thủ tục bảo hiểm thương tật, viết báo cáo nghiên cứu.",
      vocab: [
        { id: "5-2-1", simplified: "办理", traditional: "辦理", pinyin: "bàn lǐ", vietnamese: "Giải quyết, làm (thủ tục)" },
        { id: "5-2-2", simplified: "保险", traditional: "保險", pinyin: "bǎo xiǎn", vietnamese: "Bảo hiểm, an toàn chắc chắn" },
        { id: "5-2-3", simplified: "报告", traditional: "報告", pinyin: "bào gào", vietnamese: "Báo cáo" }
      ],
      grammar: [
        {
          title: "Kết hợp cố định của cụm động từ '办理'",
          structure: "办理 + Danh từ chỉ sự vụ/thủ tục hành chính (O)",
          explanation: "Không đi kèm các từ quá chung chung. Chủ yếu dành cho thủ tục ngân hàng, visa du lịch, bảo hiểm y tế, nhập học.",
          examples: [
            { simplified: "我在银行办理业务。", traditional: "我在銀行辦理業務。", pinyin: "Wǒ zài yínháng bànlǐ yèwù.", vietnamese: "Tôi đang làm giao dịch nghiệp vụ tại ngân hàng." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "险",
          strokesCount: 9,
          strokeOrderRules: ["Giản thể từ chữ 險", "Bộ Phụ đứng bên trái"],
          meaningOfComponents: "Bên trái là bộ Phụ (阝- gò đất dốc nguy hiểm), bên phải là chữ Thiêm (佥) chỉ các mỏm núi cao."
        }
      ],
      quizzes: [
        {
          id: "5-2-q1",
          type: "blank",
          question: "Điền từ thích hợp vào chỗ trống 'Làm hợp đồng bảo hiểm mua bán': 办理 ___ 。",
          answer: "保险",
          explanation: "'办理保险' nghĩa là làm các thủ tục hoặc mua dịch vụ bảo hiểm."
        }
      ]
    },
    {
      id: 3,
      title: "Bài 3: Văn hóa trà & Ẩm thực truyền thống",
      description: "Đàm luận về phong vị tao nhã của trà đạo Á Đông, ký hợp đồng cung ứng và tiến hành thương thảo quy mô lớn.",
      vocab: [
        { id: "5-3-1", simplified: "合同", traditional: "合同", pinyin: "hé tong", vietnamese: "Hợp đồng, thỏa ước" },
        { id: "5-3-2", simplified: "谈判", traditional: "談判", pinyin: "tán pàn", vietnamese: "Đàm phán, thương nghị" },
        { id: "5-3-3", simplified: "悠久", traditional: "悠久", pinyin: "yōu jiǔ", vietnamese: "Lâu đời, lâu dài" },
        { id: "5-3-4", simplified: "曾经", traditional: "曾經", pinyin: "céng jīng", vietnamese: "Đã từng, xưa kia" },
        { id: "5-3-5", simplified: "核心", traditional: "核心", pinyin: "hé xīn", vietnamese: "Trọng tâm, cốt lõi" },
        { id: "5-3-6", simplified: "此外", traditional: "此外", pinyin: "cǐ wài", vietnamese: "Ngoài ra, hơn nữa" }
      ],
      grammar: [
        {
          title: "Cách áp dụng phó từ '曾经' chỉ sự trải nghiệm",
          structure: "曾经 (céngjīng) + Động từ (V) + 过 (guò)",
          explanation: "Biểu thị hành động đã từng hoàn thành xong trong quá khứ xa xưa, mang tính kỷ niệm hay bài học lớn.",
          examples: [
            { simplified: "他曾经在中國留学过两年。", traditional: "他曾經在中國留學過兩年。", pinyin: "Tā céngjīng zài Zhōngguó liúxué guò liǎng nián.", vietnamese: "Anh ấy từng du học ở Trung Quốc hai năm." }
          ]
        },
        {
          title: "Sử dụng liên từ chuyển mạch '此外'",
          structure: "Ý kiến thứ nhất. 此外 (cǐwài), Ý kiến bổ sung kiến nghị thêm.",
          explanation: "Kết nối hai câu độc lập nhằm đưa thêm các giải pháp đồng cấp hỗ trợ đắc lực.",
          examples: [
            { simplified: "我们要讨论合同的核心。此外，还要见客户。", traditional: "我們要討論合同的核心。此外，還要見客戶。", pinyin: "Wǒmen yào tǎolùn hétong de héxīn. Cǐwài, hái yào jiàn kèhù.", vietnamese: "Chúng ta cần thảo luận điều khoản cốt lõi của hợp đồng. Ngoài ra, còn cần gặp khách hàng." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "判",
          strokesCount: 7,
          strokeOrderRules: ["Trái viết trước chữ Bán (半)", "Phải viết bộ Đao đứng (刂)"],
          meaningOfComponents: "Cổ tự dùng gọt gỗ chia đều ranh giới chính xác phân xử công bằng (Pháp lý)."
        },
        {
          character: "经",
          strokesCount: 8,
          strokeOrderRules: ["Bộ Mịch dệt viết trước", "Chữ Kính viết sau"],
          meaningOfComponents: "Bọc chỉ dệt kéo dài bền bỉ làm nền móng chuẩn tắc (Kinh điển, kinh nghiệm)."
        }
      ],
      quizzes: [
        {
          id: "5-3-q1",
          type: "choice",
          question: "Đâu là âm đọc của cụm từ lâu đời lâu năm '悠久'?",
          options: ["yōu jiǔ", "yǒu jiǔ", "yóu qiú", "yōu qiū"],
          answer: "yōu jiǔ",
          explanation: "Phát âm thanh 1 và thanh 3 liên hợp: yōu jiǔ."
        },
        {
          id: "5-3-q2",
          type: "blank",
          question: "Điền từ phủ quyết để ký cam kết: Ký kết ___ (hétong - hợp đồng).",
          answer: "合同",
          explanation: "Chữ '合同' dịch là bản hợp đồng giấy trắng mực đen có tính pháp lý."
        }
      ]
    }
  ],
  [HSKLevel.HSK6]: [
    {
      id: 1,
      title: "Bài 1: Giao tiếp tầng sâu xã hội",
      description: "Phân tích tâm lý tinh tế, câu thành ngữ cổ và sắc thái phong thái an tường bình thản.",
      vocab: [
        { id: "6-1-1", simplified: "挨", traditional: "挨", pinyin: "ái", vietnamese: "Chịu đựng, bị (mắng, đói khát)" },
        { id: "6-1-2", simplified: "爱不释手", traditional: "愛不釋手", pinyin: "ài bú shì shǒu", vietnamese: "Yêu thích không muốn buông tay" },
        { id: "6-1-3", simplified: "安详", traditional: "安詳", pinyin: "ān xiáng", vietnamese: "An tường, thư thái ung dung" }
      ],
      grammar: [
        {
          title: "Cách dùng cấu trúc động từ đặc thù '挨' (Bị/Chịu đựng)",
          structure: "挨 + Động từ tiêu cực (mắng, đánh, phạt...)",
          explanation: "Biểu thị trạng thái bị động, gánh lấy những điều không dễ chịu, mang thanh 2, phân biệt với '挨' thanh 1 có nghĩa là đứng kề sát.",
          examples: [
            { simplified: "他今天挨了妈妈的骂。", traditional: "他今天挨了媽媽的罵。", pinyin: "Tā jīntiān ái le māma de mà.", vietnamese: "Hôm nay nó đã bị mẹ mắng một trận tơi bời." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "详",
          strokesCount: 8,
          strokeOrderRules: ["Bộ Ngôn viết trước", "Chữ Dương viết sau"],
          meaningOfComponents: "Bên trái là bộ Ngôn (讠- lời nói lễ nghĩa), bên phải là chữ Dương (羊 - tốt lành tròn trịa, biểu trưng cho sự rõ ràng tốt đẹp)."
        }
      ],
      quizzes: [
        {
          id: "6-1-q1",
          type: "choice",
          question: "Thành ngữ '爱不释手' dùng để ca ngợi điều gì?",
          options: ["Thích thú đến mức cầm mãi không buông tay", "Khinh thường đồ đạc", "Bù đầu việc nhà", "Vứt bỏ rác thải"],
          answer: "Thích thú đến mức cầm mãi không buông tay",
          explanation: "'释' là buông, bỏ ra. '爱不释手' có nghĩa là yêu thích tột độ một cuốn sách hay kỷ vật, lúc nào cũng mân mê cầm giữ."
        }
      ]
    },
    {
      id: 2,
      title: "Bài 2: Tư duy logic & Triết luận học thuật",
      description: "Học các khái niệm ám thị tư duy, sự đắt đỏ xa hoa và giải mã những bí mật bí ẩn của vũ trụ.",
      vocab: [
        { id: "6-2-1", simplified: "暗示", traditional: "暗示", pinyin: "àn shì", vietnamese: "Ám thị, ám chỉ ngầm" },
        { id: "6-2-2", simplified: "昂贵", traditional: "昂貴", pinyin: "áng guì", vietnamese: "Đắt đỏ, xa xỉ" },
        { id: "6-2-3", simplified: "奥秘", traditional: "奧秘", pinyin: "ào mì", vietnamese: "Bí mật sâu kín, sự huyền bí" }
      ],
      grammar: [
        {
          title: "Sự khu biệt giữa Động từ '暗示' và Danh từ '暗示'",
          structure: "S + 暗示 (V) + B | Đưa ra + 暗示 (N)",
          explanation: "Có hai dạng hoạt động ngữ pháp. Một là ngầm ra hiệu/gợi ý một điều gì, cách còn lại ám chỉ lời nhắn gửi sâu xa ẩn giấu.",
          examples: [
            { simplified: "眼神暗示他快走。", traditional: "眼神暗示他快走。", pinyin: "Yǎnshén ànshì tā kuài zǒu.", vietnamese: "Ánh mắt ngầm bảo anh ta mau rời đi." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "奥",
          strokesCount: 12,
          strokeOrderRules: ["Bộ Mạch ở trên", "Từ ngoài vào trong"],
          meaningOfComponents: "Cổ tự vẽ cảnh xó nhà ấm áp nơi chứa của cải kín đáo bí hiểm, nay là chữ Áo nghĩa là huyền bí."
        }
      ],
      quizzes: [
        {
          id: "6-2-q1",
          type: "blank",
          question: "Thứ có giá cả cao ngất ngưởng, xa vòm tay được miêu tả bằng từ nhã nhặn là ___ (nghĩa là đắt đỏ).",
          answer: "昂贵",
          explanation: "'昂贵' (ángguì) là tính từ cao cấp, thuộc HSK6 chỉ sự đắt đỏ xa hoa."
        }
      ]
    },
    {
      id: 3,
      title: "Bài 3: Sinh thái Môi trường & Tương lai nhân loại",
      description: "Nêu bật các khái niệm biến đổi khí hậu xã hội toàn cầu, khơi dậy nhận thức gìn giữ tài nguyên tài sản tự nhiên quý giá.",
      vocab: [
        { id: "6-3-1", simplified: "改善", traditional: "改善", pinyin: "gǎi shàn", vietnamese: "Cải thiện, làm tốt hơn" },
        { id: "6-3-2", simplified: "逐渐", traditional: "逐漸", pinyin: "zhú jiàn", vietnamese: "Dần dần, từng bước" },
        { id: "6-3-3", simplified: "极其", traditional: "極其", pinyin: "jí qí", vietnamese: "Cực kỳ, vô cùng" },
        { id: "6-3-4", simplified: "资源", traditional: "資源", pinyin: "zī yuán", vietnamese: "Tài nguyên, nguồn lực" },
        { id: "6-3-5", simplified: "领域", traditional: "領域", pinyin: "lǐng yù", vietnamese: "Lĩnh vực, phạm vi học thuật" },
        { id: "6-3-6", simplified: "促进", traditional: "促進", pinyin: "cù jìn", vietnamese: "Thúc đẩy, gia tăng" }
      ],
      grammar: [
        {
          title: "Sử dụng phó từ chỉ mức độ đỉnh điểm '极其'",
          structure: "极其 (jíqí) + Tính từ (Adj) / Động từ tâm lý (V)",
          explanation: "Đặt ngay trước thuộc tính trạng thái nhằm tăng vọt tính cấp bách bộc lộ dữ dội hơn hẳn so với '非常' hay '很'.",
          examples: [
            { simplified: "保护环境是极其重要的事情。", traditional: "保護環境是極其重要的事情。", pinyin: "Bǎohù huánjìng shì jíqí zhòngyào de shìqing.", vietnamese: "Bảo vệ môi trường là một việc hết sức/cực kỳ quan trọng." }
          ]
        },
        {
          title: "Sử dụng phó từ xu thế từng bước '逐渐'",
          structure: "S + 逐渐 (zhújiàn) + Động từ trạng thái / Biến đổi",
          explanation: "Hành động hoặc trạng thái phát triển tăng tiến một cách trật tự, tuần tiến không nhảy vọt.",
          examples: [
            { simplified: "环境污染的情况逐渐改善了。", traditional: "環境污染的情況逐漸改善了。", pinyin: "Huánjìng wūrǎn de qíngkuàng zhújiàn gǎishàn le.", vietnamese: "Tình hình ô nhiễm môi trường đang dần dần được cải thiện rồi." }
          ]
        }
      ],
      writingGuides: [
        {
          character: "源",
          strokesCount: 13,
          strokeOrderRules: ["Bộ Thủy bên trái viết trước", "Chữ Nguyên bên phải viết sau"],
          meaningOfComponents: "Liên tưởng suối nước nguồn (shuǐ) khởi phát từ vách đá cao của thảo dã bạt ngàn (Nguyên)."
        },
        {
          character: "促",
          strokesCount: 9,
          strokeOrderRules: ["Bộ Nhân đứng viết trước", "Chữ Túc viết sau"],
          meaningOfComponents: "Hình ảnh một con người (亻) bước đi đẩy chân dài nhanh (足) thúc giục công chuyện khít bên."
        }
      ],
      quizzes: [
        {
          id: "6-3-q1",
          type: "choice",
          question: "Từ nào đồng nghĩa với 'hết sức', 'vô cùng'?",
          options: ["极其 (jíqí)", "逐渐 (zhújiàn)", "改善 (gǎishàn)", "促进 (cùjìn)"],
          answer: "极其 (jíqí)",
          explanation: "'极其' mang sắc thái cực đỉnh trạng thái học thuật HSK6."
        },
        {
          id: "6-3-q2",
          type: "reorder",
          question: "Sắp xếp đúng quy luật cấu trúc 'Kinh tế dần dần phát triển':",
          answer: "经济逐渐发展",
          sentenceParts: ["逐渐", "发展", "经济"],
          explanation: "Trật tự câu: Danh từ (经济 - Kinh tế) + Phó từ (逐渐 - dần dần) + Động từ (发展 - phát triển)."
        }
      ]
    }
  ]
};
