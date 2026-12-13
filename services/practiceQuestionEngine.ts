import { Lesson, QuizQuestion, Vocabulary, MatchingPair } from '../types';
import { pinyinTextToZhuyin } from '../zhuyinData';

export interface RealLifeSentence {
  simplified: string;
  traditional: string;
  blankSimplified: string;
  blankTraditional: string;
  pinyin: string;
  vietnamese: string;
  partsSimplified: string[];
  partsTraditional: string[];
  scenarioTag: string;
}

interface DialogueScenario {
  tag: string;
  speakerASimp: string;
  speakerATrad: string;
  speakerAPinyin: string;
  speakerAViet: string;
  correctSimp: string;
  correctTrad: string;
  correctPinyin: string;
  correctViet: string;
  wrongOptionsSimp: string[];
  wrongOptionsTrad: string[];
  explanation: string;
}

// Curated real-life sentences & dialogues keyed by simplified word for ultra-authentic contexts
const CURATED_WORD_CONTEXTS: Record<string, {
  tag: string;
  simp: string;
  trad: string;
  blankSimp: string;
  blankTrad: string;
  pinyin: string;
  viet: string;
  partsSimp: string[];
  partsTrad: string[];
}> = {
  "你好": {
    tag: "👋 Chào hỏi thực tế",
    simp: "你好，请问这里是台北车站吗？",
    trad: "你好，請問這裡是台北車站嗎？",
    blankSimp: "___，请问这里是台北车站吗？",
    blankTrad: "___，請問這裡是台北車站嗎？",
    pinyin: "Nǐ hǎo, qǐngwèn zhèlǐ shì Táiběi Chēzhàn ma?",
    viet: "Xin chào, xin hỏi đây có phải là ga Đài Bắc không?",
    partsSimp: ["你好，", "请问", "这里是", "台北车站吗？"],
    partsTrad: ["你好，", "請問", "這裡是", "台北車站嗎？"]
  },
  "谢谢": {
    tag: "🏪 Cửa hàng tiện lợi",
    simp: "谢谢你的帮忙，真是太客气了！",
    trad: "謝謝你的幫忙，真是太客氣了！",
    blankSimp: "___你的帮忙，真是太客气了！",
    blankTrad: "___你的幫忙，真是太客氣了！",
    pinyin: "Xièxie nǐ de bāngmáng, zhēn shì tài kèqi le!",
    viet: "Cảm ơn sự giúp đỡ của bạn, bạn thật khách sáo quá!",
    partsSimp: ["谢谢", "你的帮忙，", "真是", "太客气了！"],
    partsTrad: ["謝謝", "你的幫忙，", "真是", "太客氣了！"]
  },
  "对不起": {
    tag: "💬 Giao tiếp lịch sự",
    simp: "对不起，刚才地铁上人太多，我没看到。",
    trad: "對不起，剛才捷運上人太多，我沒看到。",
    blankSimp: "___，刚才地铁上人太多，我没看到。",
    blankTrad: "___，剛才捷運上人太多，我沒看到。",
    pinyin: "Duìbuqǐ, gāngcái jiéyùn shàng rén tài duō, wǒ méi kàndào.",
    viet: "Xin lỗi, vừa nãy trên tàu điện đông người quá, tôi không để ý thấy.",
    partsSimp: ["对不起，", "刚才", "地铁上", "人太多。"],
    partsTrad: ["對不起，", "剛才", "捷運上", "人太多。"]
  },
  "没关系": {
    tag: "💬 Ứng xử hàng ngày",
    simp: "没关系，下次记得早点出门就好了。",
    trad: "沒關係，下次記得早點出門就好了。",
    blankSimp: "___，下次记得早点出门就好了。",
    blankTrad: "___，下次記得早點出門就好了。",
    pinyin: "Méiguānxi, xià cì jìde zǎodiǎn chūmén jiù hǎo le.",
    viet: "Không sao đâu, lần sau nhớ ra khỏi nhà sớm chút là được rồi.",
    partsSimp: ["没关系，", "下次", "记得", "早点出门。"],
    partsTrad: ["沒關係，", "下次", "記得", "早點出門。"]
  },
  "请问": {
    tag: "🗺️ Hỏi đường",
    simp: "请问，附近的便利商店往哪边走？",
    trad: "請問，附近的便利商店往哪邊走？",
    blankSimp: "___，附近的便利商店往哪边走？",
    blankTrad: "___，附近的便利商店往哪邊走？",
    pinyin: "Qǐngwèn, fùjìn de biànlì shāngdiàn wǎng nǎbiān zǒu?",
    viet: "Xin hỏi, cửa hàng tiện lợi gần đây đi về phía nào vậy?",
    partsSimp: ["请问，", "附近的", "便利商店", "往哪边走？"],
    partsTrad: ["請問，", "附近的", "便利商店", "往哪邊走？"]
  },
  "珍珠奶茶": {
    tag: "🧋 Gọi đồ uống",
    simp: "老板，我要一杯珍珠奶茶，半糖少冰。",
    trad: "老闆，我要一杯珍珠奶茶，半糖少冰。",
    blankSimp: "老板，我要一杯___，半糖少冰。",
    blankTrad: "老闆，我要一杯___，半糖少冰。",
    pinyin: "Lǎobǎn, wǒ yào yì bēi zhēnzhū nǎichá, bàn táng shǎo bīng.",
    viet: "Chủ quán ơi, cho tôi một ly trà sữa trân châu, nửa đường ít đá.",
    partsSimp: ["我要", "一杯", "珍珠奶茶，", "半糖少冰。"],
    partsTrad: ["我要", "一杯", "珍珠奶茶，", "半糖少冰。"]
  },
  "牛肉面": {
    tag: "🍜 Quán ăn địa phương",
    simp: "这家巷口的牛肉面汤头很香，每天都客满。",
    trad: "這家巷口的牛肉麵湯頭很香，每天都客滿。",
    blankSimp: "这家巷口的___汤头很香，每天都客满。",
    blankTrad: "這家巷口的___湯頭很香，每天都客滿。",
    pinyin: "Zhè jiā xiàngkǒu de niúròumiàn tāngtóu hěn xiāng, měitiān dōu kèmǎn.",
    viet: "Mì bò ở quán đầu hẻm này nước dùng rất thơm, ngày nào cũng kín bàn.",
    partsSimp: ["这家店的", "牛肉面", "非常香，", "每天都客满。"],
    partsTrad: ["這家店的", "牛肉麵", "非常香，", "每天都客滿。"]
  },
  "捷运": {
    tag: "🚇 Tàu điện MRT",
    simp: "台北的捷运又快又干净，坐车很方便。",
    trad: "台北的捷運又快又乾淨，搭車很方便。",
    blankSimp: "台北的___又快又干净，坐车很方便。",
    blankTrad: "台北的___又快又乾淨，搭車很方便。",
    pinyin: "Táiběi de jiéyùn yòu kuài yòu gānjìng, dāchē hěn fāngbiàn.",
    viet: "Tàu điện ngầm MRT ở Đài Bắc vừa nhanh vừa sạch sẽ, đi lại rất tiện lợi.",
    partsSimp: ["台北的", "捷运", "又快又干净，", "非常方便。"],
    partsTrad: ["台北的", "捷運", "又快又乾淨，", "非常方便。"]
  },
  "悠游卡": {
    tag: "💳 Thanh toán & Thẻ",
    simp: "进站的时候只要刷一下悠游卡就可以了。",
    trad: "進站的時候只要刷一下悠遊卡就可以了。",
    blankSimp: "进站的时候只要刷一下___就可以了。",
    blankTrad: "進站的時候只要刷一下___就可以了。",
    pinyin: "Jìnzhàn de shíhou zhǐyào shuā yíxià yōuyóukǎ jiù kěyǐ le.",
    viet: "Lúc vào ga chỉ cần quẹt nhẹ thẻ EasyCard là được rồi.",
    partsSimp: ["进站的时候", "只要", "刷一下", "悠游卡就行。"],
    partsTrad: ["進站的時候", "只要", "刷一下", "悠遊卡就行。"]
  },
  "便利商店": {
    tag: "🏪 Mua sắm tiện lợi",
    simp: "半夜肚子饿的话，可以去楼下的便利商店买便当。",
    trad: "半夜肚子餓的話，可以去樓下的便利商店買便當。",
    blankSimp: "半夜肚子饿的话，可以去楼下的___买便当。",
    blankTrad: "半夜肚子餓的話，可以去樓下的___買便當。",
    pinyin: "Bànyè dùzi è dehuà, kěyǐ qù lóuxià de biànlì shāngdiàn mǎi biàndāng.",
    viet: "Nếu nửa đêm đói bụng, có thể xuống cửa hàng tiện lợi dưới lầu mua cơm hộp.",
    partsSimp: ["半夜饿了", "可以去", "楼下的", "便利商店。"],
    partsTrad: ["半夜餓了", "可以去", "樓下的", "便利商店。"]
  },
  "便当": {
    tag: "🍱 Bữa trưa công sở",
    simp: "中午工作太忙了，我们去买个便当回办公室吃吧。",
    trad: "中午工作太忙了，我們去買個便當回辦公室吃吧。",
    blankSimp: "中午工作太忙了，我们去买个___回办公室吃吧。",
    blankTrad: "中午工作太忙了，我們去買個___回辦公室吃吧。",
    pinyin: "Zhōngwǔ gōngzuò tài máng le, wǒmen qù mǎi ge biàndāng huí bàngōngshì chī ba.",
    viet: "Buổi trưa công việc bận quá, chúng ta đi mua hộp cơm mang về văn phòng ăn nhé.",
    partsSimp: ["中午太忙了，", "我们去", "买个便当", "吃吧。"],
    partsTrad: ["中午太忙了，", "我們去", "買個便當", "吃吧。"]
  },
  "高铁": {
    tag: "🚄 Tàu cao tốc",
    simp: "从台北搭高铁到高雄只需要一个半小时。",
    trad: "從台北搭高鐵到高雄只需要一個半小時。",
    blankSimp: "从台北搭___到高雄只需要一个半小时。",
    blankTrad: "從台北搭___到高雄只需要一個半小時。",
    pinyin: "Cóng Táiběi dā gāotiě dào Gāoxióng zhǐ xūyào yí ge bàn xiǎoshí.",
    viet: "Đi tàu cao tốc từ Đài Bắc đến Cao Hùng chỉ mất một tiếng rưỡi.",
    partsSimp: ["从台北", "搭高铁", "到高雄", "只要一个半小时。"],
    partsTrad: ["從台北", "搭高鐵", "到高雄", "只要一個半小時。"]
  },
  "健保卡": {
    tag: "🏥 Khám bệnh",
    simp: "去医院看病时，请记得带身份证和健保卡。",
    trad: "去醫院看病時，請記得帶身分證和健保卡。",
    blankSimp: "去医院看病时，请记得带身份证和___。",
    blankTrad: "去醫院看病時，請記得帶身分證和___。",
    pinyin: "Qù yīyuàn kànbìng shí, qǐng jìde dài shēnfènzhèng hé jiànbǎokǎ.",
    viet: "Khi đi bệnh viện khám bệnh, xin hãy nhớ mang theo giấy tờ tùy thân và thẻ bảo hiểm y tế.",
    partsSimp: ["看病的时候，", "请记得", "带上", "健保卡。"],
    partsTrad: ["看病的時候，", "請記得", "帶上", "健保卡。"]
  },
  "面试": {
    tag: "💼 Phỏng vấn xin việc",
    simp: "为了准备下周的面试，他每天都在练习自我介绍。",
    trad: "為了準備下週的面試，他每天都在練習自我介紹。",
    blankSimp: "为了准备下周的___，他每天都在练习自我介绍。",
    blankTrad: "為了準備下週的___，他每天都在練習自我介紹。",
    pinyin: "Wèile zhǔnbèi xià zhōu de miànshì, tā měitiān dōu zài liànxí zìwǒ jièshào.",
    viet: "Để chuẩn bị cho buổi phỏng vấn tuần tới, ngày nào anh ấy cũng luyện tập tự giới thiệu bản thân.",
    partsSimp: ["为了准备", "下周的面试，", "他每天都", "认真练习。"],
    partsTrad: ["為了準備", "下週的面試，", "他每天都", "認真練習。"]
  },
  "人工智能": {
    tag: "🤖 Công nghệ AI",
    simp: "人工智慧正在快速改变我们的工作和生活方式。",
    trad: "人工智慧正在快速改變我們的工作和生活方式。",
    blankSimp: "___正在快速改变我们的工作和生活方式。",
    blankTrad: "___正在快速改變我們的工作和生活方式。",
    pinyin: "Réngōng zhìhuì zhèngzài kuàisù gǎibiàn wǒmen de gōngzuò hé shēnghuó fāngshì.",
    viet: "Trí tuệ nhân tạo đang thay đổi nhanh chóng cách làm việc và sinh hoạt của chúng ta.",
    partsSimp: ["人工智能", "正在", "快速改变", "我们的生活。"],
    partsTrad: ["人工智慧", "正在", "快速改變", "我們的生活。"]
  },
  "人工智慧": {
    tag: "🤖 Công nghệ AI",
    simp: "人工智能正在快速改变我们的工作和生活方式。",
    trad: "人工智慧正在快速改變我們的工作和生活方式。",
    blankSimp: "___正在快速改变我们的工作和生活方式。",
    blankTrad: "___正在快速改變我們的工作和生活方式。",
    pinyin: "Réngōng zhìhuì zhèngzài kuàisù gǎibiàn wǒmen de gōngzuò hé shēnghuó fāngshì.",
    viet: "Trí tuệ nhân tạo đang thay đổi nhanh chóng cách làm việc và sinh hoạt của chúng ta.",
    partsSimp: ["人工智能", "正在", "快速改变", "我们的生活。"],
    partsTrad: ["人工智慧", "正在", "快速改變", "我們的生活。"]
  },
  "潜移默化": {
    tag: "📚 Thành ngữ ứng dụng",
    simp: "多听多读会在潜移默化中提高你的语感。",
    trad: "多聽多讀會在潛移默化中提高你的語感。",
    blankSimp: "多听多读会在___中提高你的语感。",
    blankTrad: "多聽多讀會在___中提高你的語感。",
    pinyin: "Duō tīng duō dú huì zài qiányímòhuà zhōng tígāo nǐ de yǔgǎn.",
    viet: "Nghe nhiều đọc nhiều sẽ giúp nâng cao cảm giác ngôn ngữ của bạn một cách mưa dầm thấm lâu.",
    partsSimp: ["多听多读", "会在", "潜移默化中", "提高语感。"],
    partsTrad: ["多聽多讀", "會在", "潛移默化中", "提高語感。"]
  },
  "一举两得": {
    tag: "📚 Thành ngữ ứng dụng",
    simp: "骑脚踏车上班既省钱又能运动，真是一举两得。",
    trad: "騎腳踏車上班既省錢又能運動，真是一舉兩得。",
    blankSimp: "骑脚踏车上班既省钱又能运动，真是___。",
    blankTrad: "騎腳踏車上班既省錢又能運動，真是___。",
    pinyin: "Qí jiǎotàchē shàngbān jì shěngqián yòu néng yùndòng, zhēn shì yìjǔliǎngdé.",
    viet: "Đạp xe đi làm vừa tiết kiệm tiền vừa tập thể dục được, đúng là một công đôi việc.",
    partsSimp: ["骑车上班", "既省钱", "又能运动，", "真是一举两得。"],
    partsTrad: ["騎車上班", "既省錢", "又能運動，", "真是一舉兩得。"]
  },
  "循序渐进": {
    tag: "📚 Thành ngữ học tập",
    simp: "学习语言必须循序渐进，每天进步一点点。",
    trad: "學習語言必須循序漸進，每天進步一點點。",
    blankSimp: "学习语言必须___，每天进步一点点。",
    blankTrad: "學習語言必須___，每天進步一點點。",
    pinyin: "Xuéxí yǔyán bìxū xúnxùjiànjìn, měitiān jìnbù yìdiǎndiǎn.",
    viet: "Học ngoại ngữ phải tuần tự từng bước tiến lên, mỗi ngày tiến bộ một chút.",
    partsSimp: ["学习语言", "必须", "循序渐进，", "不能急躁。"],
    partsTrad: ["學習語言", "必須", "循序漸進，", "不能急躁。"]
  }
};

