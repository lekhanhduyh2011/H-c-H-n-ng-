export interface ZhuyinItem {
  zhuyin: string;
  pinyin: string;
  name: string;
  category: 'initial' | 'medial' | 'final' | 'tone';
  subCategory: string;
  ipa?: string;
  vietnameseReading: string;
  readingGuide: string;
  mouthShape: string;
  exampleChar: string;
  examplePinyin: string;
  exampleZhuyin: string;
  exampleMeaning: string;
}

export const ZHUYIN_ITEMS: ZhuyinItem[] = [
  // --- THANH MẪU (INITIALS / 聲母) ---
  // Âm môi (唇音)
  {
    zhuyin: 'ㄅ',
    pinyin: 'b',
    name: 'Bô (bō)',
    category: 'initial',
    subCategory: 'Âm hai môi (唇音)',
    ipa: '[p]',
    vietnameseReading: 'Gần giống "p" trong tiếng Việt (hoặc "b" nhẹ), không rung dây thanh, không bật hơi',
    readingGuide: 'Hai môi mím chặt nhẹ, luồng không khí tích tụ rồi mở nhẹ môi ra. Không phát ra luồng hơi mạnh.',
    mouthShape: 'Mím môi tự nhiên -> Bật nhẹ không hơi',
    exampleChar: '八',
    examplePinyin: 'bā',
    exampleZhuyin: 'ㄅㄚ',
    exampleMeaning: 'Số 8 (Bát)'
  },
  {
    zhuyin: 'ㄆ',
    pinyin: 'p',
    name: 'Pô (pō)',
    category: 'initial',
    subCategory: 'Âm hai môi (唇音)',
    ipa: '[pʰ]',
    vietnameseReading: 'Bật hơi mạnh của âm "p", khạc luồng hơi rõ rệt từ hai môi',
    readingGuide: 'Hai môi mím chặt, nén hơi mạnh rồi đột ngột mở môi đẩy luồng hơi mạnh ra ngoài (như thổi tắt nến).',
    mouthShape: 'Mím chặt môi -> Bật hơi mạnh vút ra',
    exampleChar: '怕',
    examplePinyin: 'pà',
    exampleZhuyin: 'ㄆㄚˋ',
    exampleMeaning: 'Sợ hãi (Phạ)'
  },
  {
    zhuyin: 'ㄇ',
    pinyin: 'm',
    name: 'Mua (mō)',
    category: 'initial',
    subCategory: 'Âm hai môi (唇音)',
    ipa: '[m]',
    vietnameseReading: 'Giống chữ "m" trong tiếng Việt',
    readingGuide: 'Hai môi khép lại, hạ ngạc mềm, luồng không khí thoát qua khoang mũi tạo âm mũi mượt mà.',
    mouthShape: 'Hai môi khép, rung thanh quản',
    exampleChar: '妈',
    examplePinyin: 'mā',
    exampleZhuyin: 'ㄇㄚ',
    exampleMeaning: 'Mẹ (Mã)'
  },
  {
    zhuyin: 'ㄈ',
    pinyin: 'f',
    name: 'Phua (fó)',
    category: 'initial',
    subCategory: 'Âm môi răng (唇齒音)',
    ipa: '[f]',
    vietnameseReading: 'Giống chữ "ph" trong tiếng Việt',
    readingGuide: 'Răng cửa hàm trên nhẹ nhàng tiếp xúc môi dưới, luồng hơi ma sát thoát qua khe hở.',
    mouthShape: 'Răng trên chạm nhẹ môi dưới',
    exampleChar: '飞',
    examplePinyin: 'fēi',
    exampleZhuyin: 'ㄈㄟ',
    exampleMeaning: 'Bay (Phi)'
  },

  // Âm đầu lưỡi giữa (舌尖中音)
  {
    zhuyin: 'ㄉ',
    pinyin: 'd',
    name: 'Tưa (dē)',
    category: 'initial',
    subCategory: 'Âm đầu lưỡi (舌尖中音)',
    ipa: '[t]',
    vietnameseReading: 'Giống chữ "t" trong tiếng Việt, không bật hơi',
    readingGuide: 'Đầu lưỡi áp chặt vào chân răng trên, hơi bị chặn rồi hạ đầu lưỡi xuống cho hơi thoát ra nhẹ nhàng.',
    mouthShape: 'Đầu lưỡi chạm chân răng trên -> Tách ra không bật hơi',
    exampleChar: '大',
    examplePinyin: 'dà',
    exampleZhuyin: 'ㄉㄚˋ',
    exampleMeaning: 'To lớn (Đại)'
  },
  {
    zhuyin: 'ㄊ',
    pinyin: 't',
    name: 'Thưa (tē)',
    category: 'initial',
    subCategory: 'Âm đầu lưỡi (舌尖中音)',
    ipa: '[tʰ]',
    vietnameseReading: 'Giống chữ "th" trong tiếng Việt, bật luồng hơi mạnh từ đầu lưỡi',
    readingGuide: 'Vị trí giống như ㄉ (d), nhưng khi đầu lưỡi tách khỏi chân răng trên thì tống luồng hơi mạnh ra.',
    mouthShape: 'Đầu lưỡi nén hơi -> Phun luồng khí dứt khoát',
    exampleChar: '他',
    examplePinyin: 'tā',
    exampleZhuyin: 'ㄊㄚ',
    exampleMeaning: 'Anh ấy (Tha)'
  },
  {
    zhuyin: 'ㄋ',
    pinyin: 'n',
    name: 'Nưa (nē)',
    category: 'initial',
    subCategory: 'Âm đầu lưỡi (舌尖中音)',
    ipa: '[n]',
    vietnameseReading: 'Giống chữ "n" trong tiếng Việt (âm mũi)',
    readingGuide: 'Đầu lưỡi dán lên nướu răng trên, ngạc mềm hạ xuống, không khí phát âm thoát qua đường mũi.',
    mouthShape: 'Đầu lưỡi chạm nướu trên, thoát hơi qua mũi',
    exampleChar: '你',
    examplePinyin: 'nǐ',
    exampleZhuyin: 'ㄋㄧˇ',
    exampleMeaning: 'Bạn / Bạn bè (Nhĩ)'
  },
  {
    zhuyin: 'ㄌ',
    pinyin: 'l',
    name: 'Lưa (lē)',
    category: 'initial',
    subCategory: 'Âm đầu lưỡi (舌尖中音)',
    ipa: '[l]',
    vietnameseReading: 'Giống chữ "l" trong tiếng Việt (âm bên)',
    readingGuide: 'Đầu lưỡi chạm nướu răng trên, luồng hơi lách qua hai bên rìa lưỡi thoát ra ngoài.',
    mouthShape: 'Đầu lưỡi giữ ở chân răng trên, hơi thoát hai bên mép',
    exampleChar: '来',
    examplePinyin: 'lái',
    exampleZhuyin: 'ㄌㄞˊ',
    exampleMeaning: 'Đến / Tới (Lai)'
  },

  // Âm gốc lưỡi (舌根音)
  {
    zhuyin: 'ㄍ',
    pinyin: 'g',
    name: 'Cưa (gē)',
    category: 'initial',
    subCategory: 'Âm cuống lưỡi (舌根音)',
    ipa: '[k]',
    vietnameseReading: 'Giống chữ "c/k" trong tiếng Việt, không bật hơi',
    readingGuide: 'Cuống lưỡi nâng lên chạm ngạc mềm chắn hơi, sau đó hạ cuống lưỡi xuống để hơi thoát ra nhẹ nhàng.',
    mouthShape: 'Khép cuống lưỡi với vòm mềm -> Mở nhẹ',
    exampleChar: '哥',
    examplePinyin: 'gē',
    exampleZhuyin: 'ㄍㄜ',
    exampleMeaning: 'Anh trai (Ca)'
  },
  {
    zhuyin: 'ㄎ',
    pinyin: 'k',
    name: 'Khưa (kē)',
    category: 'initial',
    subCategory: 'Âm cuống lưỡi (舌根音)',
    ipa: '[kʰ]',
    vietnameseReading: 'Bật hơi mạnh của âm "c/k", tương tự âm "kh" nhưng có tiếng nổ bật hơi ở cuống họng',
    readingGuide: 'Vị trí giống ㄍ (g), nhưng dồn áp lực hơi mạnh ở cuống họng rồi bật bung ra.',
    mouthShape: 'Cuống lưỡi nén hơi -> Bật hơi mạnh ra ngoài',
    exampleChar: '看',
    examplePinyin: 'kàn',
    exampleZhuyin: 'ㄎㄢˋ',
    exampleMeaning: 'Xem / Nhìn (Khán)'
  },
  {
    zhuyin: 'ㄏ',
    pinyin: 'h',
    name: 'Hưa (hē)',
    category: 'initial',
    subCategory: 'Âm cuống lưỡi (舌根音)',
    ipa: '[x]',
    vietnameseReading: 'Nằm giữa "h" và "kh" tiếng Việt, hơi cọ xát nhẹ ở cuống họng',
    readingGuide: 'Cuống lưỡi nâng gần ngạc mềm tạo khe hẹp, luồng hơi ma sát qua khe hẹp đó mà không chạm hẳn.',
    mouthShape: 'Cuống họng hơi thắt lại tạo ma sát nhẹ',
    exampleChar: '好',
    examplePinyin: 'hǎo',
    exampleZhuyin: 'ㄏㄠˇ',
    exampleMeaning: 'Tốt / Đẹp (Hảo)'
  },

  // Âm mặt lưỡi (舌面音) - luôn đi với i, ü
  {
    zhuyin: 'ㄐ',
    pinyin: 'j',
    name: 'Chi (jī)',
    category: 'initial',
    subCategory: 'Âm mặt lưỡi (舌面音)',
    ipa: '[tɕ]',
    vietnameseReading: 'Giống "ch" tiếng Việt nhưng dẹt khóe môi sang hai bên, không bật hơi',
    readingGuide: 'Mặt trước thân lưỡi áp sát ngạc cứng, hai khóe miệng bè sang hai bên như đang cười mỉm.',
    mouthShape: 'Khóe môi bẹt sang 2 bên, mặt lưỡi ép ngạc trên',
    exampleChar: '家',
    examplePinyin: 'jiā',
    exampleZhuyin: 'ㄐㄧㄚ',
    exampleMeaning: 'Nhà / Gia đình (Gia)'
  },
  {
    zhuyin: 'ㄑ',
    pinyin: 'q',
    name: 'Khi / Tsi (qī)',
    category: 'initial',
    subCategory: 'Âm mặt lưỡi (舌面音)',
    ipa: '[tɕʰ]',
    vietnameseReading: 'Bật hơi mạnh của âm ㄐ (j), đẩy luồng khí sắc qua kẽ răng và mặt lưỡi dẹt',
    readingGuide: 'Khóe môi mở rộng dẹt như ㄐ (j), ép mặt lưỡi rồi phóng luồng hơi mạnh qua khe hẹp.',
    mouthShape: 'Bẹt khóe môi -> Phóng hơi bật mạnh xì qua mặt lưỡi',
    exampleChar: '去',
    examplePinyin: 'qù',
    exampleZhuyin: 'ㄑㄩˋ',
    exampleMeaning: 'Đi / Đi tới (Khứ)'
  },
  {
    zhuyin: 'ㄒ',
    pinyin: 'x',
    name: 'Xi (xī)',
    category: 'initial',
    subCategory: 'Âm mặt lưỡi (舌面音)',
    ipa: '[ɕ]',
    vietnameseReading: 'Giống "x" tiếng Việt nhưng bẹt khóe miệng sang hai bên',
    readingGuide: 'Mặt trước thân lưỡi nâng sát ngạc cứng tạo rãnh hẹp, luồng hơi ma sát êm ái đi qua rãnh.',
    mouthShape: 'Khóe môi bè rộng, luồng hơi êm qua mặt lưỡi',
    exampleChar: '小',
    examplePinyin: 'xiǎo',
    exampleZhuyin: 'ㄒㄧㄠˇ',
    exampleMeaning: 'Nhỏ bé (Tiểu)'
  },

  // Âm uốn lưỡi / đầu lưỡi sau (舌尖後音 / 翹舌音)
  {
    zhuyin: 'ㄓ',
    pinyin: 'zh',
    name: 'Trư (zhī)',
    category: 'initial',
    subCategory: 'Âm uốn lưỡi (翹舌音)',
    ipa: '[ʈʂ]',
    vietnameseReading: 'Giống "tr" miền Nam tiếng Việt, đầu lưỡi uốn cong lên ngạc cứng trước, không bật hơi',
    readingGuide: 'Đầu lưỡi cong lên chạm vào phần sau nướu răng trên, mở miệng tự nhiên, bật nhẹ đầu lưỡi ra.',
    mouthShape: 'Đầu lưỡi uốn cong lên trần miệng -> Tách nhẹ',
    exampleChar: '中',
    examplePinyin: 'zhōng',
    exampleZhuyin: 'ㄓㄨㄥ',
    exampleMeaning: 'Ở giữa / Trung tâm (Trung)'
  },
  {
    zhuyin: 'ㄔ',
    pinyin: 'ch',
    name: 'Trư bật hơi (chī)',
    category: 'initial',
    subCategory: 'Âm uốn lưỡi (翹舌音)',
    ipa: '[ʈʂʰ]',
    vietnameseReading: 'Đầu lưỡi uốn cong như ㄓ nhưng bật luồng hơi mạnh ra',
    readingGuide: 'Đầu lưỡi cong chạm ngạc cứng sau nướu răng trên, nén khí rồi bật đầu lưỡi tống luồng gió mạnh.',
    mouthShape: 'Đầu lưỡi uốn cong -> Bật xì hơi cuồn cuộn',
    exampleChar: '吃',
    examplePinyin: 'chī',
    exampleZhuyin: 'ㄔ',
    exampleMeaning: 'Ăn uống (Ngật)'
  },
  {
    zhuyin: 'ㄕ',
    pinyin: 'sh',
    name: 'Sư uốn lưỡi (shī)',
    category: 'initial',
    subCategory: 'Âm uốn lưỡi (翹舌音)',
    ipa: '[ʂ]',
    vietnameseReading: 'Giống chữ "s" nặng (uốn lưỡi) tiếng Việt miền Nam',
    readingGuide: 'Đầu lưỡi uốn cong tiếp cận sát ngạc cứng trên nhưng không bịt kín, luồng hơi ma sát xào xạc thoát ra.',
    mouthShape: 'Đầu lưỡi uốn cong, hơi ma sát phía dưới vòm họng',
    exampleChar: '是',
    examplePinyin: 'shì',
    exampleZhuyin: 'ㄕˋ',
    exampleMeaning: 'Là / Đúng vậy (Thị)'
  },
  {
    zhuyin: 'ㄖ',
    pinyin: 'r',
    name: 'Rư rung (rì)',
    category: 'initial',
    subCategory: 'Âm uốn lưỡi (翹舌音)',
    ipa: '[ʐ]',
    vietnameseReading: 'Giống "r" tiếng Việt, uốn lưỡi, dây thanh đới rung rõ',
    readingGuide: 'Vị trí giống như ㄕ (sh), nhưng phát âm có độ rung thanh đới (hữu thanh), âm đầm và ấm.',
    mouthShape: 'Đầu lưỡi uốn cong, rung dây thanh tạo âm r',
    exampleChar: '日',
    examplePinyin: 'rì',
    exampleZhuyin: 'ㄖˋ',
    exampleMeaning: 'Mặt trời / Ngày (Nhật)'
  },

  // Âm đầu lưỡi trước / răng phẳng (舌尖前音 / 平舌音)
  {
    zhuyin: 'ㄗ',
    pinyin: 'z',
    name: 'Tzư (zī)',
    category: 'initial',
    subCategory: 'Âm đầu lưỡi trước (平舌音)',
    ipa: '[ts]',
    vietnameseReading: 'Giống "ch" rất nhẹ hoặc âm "dz", đầu lưỡi phẳng chạm mặt trong răng cửa trên, không bật hơi',
    readingGuide: 'Đầu lưỡi duỗi thẳng chạm mặt sau răng cửa trên, hai hàm răng gần khép, hạ nhẹ đầu lưỡi để hơi lách ra.',
    mouthShape: 'Lưỡi phẳng áp sau răng cửa trên -> Mở nhẹ',
    exampleChar: '在',
    examplePinyin: 'zài',
    exampleZhuyin: 'ㄗㄞˋ',
    exampleMeaning: 'Ở / Tại (Tại)'
  },
  {
    zhuyin: 'ㄘ',
    pinyin: 'c',
    name: 'Tshư bật hơi (cī)',
    category: 'initial',
    subCategory: 'Âm đầu lưỡi trước (平舌音)',
    ipa: '[tsʰ]',
    vietnameseReading: 'Bật hơi mạnh của âm ㄗ, giống tiếng xì hơi qua kẽ răng cửa "ts-h"',
    readingGuide: 'Đầu lưỡi áp mặt sau răng cửa trên rồi phóng luồng hơi mạnh và dứt khoát qua kẽ răng.',
    mouthShape: 'Lưỡi thẳng sau răng cửa -> Phun luồng hơi mạnh qua kẽ răng',
    exampleChar: '菜',
    examplePinyin: 'cài',
    exampleZhuyin: 'ㄘㄞˋ',
    exampleMeaning: 'Món ăn / Rau (Thái)'
  },
  {
    zhuyin: 'ㄙ',
    pinyin: 's',
    name: 'Tư / Xư (sī)',
    category: 'initial',
    subCategory: 'Âm đầu lưỡi trước (平舌音)',
    ipa: '[s]',
    vietnameseReading: 'Giống "x" nhẹ tiếng Việt, đầu lưỡi phẳng hướng về chân răng cửa',
    readingGuide: 'Đầu lưỡi duỗi thẳng tiến sát nướu răng cửa dưới/trên, luồng hơi ma sát phẳng trôi nhẹ qua.',
    mouthShape: 'Răng khép hờ, hơi trôi nhẹ qua mặt lưỡi thẳng',
    exampleChar: '三',
    examplePinyin: 'sān',
    exampleZhuyin: 'ㄙㄢ',
    exampleMeaning: 'Số 3 (Tam)'
  },

  // --- GIỚI MẪU & VẬN MẪU ĐƠN (MEDIALS & SIMPLE FINALS) ---
  {
    zhuyin: 'ㄧ',
    pinyin: 'i / yi',
    name: 'I',
    category: 'medial',
    subCategory: 'Giới mẫu / Vận mẫu đơn',
    ipa: '[i]',
    vietnameseReading: 'Giống âm "i" tiếng Việt, khóe miệng kéo rộng sang hai bên',
    readingGuide: 'Lưỡi nâng cao về phía trước, hai khóe môi dẹt ngang như cười tươi.',
    mouthShape: 'Bẹt môi hết cỡ sang 2 bên',
    exampleChar: '一',
    examplePinyin: 'yī',
    exampleZhuyin: 'ㄧ',
    exampleMeaning: 'Số 1 (Nhất)'
  },
  {
    zhuyin: 'ㄨ',
    pinyin: 'u / wu',
    name: 'U',
    category: 'medial',
    subCategory: 'Giới mẫu / Vận mẫu đơn',
    ipa: '[u]',
    vietnameseReading: 'Giống âm "u" tiếng Việt, môi chu tròn',
    readingGuide: 'Cuống lưỡi nâng cao về phía sau, hai môi chu tròn nhỏ về phía trước.',
    mouthShape: 'Chu môi tròn nhỏ, đưa về phía trước',
    exampleChar: '五',
    examplePinyin: 'wǔ',
    exampleZhuyin: 'ㄨˇ',
    exampleMeaning: 'Số 5 (Ngũ)'
  },
  {
    zhuyin: 'ㄩ',
    pinyin: 'ü / yu',
    name: 'Uy',
    category: 'medial',
    subCategory: 'Giới mẫu / Vận mẫu đơn',
    ipa: '[y]',
    vietnameseReading: 'Đọc âm "i" nhưng giữ khẩu hình tròn môi như đang huýt sáo',
    readingGuide: 'Vị trí lưỡi giữ nguyên vị trí âm "i" (ㄧ), nhưng môi tròn chúm chặt lại như âm "u" (ㄨ).',
    mouthShape: 'Khẩu hình tròn chúm như huýt sáo, bên trong phát âm "i"',
    exampleChar: '雨',
    examplePinyin: 'yǔ',
    exampleZhuyin: 'ㄩˇ',
    exampleMeaning: 'Mưa (Vũ)'
  },
  {
    zhuyin: 'ㄚ',
    pinyin: 'a',
    name: 'A',
    category: 'final',
    subCategory: 'Vận mẫu đơn',
    ipa: '[a]',
    vietnameseReading: 'Giống chữ "a" tiếng Việt, mở to miệng',
    readingGuide: 'Mở rộng miệng tự nhiên, hạ thấp lưỡi xuống đáy miệng, dây thanh đới rung tự nhiên.',
    mouthShape: 'Miệng mở to, thư giãn',
    exampleChar: '爸',
    examplePinyin: 'bà',
    exampleZhuyin: 'ㄅㄚˋ',
    exampleMeaning: 'Bố / Ba (Bá)'
  },
  {
    zhuyin: 'ㄛ',
    pinyin: 'o',
    name: 'Ô / O',
    category: 'final',
    subCategory: 'Vận mẫu đơn',
    ipa: '[o]',
    vietnameseReading: 'Gần giống "ô" hoặc nằm giữa "ô" và "o" tiếng Việt',
    readingGuide: 'Miệng mở vừa, môi tròn lại, cuống lưỡi nâng lên vừa phải.',
    mouthShape: 'Tròn môi vừa vặn',
    exampleChar: '波',
    examplePinyin: 'bō',
    exampleZhuyin: 'ㄅㄛ',
    exampleMeaning: 'Sóng nước (Ba)'
  },
  {
    zhuyin: 'ㄜ',
    pinyin: 'e',
    name: 'Ơ / Ưa',
    category: 'final',
    subCategory: 'Vận mẫu đơn',
    ipa: '[ɤ]',
    vietnameseReading: 'Giống âm "ơ" hoặc "ưa" sâu trong họng tiếng Việt',
    readingGuide: 'Khẩu hình mở như ㄛ (o) nhưng khóe môi thả lỏng hơi dẹt sang hai bên, không làm tròn môi.',
    mouthShape: 'Khóe môi hơi mở dẹt, phát âm sâu trong vòm họng',
    exampleChar: '鹅',
    examplePinyin: 'é',
    exampleZhuyin: 'ㄜˊ',
    exampleMeaning: 'Con ngỗng (Nga)'
  },
  {
    zhuyin: 'ㄝ',
    pinyin: 'ê',
    name: 'Ê',
    category: 'final',
    subCategory: 'Vận mẫu đơn',
    ipa: '[ɛ]',
    vietnameseReading: 'Giống chữ "ê" hoặc "e" trong tiếng Việt',
    readingGuide: 'Thường kết hợp với ㄧ (ie) hoặc ㄩ (üe), khóe miệng bè sang hai bên.',
    mouthShape: 'Miệng mở nửa chừng, bè khóe môi',
    exampleChar: '姐',
    examplePinyin: 'jiě',
    exampleZhuyin: 'ㄐㄧㄝˇ',
    exampleMeaning: 'Chị gái (Tỷ)'
  },

  // --- VẬN MẪU KÉP & VẬN MẪU MŨI (COMPOUND & NASAL FINALS) ---
  {
    zhuyin: 'ㄞ',
    pinyin: 'ai',
    name: 'Ai',
    category: 'final',
    subCategory: 'Vận mẫu kép',
    ipa: '[aɪ]',
    vietnameseReading: 'Giống "ai" tiếng Việt',
    readingGuide: 'Bắt đầu từ âm a mở to miệng, trượt nhanh về âm i dẹt khóe môi.',
    mouthShape: 'Mở rộng a -> Bẹt sang i',
    exampleChar: '爱',
    examplePinyin: 'ài',
    exampleZhuyin: 'ㄞˋ',
    exampleMeaning: 'Yêu thương (Ái)'
  },
  {
    zhuyin: 'ㄟ',
    pinyin: 'ei',
    name: 'Ây',
    category: 'final',
    subCategory: 'Vận mẫu kép',
    ipa: '[eɪ]',
    vietnameseReading: 'Giống "ây" trong tiếng Việt',
    readingGuide: 'Bắt đầu từ âm e nửa mở, trượt nhanh về âm i dẹt môi.',
    mouthShape: 'Mở nửa chừng -> Trượt về i',
    exampleChar: '北',
    examplePinyin: 'běi',
    exampleZhuyin: 'ㄅㄟˇ',
    exampleMeaning: 'Phía Bắc (Bắc)'
  },
  {
    zhuyin: 'ㄠ',
    pinyin: 'ao',
    name: 'Ao',
    category: 'final',
    subCategory: 'Vận mẫu kép',
    ipa: '[aʊ]',
    vietnameseReading: 'Giống "ao" tiếng Việt',
    readingGuide: 'Bắt đầu từ âm a mở rộng, trượt nhanh về làm tròn môi âm u.',
    mouthShape: 'Mở rộng a -> Chu tròn môi u',
    exampleChar: '猫',
    examplePinyin: 'māo',
    exampleZhuyin: 'ㄇㄠ',
    exampleMeaning: 'Con mèo (Miêu)'
  },
  {
    zhuyin: 'ㄡ',
    pinyin: 'ou',
    name: 'Âu',
    category: 'final',
    subCategory: 'Vận mẫu kép',
    ipa: '[oʊ]',
    vietnameseReading: 'Giống "âu" trong tiếng Việt',
    readingGuide: 'Bắt đầu từ âm o tròn môi, trượt nhẹ về u khép môi nhỏ hơn.',
    mouthShape: 'Tròn môi o -> Thu nhỏ môi u',
    exampleChar: '狗',
    examplePinyin: 'gǒu',
    exampleZhuyin: 'ㄍㄡˇ',
    exampleMeaning: 'Con chó (Cẩu)'
  },
  {
    zhuyin: 'ㄢ',
    pinyin: 'an',
    name: 'An',
    category: 'final',
    subCategory: 'Vận mẫu mũi trước',
    ipa: '[an]',
    vietnameseReading: 'Giống "an" tiếng Việt',
    readingGuide: 'Phát âm a rồi đưa đầu lưỡi áp lên chân răng trên kết thúc ở n.',
    mouthShape: 'Mở a -> Đầu lưỡi chặn chân răng trên',
    exampleChar: '安',
    examplePinyin: 'ān',
    exampleZhuyin: 'ㄢ',
    exampleMeaning: 'Bình an (An)'
  },
  {
    zhuyin: 'ㄣ',
    pinyin: 'en',
    name: 'Ân',
    category: 'final',
    subCategory: 'Vận mẫu mũi trước',
    ipa: '[ən]',
    vietnameseReading: 'Giống "ân" tiếng Việt',
    readingGuide: 'Phát âm e ngắn rồi đưa đầu lưỡi chạm chân răng trên ngắt âm mũi.',
    mouthShape: 'Phát e -> Khép nướu bằng đầu lưỡi',
    exampleChar: '人',
    examplePinyin: 'rén',
    exampleZhuyin: 'ㄖㄣˊ',
    exampleMeaning: 'Người (Nhân)'
  },
  {
    zhuyin: 'ㄤ',
    pinyin: 'ang',
    name: 'Ang',
    category: 'final',
    subCategory: 'Vận mẫu mũi sau',
    ipa: '[ɑŋ]',
    vietnameseReading: 'Giống "ang" tiếng Việt',
    readingGuide: 'Mở to a, cuống lưỡi nâng lên chạm ngạc mềm chắn hơi tạo ng.',
    mouthShape: 'Mở rộng -> Khép cuống lưỡi lên vòm mềm',
    exampleChar: '方',
    examplePinyin: 'fāng',
    exampleZhuyin: 'ㄈㄤ',
    exampleMeaning: 'Phương hướng / Vuông (Phương)'
  },
  {
    zhuyin: 'ㄥ',
    pinyin: 'eng',
    name: 'Âng',
    category: 'final',
    subCategory: 'Vận mẫu mũi sau',
    ipa: '[əŋ]',
    vietnameseReading: 'Giống "âng" tiếng Việt',
    readingGuide: 'Phát âm e ngắn rồi nâng cuống lưỡi chạm ngạc mềm ngắt âm mũi.',
    mouthShape: 'Phát âm sâu trong họng -> Cuống lưỡi chạm ngạc mềm',
    exampleChar: '风',
    examplePinyin: 'fēng',
    exampleZhuyin: 'ㄈㄥ',
    exampleMeaning: 'Cơn gió (Phong)'
  },
  {
    zhuyin: 'ㄦ',
    pinyin: 'er',
    name: 'Ơ uốn lưỡi (er)',
    category: 'final',
    subCategory: 'Âm cuốn lưỡi (卷舌韻母)',
    ipa: '[aɚ]',
    vietnameseReading: 'Giống âm "ơ" nhưng đồng thời uốn cong đầu lưỡi lên vòm họng',
    readingGuide: 'Phát âm e đồng thời uốn cong đầu lưỡi về phía vòm họng.',
    mouthShape: 'Đầu lưỡi uốn cong lên trần miệng khi phát âm ơ',
    exampleChar: '二',
    examplePinyin: 'èr',
    exampleZhuyin: 'ㄦˋ',
    exampleMeaning: 'Số 2 (Nhị)'
  },

  // --- THANH ĐIỆU CHÚ ÂM (ZHUYIN TONES / 聲調) ---
  {
    zhuyin: 'ˉ (không ghi)',
    pinyin: 'Thanh 1 (mā)',
    name: 'Âm bình (第一聲)',
    category: 'tone',
    subCategory: 'Thanh điệu (聲調)',
    vietnameseReading: 'Cao độ 5-5. Đọc cao, bằng phẳng, ngân dài.',
    readingGuide: 'Trong Chú âm Đài Loan, thanh 1 KHÔNG viết ký hiệu dấu. (VD: ㄇㄚ = mā).',
    mouthShape: 'Giọng cao, đều đặn như nốt Sol',
    exampleChar: '妈',
    examplePinyin: 'mā',
    exampleZhuyin: 'ㄇㄚ',
    exampleMeaning: 'Mẹ (Thanh 1)'
  },
  {
    zhuyin: 'ˊ',
    pinyin: 'Thanh 2 (má)',
    name: 'Dương bình (第二聲)',
    category: 'tone',
    subCategory: 'Thanh điệu (聲調)',
    vietnameseReading: 'Cao độ 3-5. Vuốt giọng đi lên, giống dấu sắc tiếng Việt.',
    readingGuide: 'Ký hiệu là nét gạch chéo đi lên "ˊ" đặt ở góc trên bên phải ký hiệu cuối.',
    mouthShape: 'Lên giọng dứt khoát',
    exampleChar: '麻',
    examplePinyin: 'má',
    exampleZhuyin: 'ㄇㄚˊ',
    exampleMeaning: 'Tê / Cây gai (Thanh 2)'
  },
  {
    zhuyin: 'ˇ',
    pinyin: 'Thanh 3 (mǎ)',
    name: 'Thượng thanh (第三聲)',
    category: 'tone',
    subCategory: 'Thanh điệu (聲調)',
    vietnameseReading: 'Cao độ 2-1-4. Trầm xuống đáy rồi vuốt nhẹ lên cao, giống dấu hỏi sâu.',
    readingGuide: 'Ký hiệu dấu móc "ˇ" đặt phía trên bên phải.',
    mouthShape: 'Giọng hạ thấp rồi bật nhẹ lên',
    exampleChar: '马',
    examplePinyin: 'mǎ',
    exampleZhuyin: 'ㄇㄚˇ',
    exampleMeaning: 'Con ngựa (Thanh 3)'
  },
  {
    zhuyin: 'ˋ',
    pinyin: 'Thanh 4 (mà)',
    name: 'Khứ thanh (第四聲)',
    category: 'tone',
    subCategory: 'Thanh điệu (聲調)',
    vietnameseReading: 'Cao độ 5-1. Giọng giáng mạnh từ cao xuống thấp dứt khoát như ra lệnh.',
    readingGuide: 'Ký hiệu dấu huyền "ˋ" đặt phía trên bên phải ký hiệu.',
    mouthShape: 'Giáng giọng mạnh mẽ, dứt khoát',
    exampleChar: '骂',
    examplePinyin: 'mà',
    exampleZhuyin: 'ㄇㄚˋ',
    exampleMeaning: 'Mắng / Chửi (Thanh 4)'
  },
  {
    zhuyin: '˙',
    pinyin: 'Thanh nhẹ (ma)',
    name: 'Khinh thanh (輕聲)',
    category: 'tone',
    subCategory: 'Thanh điệu (聲調)',
    vietnameseReading: 'Đọc rất ngắn, nhẹ nhàng, không nhấn mạnh.',
    readingGuide: 'Ký hiệu dấu chấm tròn "˙" đặt phía trước hoặc trên đầu ký hiệu đầu tiên.',
    mouthShape: 'Phát âm thoảng nhẹ, ngắt nhanh',
    exampleChar: '吗',
    examplePinyin: 'ma',
    exampleZhuyin: '˙ㄇㄚ',
    exampleMeaning: 'Trợ từ nghi vấn: ...không? (Khinh thanh)'
  }
];