// Authentic real-life situational dialogues rotated across lessons
const REAL_LIFE_DIALOGUES: DialogueScenario[] = [
  {
    tag: "🧋 Tại quán trà sữa",
    speakerASimp: "您好，请问今天的饮料甜度和冰块要怎么调整？",
    speakerATrad: "您好，請問今天的飲料甜度和冰塊要怎麼調整？",
    speakerAPinyin: "Nínhǎo, qǐngwèn jīntiān de yǐnliào tiándù hé bīngkuài yào zěnme tiáozhěng?",
    speakerAViet: "Xin chào, xin hỏi độ ngọt và đá cho đồ uống hôm nay bạn muốn điều chỉnh thế nào?",
    correctSimp: "麻烦帮我做微糖少冰，谢谢！",
    correctTrad: "麻煩幫我做微糖少冰，謝謝！",
    correctPinyin: "Máfán bāng wǒ zuò wéitáng shǎobīng, xièxie!",
    correctViet: "Phiền bạn làm giúp tôi ít đường ít đá nhé, cảm ơn!",
    wrongOptionsSimp: [
      "今天天气很冷，我不想去学校。",
      "我住在台北车站旁边。",
      "这张卡片不能用来买电脑。"
    ],
    wrongOptionsTrad: [
      "今天天氣很冷，我不想去學校。",
      "我住在台北車站旁邊。",
      "這張卡片不能用來買電腦。"
    ],
    explanation: "Khi gọi đồ uống tại quán (đặc biệt ở Đài Loan/Trung Quốc), nhân viên thường hỏi 甜度 (độ ngọt) và 冰塊 (lượng đá). Câu đáp chuẩn tự nhiên là '微糖少冰' (ít đường 30%, ít đá)."
  },
  {
    tag: "🚇 Hỏi đường đi tàu điện",
    speakerASimp: "不好意思，请问附近有地铁站吗？我要去市区。",
    speakerATrad: "不好意思，請問附近有捷運站嗎？我要去市區。",
    speakerAPinyin: "Bù hǎoyìsi, qǐngwèn fùjìn yǒu jiéyùnzhàn ma? Wǒ yào qù shìqū.",
    speakerAViet: "Xin lỗi, cho hỏi gần đây có ga tàu điện ngầm không? Tôi muốn vào khu trung tâm.",
    correctSimp: "往前走两百公尺，在路口右转就看到了。",
    correctTrad: "往前走兩百公尺，在路口右轉就看到了。",
    correctPinyin: "Wǎng qián zǒu liǎngbǎi gōngchǐ, zài lùkǒu yòuzhuǎn jiù kàndào le.",
    correctViet: "Đi thẳng về phía trước 200 mét, rẽ phải ở ngã tư là thấy ngay.",
    wrongOptionsSimp: [
      "这碗牛肉面只要一百五十块。",
      "我昨天晚上十一点才睡觉。",
      "请先到柜台挂号并出示证件。"
    ],
    wrongOptionsTrad: [
      "這碗牛肉麵只要一百五十塊。",
      "我昨天晚上十一點才睡覺。",
      "請先到櫃檯掛號並出示證件。"
    ],
    explanation: "Khi chỉ đường thực tế thường dùng các từ chỉ hướng như 往前走 (đi thẳng), 在路口右轉 (rẽ phải ở ngã tư), 就看到了 (sẽ nhìn thấy ngay)."
  },
  {
    tag: "🏪 Thanh toán ở cửa hàng",
    speakerASimp: "您好，一共是一百二十元，请问怎么付款呢？",
    speakerATrad: "您好，一共是一百二十元，請問怎麼付款呢？",
    speakerAPinyin: "Nínhǎo, yígòng shì yìbǎi èrshí yuán, qǐngwèn zěnme fùkuǎn ne?",
    speakerAViet: "Xin chào, tổng cộng là 120 tệ, xin hỏi bạn thanh toán bằng cách nào ạ?",
    correctSimp: "我用现金，还需要一个袋子，谢谢。",
    correctTrad: "我用悠遊卡付，不用袋子，謝謝。",
    correctPinyin: "Wǒ yòng yōuyóukǎ fù, búyòng dàizi, xièxie.",
    correctViet: "Tôi thanh toán bằng thẻ / tiền mặt, không cần túi nilon đâu, cảm ơn.",
    wrongOptionsSimp: [
      "他是我哥哥的大学同学。",
      "我每天早上七点半起床跑步。",
      "明天的会议改到下午三点。"
    ],
    wrongOptionsTrad: [
      "他是我哥哥的大學同學。",
      "我每天早上七點半起床跑步。",
      "明天的會議改到下午三點。"
    ],
    explanation: "Trong tình huống tính tiền tại cửa hàng tiện lợi, nhân viên hỏi cách thanh toán (怎麼付款), người mua thường trả lời dùng thẻ gì/tiền mặt và có cần túi đựng (袋子) hay không."
  },
  {
    tag: "🏥 Tại phòng khám / bệnh viện",
    speakerASimp: "请问您哪里不舒服？什么时候开始发烧的？",
    speakerATrad: "請問您哪裡不舒服？什麼時候開始發燒的？",
    speakerAPinyin: "Qǐngwèn nín nǎlǐ bù shūfu? Shénme shíhou kāishǐ fāshāo de?",
    speakerAViet: "Xin hỏi bạn thấy khó chịu ở đâu? Bị sốt từ lúc nào vậy?",
    correctSimp: "我从昨晚开始喉咙痛，今天早上有点发烧。",
    correctTrad: "我從昨晚開始喉嚨痛，今天早上有點發燒。",
    correctPinyin: "Wǒ cóng zuówǎn kāishǐ hóulóng tòng, jīntiān zǎoshang yǒudiǎn fāshāo.",
    correctViet: "Tôi bị đau họng từ tối qua, sáng nay có hơi sốt nhẹ.",
    wrongOptionsSimp: [
      "这份履历表写得非常清楚。",
      "我们周末一起去逛夜市吃小吃吧。",
      "请把这本书借给你的朋友。"
    ],
    wrongOptionsTrad: [
      "這份履歷表寫得非常清楚。",
      "我們週末一起去逛夜市吃小吃吧。",
      "請把這本書借給你的朋友。"
    ],
    explanation: "Bác sĩ hỏi triệu chứng (哪裡不舒服) và thời điểm phát bệnh (什麼時候開始). Câu trả lời nêu rõ mốc thời gian (從昨晚開始) và triệu chứng (喉嚨痛、有點發燒)."
  },
  {
    tag: "💼 Hẹn lịch họp công việc",
    speakerASimp: "经理，关于新项目的简报，我们什么时候讨论比较好？",
    speakerATrad: "經理，關於新專案的簡報，我們什麼時候討論比較好？",
    speakerAPinyin: "Jīnglǐ, guānyú xīn zhuān'àn de jiǎnbào, wǒmen shénme shíhou tǎolùn bǐjiào hǎo?",
    speakerAViet: "Giám đốc ơi, về bài thuyết trình dự án mới, khi nào chúng ta thảo luận thì tiện ạ?",
    correctSimp: "明天上午十点在三号会议室开会，请准时参加。",
    correctTrad: "明天上午十點在三號會議室開會，請準時參加。",
    correctPinyin: "Míngtiān shàngwǔ shí diǎn zài sānhào huìyìshì kāihuì, qǐng zhǔnshí cānjiā.",
    correctViet: "10 giờ sáng mai họp ở phòng họp số 3, mọi người nhớ tham gia đúng giờ nhé.",
    wrongOptionsSimp: [
      "这颗苹果很甜，你想吃吗？",
      "请问洗手间在二楼还是三楼？",
      "我最喜欢的运动是打篮球。"
    ],
    wrongOptionsTrad: [
      "這顆蘋果很甜，你想吃嗎？",
      "請問洗手間在二樓還是三樓？",
      "我最喜歡的運動是打籃球。"
    ],
    explanation: "Khi đồng nghiệp hỏi thời gian họp (什麼時候討論), câu trả lời chuẩn xác định rõ thời gian (明天上午十點) và địa điểm phòng họp (三號會議室)."
  },
  {
    tag: "🍜 Rủ bạn đi ăn tối",
    speakerASimp: "今晚下班后有空吗？听说夜市新开了一家美食摊。",
    speakerATrad: "今晚下班後有空嗎？聽說夜市新開了一家美食攤。",
    speakerAPinyin: "Jīnwǎn xiàbān hòu yǒukòng ma? Tīngshuō yèshì xīn kāi le yì jiā měishítān.",
    speakerAViet: "Tối nay tan làm có rảnh không? Nghe nói chợ đêm mới mở một quán đồ ăn ngon lắm.",
    correctSimp: "太好了！我正好想去逛逛，我们六点半见吧。",
    correctTrad: "太好了！我正好想去逛逛，我們六點半見吧。",
    correctPinyin: "Tài hǎo le! Wǒ zhènghǎo xiǎng qù guàngguang, wǒmen liùdiǎn bàn jiàn ba.",
    correctViet: "Tuyệt quá! Mình cũng đang muốn đi dạo chợ đêm đây, 6 rưỡi gặp nhau nhé.",
    wrongOptionsSimp: [
      "对不起，我不认识那个老师。",
      "学习语言需要很长时间的积累。",
      "这件衣服的材质非常环保。"
    ],
    wrongOptionsTrad: [
      "對不起，我不認識那個老師。",
      "學習語言需要很長時間的累積。",
      "這件衣服的材質非常環保。"
    ],
    explanation: "Đáp lại lời rủ đi ăn sau giờ làm (下班後有空嗎), '太好了！我正好想去...' thể hiện sự hào hứng tự nhiên và chốt giờ hẹn."
  },
  {
    tag: "🏠 Thuê nhà & Sinh hoạt",
    speakerASimp: "请问这间套房每个月的房租包含水电费吗？",
    speakerATrad: "請問這間套房每個月的房租包含水電費嗎？",
    speakerAPinyin: "Qǐngwèn zhè jiān tàofáng měi ge yuè de fángzū bāohán shuǐdiànfèi ma?",
    speakerAViet: "Cho hỏi tiền thuê căn phòng khép kín này hàng tháng đã bao gồm điện nước chưa ạ?",
    correctSimp: "包含水费和网路，但电费按照一度五元另外算。",
    correctTrad: "包含水費和網路，但電費按照一度五元另外算。",
    correctPinyin: "Bāohán shuǐfèi hé wǎnglù, dàn diànfèi ànzhào yídù wǔ yuán lìngwài suàn.",
    correctViet: "Đã bao gồm tiền nước và Internet, nhưng tiền điện tính riêng 5 tệ một số ạ.",
    wrongOptionsSimp: [
      "我今天坐高铁去高雄出差。",
      "请问你的兴趣是什么？",
      "这门课程一共有三个学分。"
    ],
    wrongOptionsTrad: [
      "我今天搭高鐵去高雄出差。",
      "請問你的興趣是什麼？",
      "這門課程一共有三個學分。"
    ],
    explanation: "Câu hỏi thực tế khi đi thuê phòng ở Đài Loan/Trung Quốc: hỏi tiền thuê (房租) có bao gồm điện nước (水電費) hay không."
  },
  {
    tag: "🎓 Đời sống đại học",
    speakerASimp: "你这学期打算选几门课？听说图书馆周末也很热闹。",
    speakerATrad: "你這學期打算選幾門課？聽說圖書館週末也很熱鬧。",
    speakerAPinyin: "Nǐ zhè xuéqī dǎsuàn xuǎn jǐ mén kè? Tīngshuō túshūguǎn zhōumò yě hěn rènào.",
    speakerAViet: "Học kỳ này bạn định đăng ký mấy môn? Nghe nói cuối tuần thư viện cũng đông lắm.",
    correctSimp: "我选了五门专业课，周末常去图书馆查资料。",
    correctTrad: "我選了五門專業課，週末常去圖書館查資料。",
    correctPinyin: "Wǒ xuǎn le wǔ mén zhuānyèkè, zhōumò cháng qù túshūguǎn chá zīliào.",
    correctViet: "Mình chọn 5 môn chuyên ngành, cuối tuần hay ra thư viện tra cứu tài liệu.",
    wrongOptionsSimp: [
      "请把垃圾拿去楼下分类回收。",
      "我要点一份蛋饼和一杯豆浆。",
      "这双鞋子的折扣非常划算。"
    ],
    wrongOptionsTrad: [
      "請把垃圾拿去樓下分類回收。",
      "我要點一份蛋餅和一杯豆漿。",
      "這雙鞋子的折扣非常划算。"
    ],
    explanation: "Trao đổi về việc chọn môn học (選課) và học tập ở thư viện (圖書館查資料) là chủ đề quen thuộc của du học sinh."
  }
];

function shuffleArray<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function generateToneDistractors(pinyin: string): string[] {
  const toneGroups: Record<string, string[]> = {
    'ā': ['ā', 'á', 'ǎ', 'à'], 'á': ['ā', 'á', 'ǎ', 'à'], 'ǎ': ['ā', 'á', 'ǎ', 'à'], 'à': ['ā', 'á', 'ǎ', 'à'],
    'ē': ['ē', 'é', 'ě', 'è'], 'é': ['ē', 'é', 'ě', 'è'], 'ě': ['ē', 'é', 'ě', 'è'], 'è': ['ē', 'é', 'ě', 'è'],
    'ī': ['ī', 'í', 'ǐ', 'ì'], 'í': ['ī', 'í', 'ǐ', 'ì'], 'ǐ': ['ī', 'í', 'ǐ', 'ì'], 'ì': ['ī', 'í', 'ǐ', 'ì'],
    'ō': ['ō', 'ó', 'ǒ', 'ò'], 'ó': ['ō', 'ó', 'ǒ', 'ò'], 'ǒ': ['ō', 'ó', 'ǒ', 'ò'], 'ò': ['ō', 'ó', 'ǒ', 'ò'],
    'ū': ['ū', 'ú', 'ǔ', 'ù'], 'ú': ['ū', 'ú', 'ǔ', 'ù'], 'ǔ': ['ū', 'ú', 'ǔ', 'ù'], 'ù': ['ū', 'ú', 'ǔ', 'ù'],
    'ǖ': ['ǖ', 'ǘ', 'ǚ', 'ǜ'], 'ǘ': ['ǖ', 'ǘ', 'ǚ', 'ǜ'], 'ǚ': ['ǖ', 'ǘ', 'ǚ', 'ǜ'], 'ǜ': ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
  };

  for (let i = 0; i < pinyin.length; i++) {
    const ch = pinyin[i];
    if (toneGroups[ch]) {
      const opts = toneGroups[ch].map(v => pinyin.substring(0, i) + v + pinyin.substring(i + 1));
      const unique = Array.from(new Set(opts));
      if (unique.length >= 4) return shuffleArray(unique);
    }
  }

  const fallbackCandidates = [
    pinyin,
    pinyin.replace(/^[a-z]+/i, m => (m.startsWith('zh') ? 'ch' : 'zh') + m.slice(1)),
    pinyin.replace(/^[a-z]/i, c => (c.toLowerCase() === 'l' ? 'n' : 'l')),
    pinyin.replace(/^[a-z]/i, c => (c.toLowerCase() === 'm' ? 'f' : 'm')),
    pinyin.replace(/^[a-z]/i, c => (c.toLowerCase() === 'b' ? 'p' : 'b')),
    `${pinyin}1`,
    `${pinyin}2`
  ];
  return shuffleArray(Array.from(new Set(fallbackCandidates)).slice(0, 4));
}