/**
 * Mapping table from Pinyin syllables / segments to Zhuyin
 */
export const PINYIN_TO_ZHUYIN_INITIALS: Record<string, string> = {
  'b': 'ㄅ', 'p': 'ㄆ', 'm': 'ㄇ', 'f': 'ㄈ',
  'd': 'ㄉ', 't': 'ㄊ', 'n': 'ㄋ', 'l': 'ㄌ',
  'g': 'ㄍ', 'k': 'ㄎ', 'h': 'ㄏ',
  'j': 'ㄐ', 'q': 'ㄑ', 'x': 'ㄒ',
  'zh': 'ㄓ', 'ch': 'ㄔ', 'sh': 'ㄕ', 'r': 'ㄖ',
  'z': 'ㄗ', 'c': 'ㄘ', 's': 'ㄙ'
};

export const PINYIN_TO_ZHUYIN_FINALS: Record<string, string> = {
  'i': 'ㄧ', 'u': 'ㄨ', 'ü': 'ㄩ', 'v': 'ㄩ',
  'a': 'ㄚ', 'o': 'ㄛ', 'e': 'ㄜ', 'ê': 'ㄝ',
  'ai': 'ㄞ', 'ei': 'ㄟ', 'ao': 'ㄠ', 'ou': 'ㄡ',
  'an': 'ㄢ', 'en': 'ㄣ', 'ang': 'ㄤ', 'eng': 'ㄥ',
  'er': 'ㄦ',
  'ia': 'ㄧㄚ', 'io': 'ㄧㄛ', 'ie': 'ㄧㄝ', 'iai': 'ㄧㄞ', 'iao': 'ㄧㄠ', 'iu': 'ㄧㄡ', 'ian': 'ㄧㄢ', 'in': 'ㄧㄣ', 'iang': 'ㄧㄤ', 'ing': 'ㄧㄥ',
  'ua': 'ㄨㄚ', 'uo': 'ㄨㄛ', 'uai': 'ㄨㄞ', 'ui': 'ㄨㄟ', 'uan': 'ㄨㄢ', 'un': 'ㄨㄣ', 'uang': 'ㄨㄤ', 'ong': 'ㄨㄥ',
  'üe': 'ㄩㄝ', 've': 'ㄩㄝ', 'üan': 'ㄩㄢ', 'van': 'ㄩㄢ', 'ün': 'ㄩㄣ', 'vn': 'ㄩㄣ', 'iong': 'ㄩㄥ'
};