// Detect semantic role of vocabulary item from its Vietnamese meaning and Chinese chars so blank/reorder sentences are grammatically & logically natural
function detectWordRole(word: Vocabulary): 'verb' | 'adj' | 'time' | 'person' | 'place' | 'food' | 'greeting' | 'noun' {
  const v = word.vietnamese.toLowerCase();
  const c = word.simplified;

  if (['你好', '谢谢', '再见', '请', '对不起', '没关系', '请问', '早安', '晚安', '不客气', '不好意思', '祝你顺心'].includes(c)) {
    return 'greeting';
  }
  if (/(trà|cơm|mì|bánh|táo|dứa|dưa|nước|sữa|cà phê|ăn|uống|món)/.test(v)) {
    if (!/(quán|nhà hàng|tiệm)/.test(v)) return 'food';
  }
  if (/(ga |trạm |cửa hàng|tiệm |siêu thị|bệnh viện|trường|văn phòng|thư viện|chợ|nhà hàng|quán )/.test(v)) {
    return 'place';
  }
  if (/(hôm nay|ngày mai|hôm qua|bây giờ|giờ|phút|tuần|tháng|thứ |năm|lúc|tết|buổi)/.test(v)) {
    return 'time';
  }
  if (/(tôi|bạn|anh|chị|em|bố|mẹ|thầy|cô|bác sĩ|giáo viên|đồng nghiệp|khách hàng|sinh viên|học sinh|chồng|vợ|bạn bè|mọi người)/.test(v)) {
    return 'person';
  }
  if (/^(rất |quá |cực |vô cùng |hơi )/.test(v) || /(tốt|đẹp|đắt|rẻ|nóng|lạnh|sạch|vui|khỏe|thuận tiện|đơn giản|khách quan|chủ quan|cao|nhỏ|lớn|mới|cũ|nhanh|chậm)/.test(v)) {
    return 'adj';
  }
  if (/(mua|bán|ăn|uống|nghe|nói|đọc|viết|xem|đi|đến|về|học|làm|giúp|chạy|hát|nhảy|du lịch|chơi|tăng ca|phỏng vấn|xin lỗi|cảm ơn|liên lạc|tranh luận|phân tích|trình bày)/.test(v)) {
    return 'verb';
  }
  return 'noun';
}

// Build a natural real-life sentence for ANY word in the lesson
function buildRealLifeSentence(
  word: Vocabulary,
  scriptMode: 'simplified' | 'traditional',
  variantSeed: number = 0
): RealLifeSentence {
  const curated = CURATED_WORD_CONTEXTS[word.simplified] || CURATED_WORD_CONTEXTS[word.traditional];
  if (curated) {
    return {
      simplified: curated.simp,
      traditional: curated.trad,
      blankSimplified: curated.blankSimp,
      blankTraditional: curated.blankTrad,
      pinyin: curated.pinyin,
      vietnamese: curated.viet,
      partsSimplified: curated.partsSimp,
      partsTraditional: curated.partsTrad,
      scenarioTag: curated.tag
    };
  }

  const role = detectWordRole(word);
  const wS = word.simplified;
  const wT = word.traditional;
  const wP = word.pinyin;
  const wV = word.vietnamese;

  if (role === 'food') {
    const templates = [
      {
        tag: "🍜 Đặt món tại quán",
        s: `老板，请问这里有卖${wS}吗？我想点一份。`,
        t: `老闆，請問這裡有賣${wT}嗎？我想點一份。`,
        bs: `老板，请问这里有卖___吗？我想点一份。`,
        bt: `老闆，請問這裡有賣___嗎？我想點一份。`,
        p: `Lǎobǎn, qǐngwèn zhèlǐ yǒu mài ${wP} ma? Wǒ xiǎng diǎn yí fèn.`,
        v: `Chủ quán ơi, cho hỏi ở đây có bán ${wV} không? Tôi muốn gọi một phần.`,
        ps: ["老板，请问", "这里", `有卖${wS}吗？`, "我想点一份。"],
        pt: ["老闆，請問", "這裡", `有賣${wT}嗎？`, "我想點一份。"]
      },
      {
        tag: "🛒 Đi siêu thị",
        s: `我下班以后要去超市买一些${wS}带回家。`,
        t: `我下班以後要去超市買一些${wT}帶回家。`,
        bs: `我下班以后要去超市买一些___带回家。`,
        bt: `我下班以後要去超市買一些___帶回家。`,
        p: `Wǒ xiàbān yǐhòu yào qù chāoshì mǎi yìxiē ${wP} dài huíjiā.`,
        v: `Sau khi tan làm tôi muốn ghé siêu thị mua một ít ${wV} mang về nhà.`,
        ps: ["我下班以后", "要去超市", `买一些${wS}`, "带回家。"],
        pt: ["我下班以後", "要去超市", `買一些${wT}`, "帶回家。"]
      }
    ];
    const tpl = templates[variantSeed % templates.length];
    return { simplified: tpl.s, traditional: tpl.t, blankSimplified: tpl.bs, blankTraditional: tpl.bt, pinyin: tpl.p, vietnamese: tpl.v, partsSimplified: tpl.ps, partsTraditional: tpl.pt, scenarioTag: tpl.tag };
  }

  if (role === 'place') {
    const templates = [
      {
        tag: "🗺️ Hỏi đường & Di chuyển",
        s: `请问一下，从这里走到${wS}大概要几分钟？`,
        t: `請問一下，從這裡走到${wT}大概要幾分鐘？`,
        bs: `请问一下，从这里走到___大概要几分钟？`,
        bt: `請問一下，從這裡走到___大概要幾分鐘？`,
        p: `Qǐngwèn yíxià, cóng zhèlǐ zǒudào ${wP} dàgài yào jǐ fēnzhōng?`,
        v: `Xin hỏi một chút, từ đây đi bộ tới ${wV} mất khoảng mấy phút ạ?`,
        ps: ["请问一下，", "从这里", `走到${wS}`, "要几分钟？"],
        pt: ["請問一下，", "從這裡", `走到${wT}`, "要幾分鐘？"]
      },
      {
        tag: "📍 Sinh hoạt hàng ngày",
        s: `我每天下午都会经过那家${wS}。`,
        t: `我每天下午都會經過那家${wT}。`,
        bs: `我每天下午都会经过那家___。`,
        bt: `我每天下午都會經過那家___。`,
        p: `Wǒ měitiān xiàwǔ dōu huì jīngguò nà jiā ${wP}.`,
        v: `Chiều nào tôi cũng đi ngang qua ${wV} đó.`,
        ps: ["我每天下午", "都会经过", "那家", `${wS}。`],
        pt: ["我每天下午", "都會經過", "那家", `${wT}。`]
      }
    ];
    const tpl = templates[variantSeed % templates.length];
    return { simplified: tpl.s, traditional: tpl.t, blankSimplified: tpl.bs, blankTraditional: tpl.bt, pinyin: tpl.p, vietnamese: tpl.v, partsSimplified: tpl.ps, partsTraditional: tpl.pt, scenarioTag: tpl.tag };
  }

  if (role === 'time') {
    const templates = [
      {
        tag: "📅 Lên lịch hẹn",
        s: `我们约好${wS}早上九点在车站门口见面。`,
        t: `我們約好${wT}早上九點在車站門口見面。`,
        bs: `我们约好___早上九点在车站门口见面。`,
        bt: `我們約好___早上九點在車站門口見面。`,
        p: `Wǒmen yuēhǎo ${wP} zǎoshang jiǔ diǎn zài chēzhàn ménkǒu jiànmiàn.`,
        v: `Chúng tôi hẹn nhau 9 giờ sáng (${wV}) gặp ở cổng nhà ga.`,
        ps: ["我们约好", `${wS}早上`, "在车站门口", "见面。"],
        pt: ["我們約好", `${wT}早上`, "在車站門口", "見面。"]
      },
      {
        tag: "⏰ Sắp xếp thời gian",
        s: `请问你${wS}有时间一起吃个饭、聊聊天吗？`,
        t: `請問你${wT}有時間一起吃個飯、聊聊天嗎？`,
        bs: `请问你___有时间一起吃个饭、聊聊天吗？`,
        bt: `請問你___有時間一起吃個飯、聊聊天嗎？`,
        p: `Qǐngwèn nǐ ${wP} yǒu shíjiān yìqǐ chī ge fàn, liáoliaotiān ma?`,
        v: `Xin hỏi ${wV} bạn có thời gian cùng đi ăn bữa cơm và trò chuyện không?`,
        ps: ["请问你", `${wS}`, "有时间", "一起吃饭吗？"],
        pt: ["請問你", `${wT}`, "有時間", "一起吃飯嗎？"]
      }
    ];
    const tpl = templates[variantSeed % templates.length];
    return { simplified: tpl.s, traditional: tpl.t, blankSimplified: tpl.bs, blankTraditional: tpl.bt, pinyin: tpl.p, vietnamese: tpl.v, partsSimplified: tpl.ps, partsTraditional: tpl.pt, scenarioTag: tpl.tag };
  }

  if (role === 'person') {
    const templates = [
      {
        tag: "👥 Giới thiệu người thân & bạn bè",
        s: `周末的时候，我常常跟${wS}一起去吃饭喝茶。`,
        t: `週末的時候，我常常跟${wT}一起去吃飯喝茶。`,
        bs: `周末的时候，我常常跟___一起去吃饭喝茶。`,
        bt: `週末的時候，我常常跟___一起去吃飯喝茶。`,
        p: `Zhōumò de shíhou, wǒ chángcháng gēn ${wP} yìqǐ qù chīfàn hēchá.`,
        v: `Vào cuối tuần, tôi thường cùng với ${wV} đi ăn cơm và uống trà.`,
        ps: ["周末的时候，", "我常常", `跟${wS}`, "一起去吃饭。"],
        pt: ["週末的時候，", "我常常", `跟${wT}`, "一起去吃飯。"]
      },
      {
        tag: "💬 Giao tiếp xã hội",
        s: `刚才是${wS}打来电话提醒我们开会吗？`,
        t: `剛才是${wT}打來電話提醒我們開會嗎？`,
        bs: `刚才是___打来电话提醒我们开会吗？`,
        bt: `剛才是___打來電話提醒我們開會嗎？`,
        p: `Gāngcái shì ${wP} dǎlái diànhuà tíxǐng wǒmen kāihuì ma?`,
        v: `Vừa nãy là ${wV} gọi điện nhắc chúng ta họp phải không?`,
        ps: ["刚才是", `${wS}`, "打来电话", "提醒我们吗？"],
        pt: ["剛才是", `${wT}`, "打來電話", "提醒我們嗎？"]
      }
    ];
    const tpl = templates[variantSeed % templates.length];
    return { simplified: tpl.s, traditional: tpl.t, blankSimplified: tpl.bs, blankTraditional: tpl.bt, pinyin: tpl.p, vietnamese: tpl.v, partsSimplified: tpl.ps, partsTraditional: tpl.pt, scenarioTag: tpl.tag };
  }

  if (role === 'adj') {
    const templates = [
      {
        tag: "⭐ Đánh giá & Nhận xét",
        s: `我觉得这家店的服务态度非常${wS}，让人很满意。`,
        t: `我覺得這家店的服務態度非常${wT}，讓人很滿意。`,
        bs: `我觉得这家店的服务态度非常___，让人很满意。`,
        bt: `我覺得這家店的服務態度非常___，讓人很滿意。`,
        p: `Wǒ juéde zhè jiā diàn de fúwù tàidù fēicháng ${wP}, ràng rén hěn mǎnyì.`,
        v: `Tôi thấy thái độ phục vụ của quán này rất ${wV}, khiến khách hàng hài lòng.`,
        ps: ["我觉得", "这里的服务", `非常${wS}，`, "让人很满意。"],
        pt: ["我覺得", "這裡的服務", `非常${wT}，`, "讓人很滿意。"]
      },
      {
        tag: "💬 Trao đổi cảm nhận",
        s: `虽然过程有点复杂，但是最后的结果很${wS}。`,
        t: `雖然過程有點複雜，但是最後的結果很${wT}。`,
        bs: `虽然过程有点复杂，但是最后的结果很___。`,
        bt: `雖然過程有點複雜，但是最後的結果很___。`,
        p: `Suīrán guòchéng yǒudiǎn fùzá, dànshì zuìhòu de jiéguǒ hěn ${wP}.`,
        v: `Tuy quá trình hơi phức tạp một chút, nhưng kết quả cuối cùng lại rất ${wV}.`,
        ps: ["虽然", "过程有点复杂，", "但结果", `很${wS}。`],
        pt: ["雖然", "過程有點複雜，", "但結果", `很${wT}。`]
      }
    ];
    const tpl = templates[variantSeed % templates.length];
    return { simplified: tpl.s, traditional: tpl.t, blankSimplified: tpl.bs, blankTraditional: tpl.bt, pinyin: tpl.p, vietnamese: tpl.v, partsSimplified: tpl.ps, partsTraditional: tpl.pt, scenarioTag: tpl.tag };
  }

  if (role === 'verb') {
    const templates = [
      {
        tag: "🗣️ Kế hoạch hàng ngày",
        s: `下班后如果有时间，我打算去${wS}一下。`,
        t: `下班後如果有時間，我打算去${wT}一下。`,
        bs: `下班后如果有时间，我打算去___一下。`,
        bt: `下班後如果有時間，我打算去___一下。`,
        p: `Xiàbān hòu rúguǒ yǒu shíjiān, wǒ dǎsuàn qù ${wP} yíxià.`,
        v: `Sau khi tan làm nếu có thời gian, tôi dự định đi ${wV} một chút.`,
        ps: ["下班后", "如果有时间，", "我打算去", `${wS}一下。`],
        pt: ["下班後", "如果有時間，", "我打算去", `${wT}一下。`]
      },
      {
        tag: "💬 Hỏi thăm thói quen",
        s: `你平时周末在家里的时候，喜欢${wS}吗？`,
        t: `你平時週末在家裡的時候，喜歡${wT}嗎？`,
        bs: `你平时周末在家里的时候，喜欢___吗？`,
        bt: `你平時週末在家裡的時候，喜歡___嗎？`,
        p: `Nǐ píngshí zhōumò zài jiālǐ de shíhou, xǐhuan ${wP} ma?`,
        v: `Bình thường cuối tuần ở nhà bạn có thích ${wV} không?`,
        ps: ["你平时", "周末在家里，", "喜欢", `${wS}吗？`],
        pt: ["你平時", "週末在家裡，", "喜歡", `${wT}嗎？`]
      }
    ];
    const tpl = templates[variantSeed % templates.length];
    return { simplified: tpl.s, traditional: tpl.t, blankSimplified: tpl.bs, blankTraditional: tpl.bt, pinyin: tpl.p, vietnamese: tpl.v, partsSimplified: tpl.ps, partsTraditional: tpl.pt, scenarioTag: tpl.tag };
  }

  // Default realistic noun/concept templates
  const defaultTemplates = [
    {
      tag: "📱 Tin nhắn & Trao đổi",
      s: `出门以前别忘了检查一下你的${wS}有没有带齐。`,
      t: `出門以前別忘了檢查一下你的${wT}有沒有帶齊。`,
      bs: `出门以前别忘了检查一下你的___有没有带齐。`,
      bt: `出門以前別忘了檢查一下你的___有沒有帶齊。`,
      p: `Chūmén yǐqián bié wàngle jiǎnchá yíxià nǐ de ${wP} yǒu méiyǒu dàiqí.`,
      v: `Trước khi ra khỏi nhà đừng quên kiểm tra xem ${wV} của bạn đã mang đủ chưa nhé.`,
      ps: ["出门以前", "别忘了", `检查你的${wS}`, "有没有带齐。"],
      pt: ["出門以前", "別忘了", `檢查你的${wT}`, "有沒有帶齊。"]
    },
    {
      tag: "📰 Đọc hiểu thực tế",
      s: `今天的新闻和讨论都提到了${wS}的重要性。`,
      t: `今天的新聞和討論都提到了${wT}的重要性。`,
      bs: `今天的新闻和讨论都提到了___的重要性。`,
      bt: `今天的新聞和討論都提到了___的重要性。`,
      p: `Jīntiān de xīnwén hé tǎolùn dōu tídàole ${wP} de zhòngyàoxìng.`,
      v: `Bản tin và cuộc thảo luận hôm nay đều nhắc tới tầm quan trọng của ${wV}.`,
      ps: ["今天的新闻", "都提到了", `${wS}的`, "重要性。"],
      pt: ["今天的新聞", "都提到了", `${wT}的`, "重要性。"]
    }
  ];
  const tpl = defaultTemplates[variantSeed % defaultTemplates.length];
  return {
    simplified: tpl.s,
    traditional: tpl.t,
    blankSimplified: tpl.bs,
    blankTraditional: tpl.bt,
    pinyin: tpl.p,
    vietnamese: tpl.v,
    partsSimplified: tpl.ps,
    partsTraditional: tpl.pt,
    scenarioTag: tpl.tag
  };
}