/**
 * Common tone mark to number mapping
 */
const TONE_REPLACEMENTS: Record<string, { char: string; tone: number }> = {
  'ā': { char: 'a', tone: 1 }, 'á': { char: 'a', tone: 2 }, 'ǎ': { char: 'a', tone: 3 }, 'à': { char: 'a', tone: 4 },
  'ō': { char: 'o', tone: 1 }, 'ó': { char: 'o', tone: 2 }, 'ǒ': { char: 'o', tone: 3 }, 'ò': { char: 'o', tone: 4 },
  'ē': { char: 'e', tone: 1 }, 'é': { char: 'e', tone: 2 }, 'ě': { char: 'e', tone: 3 }, 'è': { char: 'e', tone: 4 },
  'ī': { char: 'i', tone: 1 }, 'í': { char: 'i', tone: 2 }, 'ǐ': { char: 'i', tone: 3 }, 'ì': { char: 'i', tone: 4 },
  'ū': { char: 'u', tone: 1 }, 'ú': { char: 'u', tone: 2 }, 'ǔ': { char: 'u', tone: 3 }, 'ù': { char: 'u', tone: 4 },
  'ǖ': { char: 'ü', tone: 1 }, 'ǘ': { char: 'ü', tone: 2 }, 'ǚ': { char: 'ü', tone: 3 }, 'ǜ': { char: 'ü', tone: 4 },
  'ń': { char: 'n', tone: 2 }, 'ň': { char: 'n', tone: 3 }, 'ǹ': { char: 'n', tone: 4 },
  'm̄': { char: 'm', tone: 1 }, 'ḿ': { char: 'm', tone: 2 }
};