/**
 * Generates an extensive, diverse pool (50+ unique questions) covering ALL 20 words
 * of the lesson across 10+ practical sub-formats, localized to Simplified or Traditional.
 */
export function buildFullLessonQuestionPool(
  lesson: Lesson,
  scriptMode: 'simplified' | 'traditional',
  sessionNonce: number = 0
): QuizQuestion[] {
  const words = lesson.vocab || [];
  if (words.length < 4) return lesson.quizzes || [];

  const isTrad = scriptMode === 'traditional';
  const getChar = (w: Vocabulary) => (isTrad ? (w.traditional || w.simplified) : w.simplified);
  const pool: QuizQuestion[] = [];
  const count = words.length;

  // Helper to pick distinct distractors from the rest of the lesson
  const pickDistractors = (targetIdx: number, extractor: (w: Vocabulary) => string, needed = 3): string[] => {
    const targetVal = extractor(words[targetIdx]);
    const candidates = words
      .filter((_, idx) => idx !== targetIdx)
      .map(extractor)
      .filter(val => val && val !== targetVal);
    return shuffleArray(Array.from(new Set(candidates))).slice(0, needed);
  };

  // 1. VOCABULARY & LISTENING ACROSS ALL WORDS (Rotating roles so all 20 words get practiced!)
  words.forEach((word, idx) => {
    const ch = getChar(word);
    const zhuyinHint = isTrad ? ` · [${pinyinTextToZhuyin(word.pinyin)}]` : '';

    // 1A: Listening -> Choose Hanzi (for even-indexed words)
    if (idx % 2 === 0) {
      const distractors = pickDistractors(idx, getChar, 3);
      pool.push({
        id: `${lesson.id}-s${sessionNonce}-listen-hanzi-${idx}`,
        signature: `listen-hanzi-${word.simplified}`,
        type: 'listening',
        category: 'listening',
        scenarioTag: '🎧 Nghe nhận diện từ',
        question: `Nghe phát âm chuẩn và chọn chữ Hán (${isTrad ? 'Phồn thể' : 'Giản thể'}) tương ứng:`,
        subQuestion: 'Bấm nút loa (có thể chọn tốc độ chậm 0.75x) rồi chọn chữ Hán đúng.',
        audioText: ch,
        options: shuffleArray([ch, ...distractors]),
        answer: ch,
        explanation: `Âm đọc '${word.pinyin}'${zhuyinHint} là chữ '${ch}', mang nghĩa: '${word.vietnamese}'.`
      });
    } else {
      // 1B: Listening -> Choose Vietnamese meaning (for odd-indexed words)
      const distractors = pickDistractors(idx, w => w.vietnamese, 3);
      pool.push({
        id: `${lesson.id}-s${sessionNonce}-listen-mean-${idx}`,
        signature: `listen-mean-${word.simplified}`,
        type: 'listening',
        category: 'listening',
        scenarioTag: '🎧 Nghe hiểu nghĩa',
        question: 'Nghe từ vựng sau và chọn nghĩa tiếng Việt chính xác:',
        subQuestion: 'Chú ý thanh điệu và âm đầu khi nghe.',
        audioText: ch,
        options: shuffleArray([word.vietnamese, ...distractors]),
        answer: word.vietnamese,
        explanation: `Từ bạn vừa nghe là '${ch}' (${word.pinyin}${zhuyinHint}) có nghĩa là: '${word.vietnamese}'.`
      });
    }

    // 2: Pinyin & Tone recognition (cover 10 diverse words per lesson)
    if (idx % 2 === 0) {
      const toneOpts = generateToneDistractors(word.pinyin);
      pool.push({
        id: `${lesson.id}-s${sessionNonce}-pinyin-${idx}`,
        signature: `pinyin-${word.simplified}`,
        type: 'pinyin',
        category: 'pinyin',
        scenarioTag: '🔤 Luyện thanh điệu',
        question: `Phiên âm Pinyin kèm thanh điệu chuẩn của '${ch}' là đáp án nào?`,
        subQuestion: isTrad
          ? `Tham khảo Chú âm: ${pinyinTextToZhuyin(word.pinyin)} — Chú ý phân biệt thanh 1, 2, 3, 4.`
          : 'Chú ý phân biệt kỹ cao độ thanh điệu (thanh 1 ngang, 2 sắc, 3 hỏi, 4 huyền ngắn).',
        audioText: ch,
        options: toneOpts,
        answer: word.pinyin,
        explanation: `'${ch}' đọc là '${word.pinyin}'${zhuyinHint}, nghĩa là '${word.vietnamese}'.`
      });
    }

    // 3: Bidirectional Vocabulary Choice
    if (idx % 3 === 0) {
      const distractors = pickDistractors(idx, w => w.vietnamese, 3);
      pool.push({
        id: `${lesson.id}-s${sessionNonce}-choice-zh2vi-${idx}`,
        signature: `choice-zh2vi-${word.simplified}`,
        type: 'choice',
        category: 'vocab',
        scenarioTag: '🎯 Phản xạ từ vựng',
        question: `Chữ '${ch}' (${word.pinyin}) mang ý nghĩa nào dưới đây?`,
        options: shuffleArray([word.vietnamese, ...distractors]),
        answer: word.vietnamese,
        explanation: `'${ch}' (${word.pinyin}) nghĩa tiếng Việt là '${word.vietnamese}'.`
      });
    } else if (idx % 3 === 1) {
      const distractors = pickDistractors(idx, getChar, 3);
      pool.push({
        id: `${lesson.id}-s${sessionNonce}-choice-vi2zh-${idx}`,
        signature: `choice-vi2zh-${word.simplified}`,
        type: 'choice',
        category: 'vocab',
        scenarioTag: '🎯 Chọn chữ Hán',
        question: `Từ tiếng Trung (${isTrad ? 'Phồn thể' : 'Giản thể'}) nào có nghĩa là "${word.vietnamese}"?`,
        options: shuffleArray([ch, ...distractors]),
        answer: ch,
        explanation: `"${word.vietnamese}" trong tiếng Trung viết là '${ch}' (${word.pinyin}).`
      });
    }

    // 4: Real-life Cloze / Sentence Listening / Reorder / Translation (distribute across all words!)
    const sentence = buildRealLifeSentence(word, scriptMode, sessionNonce + idx);
    const fullSentence = isTrad ? sentence.traditional : sentence.simplified;
    const blankSentence = isTrad ? sentence.blankTraditional : sentence.blankSimplified;
    const parts = isTrad ? sentence.partsTraditional : sentence.partsSimplified;

    if (idx % 4 === 0) {
      // Real-life Cloze
      const distractors = pickDistractors(idx, getChar, 3);
      pool.push({
        id: `${lesson.id}-s${sessionNonce}-blank-${idx}`,
        signature: `blank-${word.simplified}-${sentence.scenarioTag}`,
        type: 'blank',
        category: 'grammar',
        scenarioTag: sentence.scenarioTag,
        question: 'Chọn hoặc gõ từ vựng phù hợp nhất điền vào chỗ trống trong tình huống sau:',
        subQuestion: `Nghĩa câu: "${sentence.vietnamese}"`,
        contextSentence: blankSentence,
        audioText: fullSentence,
        options: shuffleArray([ch, ...distractors]),
        answer: ch,
        explanation: `Đáp án là '${ch}' (${word.pinyin}). Câu hoàn chỉnh: "${fullSentence}" — ${sentence.vietnamese}`
      });
    } else if (idx % 4 === 1) {
      // Real-life Sentence Reorder
      pool.push({
        id: `${lesson.id}-s${sessionNonce}-reorder-${idx}`,
        signature: `reorder-${word.simplified}`,
        type: 'reorder',
        category: 'sentence',
        scenarioTag: sentence.scenarioTag,
        question: `Sắp xếp các cụm từ sau thành câu giao tiếp thực tế hoàn chỉnh (${isTrad ? 'Phồn thể' : 'Giản thể'}):`,
        subQuestion: `Gợi ý nghĩa tiếng Việt: "${sentence.vietnamese}"`,
        audioText: fullSentence,
        sentenceParts: shuffleArray(parts),
        answer: parts.join(''),
        explanation: `Câu chuẩn: "${parts.join('')}" (${sentence.pinyin}) — Nghĩa: "${sentence.vietnamese}"`
      });
    } else if (idx % 4 === 2) {
      // Real-life Sentence Listening Comprehension
      const wrongMeanings = words
        .filter((_, i) => i !== idx)
        .slice(0, 3)
        .map(other => buildRealLifeSentence(other, scriptMode, sessionNonce).vietnamese)
        .filter(v => v !== sentence.vietnamese);

      while (wrongMeanings.length < 3) {
        wrongMeanings.push(`Hôm nay tôi muốn đi dạo phố cùng ${words[(idx + wrongMeanings.length + 1) % count].vietnamese}.`);
      }

      pool.push({
        id: `${lesson.id}-s${sessionNonce}-listen-sent-${idx}`,
        signature: `listen-sent-${word.simplified}`,
        type: 'listening',
        category: 'listening',
        scenarioTag: `🎧 Nghe hiểu thực tế · ${sentence.scenarioTag}`,
        question: 'Nghe đoạn câu giao tiếp thực tế sau và chọn nội dung đúng nhất:',
        subQuestion: 'Lắng nghe trọn câu để nắm bắt từ khóa và ý chính.',
        audioText: fullSentence,
        options: shuffleArray([sentence.vietnamese, ...wrongMeanings.slice(0, 3)]),
        answer: sentence.vietnamese,
        explanation: `Câu bạn nghe được là: "${fullSentence}" (${sentence.pinyin}) — Nghĩa: "${sentence.vietnamese}".`
      });
    } else {
      // Bidirectional Translation (Chinese <-> Vietnamese)
      const isReverse = (idx + sessionNonce) % 2 === 1;
      if (!isReverse) {
        const wrongTranslations = words
          .filter((_, i) => i !== idx)
          .slice(0, 3)
          .map(other => buildRealLifeSentence(other, scriptMode, sessionNonce).vietnamese);
        pool.push({
          id: `${lesson.id}-s${sessionNonce}-trans-zh2vi-${idx}`,
          signature: `trans-zh2vi-${word.simplified}`,
          type: 'translation',
          category: 'sentence',
          scenarioTag: `🔄 Dịch thực tế · ${sentence.scenarioTag}`,
          question: 'Chọn bản dịch tiếng Việt tự nhiên và sát nghĩa nhất cho câu sau:',
          contextSentence: fullSentence,
          audioText: fullSentence,
          options: shuffleArray([sentence.vietnamese, ...wrongTranslations]),
          answer: sentence.vietnamese,
          explanation: `"${fullSentence}" (${sentence.pinyin}) dịch tự nhiên là: "${sentence.vietnamese}".`
        });
      } else {
        const wrongZh = words
          .filter((_, i) => i !== idx)
          .slice(0, 3)
          .map(other => {
            const s = buildRealLifeSentence(other, scriptMode, sessionNonce);
            return isTrad ? s.traditional : s.simplified;
          });
        pool.push({
          id: `${lesson.id}-s${sessionNonce}-trans-vi2zh-${idx}`,
          signature: `trans-vi2zh-${word.simplified}`,
          type: 'translation',
          category: 'sentence',
          scenarioTag: `🔄 Dịch Việt → Trung · ${sentence.scenarioTag}`,
          question: 'Chọn câu tiếng Trung diễn đạt chính xác tình huống tiếng Việt sau:',
          contextSentence: `"${sentence.vietnamese}"`,
          audioText: fullSentence,
          options: shuffleArray([fullSentence, ...wrongZh]),
          answer: fullSentence,
          explanation: `Cách diễn đạt tự nhiên là: "${fullSentence}" (${sentence.pinyin}).`
        });
      }
    }
  });

  // 5. REAL-LIFE SITUATIONAL DIALOGUE RESPONSE QUESTIONS (rotated every session!)
  const rotatedDialogues = shuffleArray(REAL_LIFE_DIALOGUES);
  rotatedDialogues.slice(0, 4).forEach((dlg, dIdx) => {
    const speakerA = isTrad ? dlg.speakerATrad : dlg.speakerASimp;
    const correctAns = isTrad ? dlg.correctTrad : dlg.correctSimp;
    const wrongs = isTrad ? dlg.wrongOptionsTrad : dlg.wrongOptionsSimp;

    pool.push({
      id: `${lesson.id}-s${sessionNonce}-dialogue-${dIdx}`,
      signature: `dialogue-${dlg.tag}-${dIdx}`,
      type: 'choice',
      category: 'sentence',
      scenarioTag: `💬 Phản xạ hội thoại · ${dlg.tag}`,
      question: `Trong tình huống "${dlg.tag}", khi nghe đối phương nói câu dưới đây, bạn nên đáp lại thế nào cho tự nhiên?`,
      subQuestion: `Nghĩa câu hỏi: "${dlg.speakerAViet}" (${dlg.speakerAPinyin})`,
      contextSentence: speakerA,
      audioText: speakerA,
      options: shuffleArray([correctAns, ...wrongs]),
      answer: correctAns,
      explanation: `${dlg.explanation} → Đáp lại chuẩn: "${correctAns}" (${dlg.correctPinyin} — ${dlg.correctViet}).`
    });
  });

  // 6. DYNAMIC MATCHING GAMES (Chunked across all 20 words, plus Pinyin/Zhuyin & Q-A matching!)
  const shuffledWords = shuffleArray(words);
  for (let chunk = 0; chunk < Math.floor(shuffledWords.length / 4); chunk++) {
    const group = shuffledWords.slice(chunk * 4, chunk * 4 + 4);
    if (group.length < 4) break;
    const isPinyinMatch = chunk % 2 === 1;
    pool.push({
      id: `${lesson.id}-s${sessionNonce}-match-${chunk}`,
      signature: `match-${chunk}-${group.map(g => g.simplified).join('-')}`,
      type: 'matching',
      category: 'vocab',
      scenarioTag: isPinyinMatch ? '🧩 Ghép chữ & Phiên âm' : '🧩 Ghép chữ & Nghĩa',
      question: isPinyinMatch
        ? `Nối chữ Hán (${isTrad ? 'Phồn thể' : 'Giản thể'}) với phiên âm ${isTrad ? 'Pinyin / Chú âm' : 'Pinyin'} tương ứng:`
        : `Nối chữ Hán (${isTrad ? 'Phồn thể' : 'Giản thể'}) với nghĩa tiếng Việt chuẩn xác:`,
      subQuestion: 'Chạm 1 ô bên trái rồi chạm ô khớp bên phải để ghép đôi.',
      pairs: group.map((item, gIdx): MatchingPair => ({
        id: `pair-${chunk}-${gIdx}`,
        left: getChar(item),
        right: isPinyinMatch
          ? `${item.pinyin}${isTrad ? ` · ${pinyinTextToZhuyin(item.pinyin)}` : ''}`
          : `${item.vietnamese} (${item.pinyin})`
      })),
      answer: 'Đã nối đúng tất cả các cặp từ',
      explanation: `Tổng hợp: ${group.map(m => `${getChar(m)} (${m.pinyin}) = ${m.vietnamese}`).join(' • ')}.`
    });
  }

  // 7. REAL-LIFE Q&A DIALOGUE MATCHING GAME
  const qaSlice = shuffleArray(REAL_LIFE_DIALOGUES).slice(0, 3);
  if (qaSlice.length >= 3) {
    pool.push({
      id: `${lesson.id}-s${sessionNonce}-match-qa`,
      signature: `match-qa-${qaSlice.map(q => q.tag).join('-')}`,
      type: 'matching',
      category: 'sentence',
      scenarioTag: '💬 Ghép cặp hội thoại thực tế',
      question: 'Nối câu hỏi/tình huống thực tế ở cột trái với câu phản hồi tự nhiên ở cột phải:',
      subQuestion: 'Đọc kỹ ngữ cảnh đời sống hàng ngày để ghép đúng cặp đối thoại.',
      pairs: qaSlice.map((dlg, idx): MatchingPair => ({
        id: `qa-pair-${idx}`,
        left: isTrad ? dlg.speakerATrad : dlg.speakerASimp,
        right: isTrad ? dlg.correctTrad : dlg.correctSimp
      })),
      answer: 'Đã nối đúng tất cả cặp hội thoại thực tế',
      explanation: qaSlice.map(d => `[${d.tag}] ${isTrad ? d.speakerATrad : d.speakerASimp} → ${isTrad ? d.correctTrad : d.correctSimp}`).join(' | ')
    });
  }

  return pool;
}

/**
 * Selects a balanced, NON-REPEATING practice batch (default 12 questions)
 * using seen signatures stored in localStorage so each session feels fresh.
 */
export function generateNonRepeatingPracticeSet(
  lesson: Lesson,
  scriptMode: 'simplified' | 'traditional',
  storagePrefix: string,
  sessionNonce: number,
  batchSize: number = 12
): {
  questions: QuizQuestion[];
  totalPoolSize: number;
  practicedCount: number;
} {
  const historyKey = `practiced_sigs_${storagePrefix}_${lesson.id}`;
  let seenList: string[] = [];
  try {
    const raw = localStorage.getItem(historyKey);
    if (raw) seenList = JSON.parse(raw);
  } catch {
    seenList = [];
  }
  const seenSet = new Set(seenList);

  const fullPool = buildFullLessonQuestionPool(lesson, scriptMode, sessionNonce);

  // Separate unseen vs seen questions
  let unseen = fullPool.filter(q => !q.signature || !seenSet.has(q.signature));

  // If fewer unseen questions remain than batchSize, recycle oldest signatures smoothly
  if (unseen.length < Math.min(batchSize, fullPool.length)) {
    seenSet.clear();
    unseen = [...fullPool];
  }

  // Pick a balanced mix across exercise types so every practice round has variety!
  const typeOrder: Array<QuizQuestion['type']> = [
    'listening',
    'matching',
    'pinyin',
    'choice',
    'blank',
    'reorder',
    'translation',
    'listening',
    'choice',
    'blank',
    'reorder',
    'matching'
  ];

  const selected: QuizQuestion[] = [];
  const usedIds = new Set<string>();
  const shuffledUnseen = shuffleArray(unseen);

  for (const desiredType of typeOrder) {
    if (selected.length >= batchSize) break;
    const match = shuffledUnseen.find(q => q.type === desiredType && !usedIds.has(q.id));
    if (match) {
      selected.push(match);
      usedIds.add(match.id);
    }
  }

  // Fill any remaining slots with unseen questions of any type
  for (const q of shuffledUnseen) {
    if (selected.length >= batchSize) break;
    if (!usedIds.has(q.id)) {
      selected.push(q);
      usedIds.add(q.id);
    }
  }

  // Record newly selected signatures so next round won't repeat them
  selected.forEach(q => {
    if (q.signature) seenSet.add(q.signature);
  });

  try {
    // Keep at most 120 recent signatures
    const updatedList = Array.from(seenSet).slice(-120);
    localStorage.setItem(historyKey, JSON.stringify(updatedList));
  } catch {
    // ignore storage quota errors
  }

  return {
    questions: shuffleArray(selected),
    totalPoolSize: fullPool.length,
    practicedCount: seenSet.size
  };
}