const ZHUYIN_TONE_SYMBOLS: Record<number, string> = {
  1: '',
  2: 'ˊ',
  3: 'ˇ',
  4: 'ˋ',
  5: '˙'
};

/**
 * Converts a single Pinyin syllable (with or without tone mark) to Zhuyin
 * e.g. "hǎo" -> "ㄏㄠˇ", "zhōng" -> "ㄓㄨㄥ", "nǐ" -> "ㄋㄧˇ"
 */
export const syllableToZhuyin = (syllable: string): string => {
  let clean = syllable.trim().toLowerCase();
  if (!clean) return '';

  let tone = 1; // default or 5 for neutral
  let isNeutral = false;

  if (clean.endsWith('5') || clean.startsWith('5')) {
    isNeutral = true;
    clean = clean.replace('5', '');
  }

  // Check for tone marks in vowels
  for (const [marked, { char, tone: t }] of Object.entries(TONE_REPLACEMENTS)) {
    if (clean.includes(marked)) {
      clean = clean.replace(marked, char);
      tone = t;
      break;
    }
  }

  // Check trailing digit tone e.g. hao3
  const digitMatch = clean.match(/([1-4])$/);
  if (digitMatch) {
    tone = parseInt(digitMatch[1], 10);
    clean = clean.slice(0, -1);
  }

  // Handle special standalones
  const standalones: Record<string, string> = {
    'zhi': 'ㄓ', 'chi': 'ㄔ', 'shi': 'ㄕ', 'ri': 'ㄖ',
    'zi': 'ㄗ', 'ci': 'ㄘ', 'si': 'ㄙ',
    'yi': 'ㄧ', 'wu': 'ㄨ', 'yu': 'ㄩ',
    'ye': 'ㄧㄝ', 'yue': 'ㄩㄝ', 'yin': 'ㄧㄣ', 'yun': 'ㄩㄣ',
    'ying': 'ㄧㄥ', 'yuan': 'ㄩㄢ', 'ya': 'ㄧㄚ', 'yao': 'ㄧㄠ',
    'you': 'ㄧㄡ', 'yan': 'ㄧㄢ', 'yang': 'ㄧㄤ', 'yong': 'ㄩㄥ',
    'wa': 'ㄨㄚ', 'wo': 'ㄨㄛ', 'wai': 'ㄨㄞ', 'wei': 'ㄨㄟ',
    'wan': 'ㄨㄢ', 'wen': 'ㄨㄣ', 'wang': 'ㄨㄤ', 'weng': 'ㄨㄥ'
  };

  let zhuyinBody = '';
  if (standalones[clean]) {
    zhuyinBody = standalones[clean];
  } else {
    // Separate initial and final
    let init = '';
    let finalPart = clean;

    const twoLetterInitials = ['zh', 'ch', 'sh'];
    const prefix2 = clean.substring(0, 2);
    if (twoLetterInitials.includes(prefix2)) {
      init = prefix2;
      finalPart = clean.substring(2);
    } else {
      const prefix1 = clean.substring(0, 1);
      if (PINYIN_TO_ZHUYIN_INITIALS[prefix1]) {
        init = prefix1;
        finalPart = clean.substring(1);
      }
    }

    // Special case adjustments after j, q, x: u is actually ü
    if (['j', 'q', 'x'].includes(init)) {
      if (finalPart === 'u') finalPart = 'ü';
      else if (finalPart === 'ue') finalPart = 'üe';
      else if (finalPart === 'uan') finalPart = 'üan';
      else if (finalPart === 'un') finalPart = 'ün';
    }

    const initZhuyin = init ? PINYIN_TO_ZHUYIN_INITIALS[init] || '' : '';
    const finalZhuyin = PINYIN_TO_ZHUYIN_FINALS[finalPart] || finalPart;
    zhuyinBody = initZhuyin + finalZhuyin;
  }

  if (isNeutral) {
    return '˙' + zhuyinBody;
  }

  const toneSymbol = ZHUYIN_TONE_SYMBOLS[tone] || '';
  return zhuyinBody + toneSymbol;
};

/**
 * Converts a Pinyin string (space-separated or full sentence) to Zhuyin
 */
export const pinyinTextToZhuyin = (text: string): string => {
  return text.split(/\s+/).map(word => {
    // Preserve punctuation
    const match = word.match(/^([^a-zA-Zāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜńňǹm̄ḿ]*)([a-zA-Zāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜńňǹm̄ḿ0-9]+)([^a-zA-Zāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜńňǹm̄ḿ]*)$/);
    if (!match) return word;
    const [, pre, syllable, post] = match;
    return pre + syllableToZhuyin(syllable) + post;
  }).join(' ');
};
