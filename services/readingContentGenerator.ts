import {
  Lesson,
  LessonDialogue,
  LessonPassage,
  DialogueLine,
  PassageSentence,
  ReadingQuestion,
  Vocabulary,
  TOCFLBand
} from '../types';

interface ThemeTemplate {
  scenario: string;
  dialogueTitle: string;
  speakerA: string;
  speakerB: string;
  dialogueLines: Array<{
    role: 'A' | 'B';
    simp: string;
    trad: string;
    pinyin: string;
    viet: string;
  }>;
  dialogueQuestions: Array<{
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  }>;
  passageTitle: string;
  passageTopic: string;
  passageSentences: Array<{
    simp: string;
    trad: string;
    pinyin: string;
    viet: string;
  }>;
  passageQuestions: Array<{
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  }>;
}

const THEME_TEMPLATES: ThemeTemplate[] = [
  // 0: Giao tiếp cơ bản & Khởi động
  {
    scenario: '👋 Làm quen & Chào hỏi lần đầu',
    dialogueTitle: 'Hội thoại: Làm quen bạn mới ở lớp tiếng Trung',
    speakerA: 'Minh (阿明)',
    speakerB: 'Linh (小琳)',
    dialogueLines: [
      {
        role: 'A',
        simp: '你好！请问你贵姓？我是新来的越南学生。',
        trad: '你好！請問你貴姓？我是新來的越南學生。',
        pinyin: 'Nǐ hǎo! Qǐngwèn nǐ guìxìng? Wǒ shì xīnlái de Yuènán xuéshēng.',
        viet: 'Xin chào! Xin hỏi bạn họ gì vậy? Tôi là sinh viên Việt Nam mới đến.'
      },
      {
        role: 'B',
        simp: '你好！我姓陈，叫陈小琳。很高兴认识你！',
        trad: '你好！我姓陳，叫陳小琳。很高興認識你！',
        pinyin: 'Nǐ hǎo! Wǒ xìng Chén, jiào Chén Xiǎolín. Hěn gāoxìng rènshi nǐ!',
        viet: 'Chào bạn! Mình họ Trần, tên là Trần Tiểu Lâm. Rất vui được làm quen với bạn!'
      },
      {
        role: 'A',
        simp: '我叫阿明。请问这间教室在二楼吗？',
        trad: '我叫阿明。請問這間教室在二樓嗎？',
        pinyin: 'Wǒ jiào Āmíng. Qǐngwèn zhè jiān jiàoshì zài èrlóu ma?',
        viet: 'Mình tên là A Minh. Cho hỏi phòng học này ở tầng 2 phải không?'
      },
      {
        role: 'B',
        simp: '对，就在前面左边第二间。我们一起上去吧！',
        trad: '對，就在前面左邊第二間。我們一起上去吧！',
        pinyin: 'Duì, jiù zài qiánmiàn zuǒbiān dì-èr jiān. Wǒmen yìqǐ shàngqù ba!',
        viet: 'Đúng rồi, ngay phòng thứ hai bên trái phía trước đấy. Chúng ta cùng đi lên nhé!'
      }
    ],
    dialogueQuestions: [
      {
        question: 'Bạn nữ tên là gì và học ở đâu?',
        options: [
          'Trần Tiểu Lâm, biết rõ vị trí phòng học ở tầng 2',
          'A Minh, sinh viên Việt Nam mới đến tìm thư viện',
          'Lý Hoa, giáo viên dạy tiếng Anh ở tầng 1',
          'Chưa giới thiệu tên trong đoạn hội thoại'
        ],
        answerIndex: 0,
        explanation: 'Tiểu Lâm tự giới thiệu: "我姓陳，叫陳小琳" và chỉ đường phòng học ở tầng 2 bên trái.'
      },
      {
        question: 'Phòng học mà A Minh đang tìm nằm ở đâu?',
        options: [
          'Ở tầng 2, phòng thứ hai bên trái phía trước',
          'Ở tầng 1, ngay cạnh cổng trường',
          'Ở tầng 3, đối diện quán cà phê',
          'Ở khu ký túc xá phía sau'
        ],
        answerIndex: 0,
        explanation: 'Tiểu Lâm trả lời phòng học ở tầng 2 ("在二樓") và "就在前面左邊第二間" (phòng thứ hai bên trái phía trước).'
      }
    ],
    passageTitle: 'Đoạn văn: Ngày đầu tiên đi học tiếng Hoa',
    passageTopic: 'Giới thiệu bản thân & Kết bạn',
    passageSentences: [
      {
        simp: '今天是我第一天来语言中心上课，心里有点紧张。',
        trad: '今天是我第一天來語言中心上課，心裡有點緊張。',
        pinyin: 'Jīntiān shì wǒ dì-yī tiān lái yǔyán zhōngxīn shàngkè, xīnlǐ yǒudiǎn jǐnzhāng.',
        viet: 'Hôm nay là ngày đầu tiên tôi đến trung tâm ngôn ngữ học, trong lòng hơi hồi hộp một chút.'
      },
      {
        simp: '班上有很多来自不同国家的同学，大家都很友善。',
        trad: '班上有很多來自不同國家的同學，大家都很友善。',
        pinyin: 'Bānshàng yǒu hěn duō láizì bùtóng guójiā de tóngxué, dàjiā dōu hěn yǒushàn.',
        viet: 'Trong lớp có rất nhiều bạn học đến từ các quốc gia khác nhau, mọi người đều rất thân thiện.'
      },
      {
        simp: '下课以后，我和新朋友一起用中文自我介绍，还交换了联络方式。',
        trad: '下課以後，我和新朋友一起用中文自我介紹，還交換了聯絡方式。',
        pinyin: 'Xiàkè yǐhòu, wǒ hé xīn péngyou yìqǐ yòng Zhōngwén zìwǒ jièshào, hái jiāohuànle liánluò fāngshì.',
        viet: 'Sau giờ tan học, tôi và người bạn mới cùng giới thiệu bản thân bằng tiếng Trung và trao đổi phương thức liên lạc.'
      }
    ],
    passageQuestions: [
      {
        question: 'Tâm trạng của nhân vật "tôi" trong ngày học đầu tiên như thế nào?',
        options: [
          'Hơi hồi hộp một chút nhưng gặp được bạn bè rất thân thiện',
          'Rất buồn ngủ vì phải dậy quá sớm',
          'Thất vọng vì lớp học không có ai nói chuyện',
          'Lo lắng vì quên mang thẻ học sinh'
        ],
        answerIndex: 0,
        explanation: 'Câu đầu nêu rõ "心裡有點緊張" (hơi hồi hộp) và câu sau nói mọi người "都很友善" (đều rất thân thiện).'
      },
      {
        question: 'Sau khi tan học, hai người bạn đã làm gì?',
        options: [
          'Tự giới thiệu bằng tiếng Trung và trao đổi liên lạc',
          'Đi siêu thị mua đồ dùng học tập',
          'Bắt tàu cao tốc đi du lịch',
          'Về nhà làm bài tập ngữ pháp ngay'
        ],
        answerIndex: 0,
        explanation: 'Câu cuối: "用中文自我介紹，還交換了聯絡方式" (giới thiệu bản thân bằng tiếng Trung và trao đổi liên lạc).'
      }
    ]
  },

  // 1: Gia đình & Bạn bè
  {
    scenario: '🏡 Trò chuyện về gia đình',
    dialogueTitle: 'Hội thoại: Kể về gia đình cuối tuần',
    speakerA: 'An (小安)',
    speakerB: 'Khải (阿凱)',
    dialogueLines: [
      {
        role: 'A',
        simp: '阿凯，你周末常回家看爸爸妈妈吗？',
        trad: '阿凱，你週末常回家看爸爸媽媽嗎？',
        pinyin: 'Ākǎi, nǐ zhōumò cháng huíjiā kàn bàba māma ma?',
        viet: 'A Khải ơi, cuối tuần bạn có thường về nhà thăm bố mẹ không?'
      },
      {
        role: 'B',
        simp: '会啊！我家有四口人：爸妈、姐姐和我。每次回去妈妈都煮很多好吃的菜。',
        trad: '會啊！我家有四口人：爸媽、姊姊和我。每次回去媽媽都煮很多好吃的菜。',
        pinyin: 'Huì a! Wǒ jiā yǒu sì kǒu rén: bàmā, jiějie hé wǒ. Měi cì huíqù māma dōu zhǔ hěn duō hǎochī de cài.',
        viet: 'Có chứ! Nhà mình có 4 người: bố mẹ, chị gái và mình. Mỗi lần về mẹ đều nấu rất nhiều món ngon.'
      },
      {
        role: 'A',
        simp: '真幸福！你姐姐现在也在同一个城市工作吗？',
        trad: '真幸福！你姊姊現在也在同一個城市工作嗎？',
        pinyin: 'Zhēn xìngfú! Nǐ jiějie xiànzài yě zài tóng yí ge chéngshì gōngzuò ma?',
        viet: 'Hạnh phúc thật đấy! Chị gái bạn hiện tại cũng làm việc ở cùng thành phố à?'
      },
      {
        role: 'B',
        simp: '是的，她在一家银行上班，周末我们常一起陪父母散步聊天。',
        trad: '是的，她在一家銀行上班，週末我們常一起陪父母散步聊天。',
        pinyin: 'Shì de, tā zài yì jiā yínháng shàngbān, zhōumò wǒmen cháng yìqǐ péi fùmǔ sànbù liáotiān.',
        viet: 'Đúng vậy, chị ấy làm ở một ngân hàng, cuối tuần tụi mình hay cùng đưa bố mẹ đi dạo và trò chuyện.'
      }
    ],
    dialogueQuestions: [
      {
        question: 'Gia đình A Khải có mấy người và gồm những ai?',
        options: [
          '4 người: bố, mẹ, chị gái và A Khải',
          '3 người: bố, mẹ và A Khải',
          '5 người: ông bà, bố mẹ và em trai',
          '4 người: bố, mẹ, anh trai và A Khải'
        ],
        answerIndex: 0,
        explanation: 'A Khải nói rõ: "我家有四口人：爸媽、姊姊和我" (4 người gồm bố mẹ, chị gái và tôi).'
      },
      {
        question: 'Chị gái của A Khải đang làm việc ở đâu?',
        options: [
          'Làm việc tại một ngân hàng',
          'Dạy học tại trường tiểu học',
          'Làm bác sĩ ở bệnh viện thành phố',
          'Mở quán trà sữa cùng bạn'
        ],
        answerIndex: 0,
        explanation: 'Câu cuối: "她在一家銀行上班" (Chị ấy làm việc ở một ngân hàng).'
      }
    ],
    passageTitle: 'Đoạn văn: Bữa cơm sum họp ngày Chủ nhật',
    passageTopic: 'Gia đình & Xưng hô thân mật',
    passageSentences: [
      {
        simp: '平常大家工作和学习都很忙，只有星期天才能聚在一起吃晚饭。',
        trad: '平常大家工作和學習都很忙，只有星期天才能聚在一起吃晚飯。',
        pinyin: 'Píngcháng dàjiā gōngzuò hé xuéxí dōu hěn máng, zhǐyǒu xīngqītiān cáinéng jù zài yìqǐ chī wǎnfàn.',
        viet: 'Ngày thường mọi người đều bận rộn làm việc và học tập, chỉ có Chủ nhật mới tụ họp cùng ăn bữa tối.'
      },
      {
        simp: '爸爸喜欢泡一壶热茶，一边喝茶一边听我分享学校的趣事。',
        trad: '爸爸喜歡泡一壺熱茶，一邊喝茶一邊聽我分享學校的趣事。',
        pinyin: 'Bàba xǐhuan pào yì hú rèchá, yìbiān hēchá yìbiān tīng wǒ fēnxiǎng xuéxiào de qùshì.',
        viet: 'Bố thích pha một ấm trà nóng, vừa uống trà vừa nghe tôi kể những chuyện vui ở trường.'
      },
      {
        simp: '虽然只是简单的家常菜，但是全家人在一起笑声不断，让我觉得非常温暖。',
        trad: '雖然只是簡單的家常菜，但是全家人在一起笑聲不斷，讓我覺得非常溫暖。',
        pinyin: 'Suīrán zhǐshì jiǎndān de jiāchángcài, dànshì quánjiā rén zài yìqǐ xiàoshēng búduàn, ràng wǒ juéde fēicháng wēnnuǎn.',
        viet: 'Tuy chỉ là những món cơm nhà giản dị, nhưng cả nhà quây quần tiếng cười không ngớt khiến tôi thấy vô cùng ấm áp.'
      }
    ],
    passageQuestions: [
      {
        question: 'Cả gia đình trong đoạn văn thường tụ họp ăn tối vào ngày nào?',
        options: [
          'Ngày Chủ nhật',
          'Tối thứ Tư hàng tuần',
          'Mỗi buổi sáng thứ Bảy',
          'Chỉ vào dịp Tết Nguyên đán'
        ],
        answerIndex: 0,
        explanation: 'Câu đầu nói: "只有星期天才能聚在一起吃晚飯" (chỉ có Chủ nhật mới tụ họp ăn tối cùng nhau).'
      },
      {
        question: 'Bố thường làm gì khi nghe con kể chuyện ở trường?',
        options: [
          'Pha ấm trà nóng và vừa uống trà vừa lắng nghe',
          'Xem tin tức trên tivi một mình',
          'Đi dạo công viên cùng hàng xóm',
          'Chuẩn bị tài liệu cho cuộc họp ngày mai'
        ],
        answerIndex: 0,
        explanation: 'Câu thứ hai: "爸爸喜歡泡一壺熱茶，一邊喝茶一邊聽我分享學校的趣事".'
      }
    ]
  },

  // 2: Ẩm thực & Chợ đêm / Quán trà sữa
  {
    scenario: '🧋 Đặt món & Ẩm thực địa phương',
    dialogueTitle: 'Hội thoại: Gọi đồ uống & Ăn tối cùng bạn',
    speakerA: 'Nhân viên (店員)',
    speakerB: 'Khách hàng (顧客)',
    dialogueLines: [
      {
        role: 'A',
        simp: '欢迎光临！请问今天想喝什么饮料或吃点什么？',
        trad: '歡迎光臨！請問今天想喝什麼飲料或吃點什麼？',
        pinyin: 'Huānyíng guānglín! Qǐngwèn jīntiān xiǎng hē shénme yǐnliào huò chī diǎn shénme?',
        viet: 'Kính chào quý khách! Xin hỏi hôm nay bạn muốn uống đồ uống gì hay ăn chút gì ạ?'
      },
      {
        role: 'B',
        simp: '老板，我要一杯珍珠奶茶，半糖少冰，再加一份牛肉面。',
        trad: '老闆，我要一杯珍珠奶茶，半糖少冰，再加一份牛肉麵。',
        pinyin: 'Lǎobǎn, wǒ yào yì bēi zhēnzhū nǎichá, bàn táng shǎo bīng, zài jiā yí fèn niúròumiàn.',
        viet: 'Chủ quán ơi, cho tôi một ly trà sữa trân châu nửa đường ít đá, thêm một phần mì bò nữa.'
      },
      {
        role: 'A',
        simp: '好的，请问这里用还是外带？一共是两百元。',
        trad: '好的，請問內用還是外帶？一共是兩百元。',
        pinyin: 'Hǎo de, qǐngwèn nèiyòng háishì wàidài? Yígòng shì liǎngbǎi yuán.',
        viet: 'Vâng ạ, xin hỏi bạn dùng tại quán hay mang đi? Tổng cộng là 200 tệ ạ.'
      },
      {
        role: 'B',
        simp: '我外带，请问可以刷卡付款吗？谢谢！',
        trad: '我外帶，請問可以刷卡付款嗎？謝謝！',
        pinyin: 'Wǒ wàidài, qǐngwèn kěyǐ shuākǎ fùkuǎn ma? Xièxie!',
        viet: 'Tôi mang đi, xin hỏi có thể quẹt thẻ thanh toán không? Cảm ơn!'
      }
    ],
    dialogueQuestions: [
      {
        question: 'Vị khách đã gọi ly trà sữa trân châu với mức đường đá thế nào?',
        options: [
          'Nửa đường, ít đá (半糖少冰)',
          'Không đường, nhiều đá',
          'Đường bình thường, không đá',
          'Ít đường 30%, uống nóng'
        ],
        answerIndex: 0,
        explanation: 'Khách gọi rõ: "我要一杯珍珠奶茶，半糖少冰" (một ly trà sữa trân châu, nửa đường ít đá).'
      },
      {
        question: 'Khách chọn ăn tại chỗ hay mang đi, và tổng tiền là bao nhiêu?',
        options: [
          'Mang đi (外帶), tổng cộng 200 tệ',
          'Ăn tại quán, tổng cộng 150 tệ',
          'Mang đi, tổng cộng 120 tệ',
          'Ăn tại quán và trả bằng tiền xu'
        ],
        answerIndex: 0,
        explanation: 'Nhân viên báo "一共是兩百元" (tổng 200 tệ) và khách trả lời "我外帶" (tôi mang đi).'
      }
    ],
    passageTitle: 'Đoạn văn: Dạo chợ đêm thưởng thức món ngon',
    passageTopic: 'Ẩm thực đường phố',
    passageSentences: [
      {
        simp: '每到周末晚上，家附近的夜市总是人山人海，非常热闹。',
        trad: '每到週末晚上，家附近的夜市總是人山人海，非常熱鬧。',
        pinyin: 'Měi dào zhōumò wǎnshang, jiā fùjìn de yèshì zǒngshì rénshān rénhǎi, fēicháng rènào.',
        viet: 'Cứ đến tối cuối tuần, khu chợ đêm gần nhà lúc nào cũng đông nghịt người, vô cùng náo nhiệt.'
      },
      {
        simp: '巷口那家小吃摊的牛肉面汤头香浓，价格也很公道。',
        trad: '巷口那家小吃攤的牛肉麵湯頭香濃，價格也很公道。',
        pinyin: 'Xiàngkǒu nà jiā xiǎochītān de niúròumiàn tāngtóu xiāngnóng, jiàgé yě hěn gōngdào.',
        viet: 'Quán ăn vặt đầu hẻm có món mì bò nước dùng thơm đậm đà, giá cả lại rất phải chăng.'
      },
      {
        simp: '吃完热呼呼的面以后，再买一杯现做的水果茶，真是周末最棒的享受。',
        trad: '吃完熱呼呼的麵以後，再買一杯現做的水果茶，真是週末最棒的享受。',
        pinyin: 'Chīwán rèhūhū de miàn yǐhòu, zài mǎi yì bēi xiànzuò de shuǐguǒchá, zhēn shì zhōumò zuì bàng de xiǎngshòu.',
        viet: 'Ăn xong tô mì nóng hổi rồi mua thêm một ly trà trái cây pha tại chỗ, thật sự là sự tận hưởng tuyệt vời nhất cuối tuần.'
      }
    ],
    passageQuestions: [
      {
        question: 'Quán mì bò ở đầu hẻm được nhận xét như thế nào?',
        options: [
          'Nước dùng thơm đậm đà và giá cả phải chăng',
          'Rất đắt nhưng phục vụ cực nhanh',
          'Chỉ mở cửa vào buổi sáng sớm',
          'Món ăn hơi cay và ít khách'
        ],
        answerIndex: 0,
        explanation: 'Câu thứ hai miêu tả: "湯頭香濃，價格也很公道" (nước dùng thơm đậm đà, giá cũng rất hợp lý).'
      },
      {
        question: 'Sau khi ăn mì nóng xong, tác giả thường làm gì tiếp theo?',
        options: [
          'Mua một ly trà trái cây pha tại chỗ',
          'Bắt xe buýt về nhà ngủ ngay',
          'Mua thêm 2 hộp cơm mang về văn phòng',
          'Vào rạp chiếu phim xem phim đêm'
        ],
        answerIndex: 0,
        explanation: 'Câu cuối: "再買一杯現做的水果茶" (mua thêm một ly trà trái cây pha mới).'
      }
    ]
  },

  // 3: Thời gian, Lịch trình & Mua sắm / Tàu điện
  {
    scenario: '🚇 Giao thông & Lịch trình hàng ngày',
    dialogueTitle: 'Hội thoại: Hẹn giờ đi tàu điện & Gặp mặt',
    speakerA: 'Hùng (大雄)',
    speakerB: 'Phương (小芳)',
    dialogueLines: [
      {
        role: 'A',
        simp: '小芳，我们明天早上几点在捷运站门口见面？',
        trad: '小芳，我們明天早上幾點在捷運站門口見面？',
        pinyin: 'Xiǎofāng, wǒmen míngtiān zǎoshang jǐ diǎn zài jiéyùnzhàn ménkǒu jiànmiàn?',
        viet: 'Tiểu Phương ơi, sáng mai mấy giờ chúng ta gặp nhau ở cổng ga tàu điện ngầm MRT?'
      },
      {
        role: 'B',
        simp: '活动九点半开始，我们九点整集合吧！别忘了带悠游卡。',
        trad: '活動九點半開始，我們九點整集合吧！別忘了帶悠遊卡。',
        pinyin: 'Huódòng jiǔdiǎn bàn kāishǐ, wǒmen jiǔ diǎn zhěng jíhé ba! Bié wàngle dài yōuyóukǎ.',
        viet: 'Hoạt động bắt đầu lúc 9 giờ rưỡi, tụi mình tập trung đúng 9 giờ nhé! Đừng quên mang thẻ EasyCard đấy.'
      },
      {
        role: 'A',
        simp: '没问题！请问坐地铁过去大概要多久？',
        trad: '沒問題！請問搭捷運過去大概要多久？',
        pinyin: 'Méi wèntí! Qǐngwèn dā jiéyùn guòqù dàgài yào duōjiǔ?',
        viet: 'Không thành vấn đề! Cho hỏi đi tàu điện qua đó mất khoảng bao lâu?'
      },
      {
        role: 'B',
        simp: '很快，只要十五分钟就到了，而且车厢非常准时又干净。',
        trad: '很快，只要十五分鐘就到了，而且車廂非常準時又乾淨。',
        pinyin: 'Hěn kuài, zhǐyào shíwǔ fēnzhōng jiù dào le, érqiě chēxiāng fēicháng zhǔnshí yòu gānjìng.',
        viet: 'Nhanh lắm, chỉ mất 15 phút là tới thôi, hơn nữa toa tàu rất đúng giờ và sạch sẽ.'
      }
    ],
    dialogueQuestions: [
      {
        question: 'Hai bạn hẹn tập trung lúc mấy giờ và hoạt động bắt đầu lúc nào?',
        options: [
          'Tập trung lúc 9:00 đúng, hoạt động bắt đầu lúc 9:30',
          'Tập trung lúc 8:30, hoạt động bắt đầu lúc 9:00',
          'Tập trung lúc 9:15, hoạt động bắt đầu lúc 10:00',
          'Tập trung lúc 9:30 tại cổng trường'
        ],
        answerIndex: 0,
        explanation: 'Tiểu Phương nói: "活動九點半開始，我們九點整集合吧！" (Hoạt động 9h30 bắt đầu, tập trung lúc 9h đúng).'
      },
      {
        question: 'Đi tàu điện đến nơi mất bao lâu?',
        options: [
          'Khoảng 15 phút',
          'Khoảng 45 phút',
          'Hơn 1 tiếng đồng hồ',
          'Chỉ mất 5 phút đi bộ'
        ],
        answerIndex: 0,
        explanation: 'Câu cuối: "只要十五分鐘就到了" (chỉ cần 15 phút là tới).'
      }
    ],
    passageTitle: 'Đoạn văn: Thời gian biểu một ngày bận rộn',
    passageTopic: 'Quản lý thời gian & Sinh hoạt',
    passageSentences: [
      {
        simp: '我每天早上七点起床，刷牙洗脸后去便利商店买早餐。',
        trad: '我每天早上七點起床，刷牙洗臉後去便利商店買早餐。',
        pinyin: 'Wǒ měitiān zǎoshang qī diǎn qǐchuáng, shuāyá xǐliǎn hòu qù biànlì shāngdiàn mǎi zǎocān.',
        viet: 'Mỗi sáng tôi thức dậy lúc 7 giờ, đánh răng rửa mặt xong thì ra cửa hàng tiện lợi mua bữa sáng.'
      },
      {
        simp: '八点十分我刷悠游卡进站，搭捷运去公司上班。',
        trad: '八點十分我刷悠遊卡進站，搭捷運去公司上班。',
        pinyin: 'Bā diǎn shí fēn wǒ shuā yōuyóukǎ jìnzhàn, dā jiéyùn qù gōngsī shàngbān.',
        viet: '8 giờ 10 phút tôi quẹt thẻ vào ga, đi tàu điện tới công ty làm việc.'
      },
      {
        simp: '晚上回家后，我会花三十分钟复习今天学到的中文生词和对话。',
        trad: '晚上回家後，我會花三十分鐘複習今天學到的中文生詞和對話。',
        pinyin: 'Wǎnshang huíjiā hòu, wǒ huì huā sānshí fēnzhōng fùxí jīntiān xuédào de Zhōngwén shēngcí hé duìhuà.',
        viet: 'Buổi tối về nhà, tôi dành 30 phút ôn lại từ mới và các đoạn hội thoại tiếng Trung đã học hôm nay.'
      }
    ],
    passageQuestions: [
      {
        question: 'Tác giả thường mua bữa sáng ở đâu mỗi ngày?',
        options: [
          'Tại cửa hàng tiện lợi (便利商店)',
          'Tại căng-tin công ty',
          'Tự nấu phở ở nhà',
          'Ở chợ đêm gần ga tàu'
        ],
        answerIndex: 0,
        explanation: 'Câu đầu nói: "去便利商店買早餐" (đi cửa hàng tiện lợi mua bữa sáng).'
      },
      {
        question: 'Buổi tối tác giả dành bao nhiêu phút để ôn tập tiếng Trung?',
        options: [
          '30 phút ôn từ mới và hội thoại',
          '15 phút luyện viết chữ Hán',
          '1 tiếng đồng hồ nghe nhạc Hoa',
          'Không ôn bài vào buổi tối'
        ],
        answerIndex: 0,
        explanation: 'Câu cuối: "花三十分鐘複習今天學到的中文生詞和對話".'
      }
    ]
  },

  // 4: Trường học, Công việc & Cuộc sống hiện đại
  {
    scenario: '💼 Công việc, Học tập & Đời sống',
    dialogueTitle: 'Hội thoại: Chuẩn bị phỏng vấn & Dự án mới',
    speakerA: 'Trưởng nhóm (組長)',
    speakerB: 'Nhân viên mới (新同事)',
    dialogueLines: [
      {
        role: 'A',
        simp: '你昨天发来的报告内容很清楚，明天的面试和简报都准备好了吗？',
        trad: '你昨天寄來的報告內容很清楚，明天的面試和簡報都準備好了嗎？',
        pinyin: 'Nǐ zuótiān jìlái de bàogào nèiróng hěn qīngchu, míngtiān de miànshì hé jiǎnbào dōu zhǔnbèi hǎo le ma?',
        viet: 'Nội dung báo cáo hôm qua bạn gửi rất rõ ràng, buổi phỏng vấn và bài thuyết trình ngày mai đã chuẩn bị xong chưa?'
      },
      {
        role: 'B',
        simp: '我都准备好了！我还特地练习了用中文介绍这个新项目。',
        trad: '我都準備好了！我還特地練習了用中文介紹這個新專案。',
        pinyin: 'Wǒ dōu zhǔnbèi hǎo le! Wǒ hái tèdì liànxíle yòng Zhōngwén jièshào zhège xīn zhuānàn.',
        viet: 'Tôi chuẩn bị xong cả rồi! Tôi còn đặc biệt luyện tập giới thiệu dự án mới này bằng tiếng Trung nữa.'
      },
      {
        role: 'A',
        simp: '太棒了！明天上午十点在三号会议室见，请准时到场。',
        trad: '太棒了！明天上午十點在三號會議室見，請準時到場。',
        pinyin: 'Tài bàng le! Míngtiān shàngwǔ shí diǎn zài sānhào huìyìshì jiàn, qǐng zhǔnshí dàochǎng.',
        viet: 'Tuyệt quá! 10 giờ sáng mai gặp ở phòng họp số 3 nhé, nhớ đến đúng giờ.'
      },
      {
        role: 'B',
        simp: '好的，我一定提前十分钟到，谢谢您的指导！',
        trad: '好的，我一定提前十分鐘到，謝謝您的指導！',
        pinyin: 'Hǎo de, wǒ yídìng tíqián shí fēnzhōng dào, xièxie nín de zhǐdǎo!',
        viet: 'Vâng ạ, tôi nhất định sẽ đến sớm trước 10 phút, cảm ơn sự chỉ dẫn của anh/chị!'
      }
    ],
    dialogueQuestions: [
      {
        question: 'Cuộc họp/thuyết trình diễn ra vào lúc nào và ở đâu?',
        options: [
          '10 giờ sáng mai tại phòng họp số 3',
          '2 giờ chiều nay tại sảnh chính tầng 1',
          '9 giờ sáng thứ Hai tại quán cà phê',
          '10 giờ sáng mai qua cuộc họp trực tuyến'
        ],
        answerIndex: 0,
        explanation: 'Trưởng nhóm hẹn: "明天上午十點在三號會議室見" (10h sáng mai gặp ở phòng họp số 3).'
      },
      {
        question: 'Người nhân viên mới dự định sẽ đến phòng họp lúc mấy giờ?',
        options: [
          'Đến sớm trước 10 phút (khoảng 9:50)',
          'Đến đúng lúc 10:00',
          'Đến muộn 5 phút vì tắc đường',
          'Đến sớm 1 tiếng để in tài liệu'
        ],
        answerIndex: 0,
        explanation: 'Câu cuối: "我一定提前十分鐘到" (tôi nhất định sẽ đến sớm 10 phút).'
      }
    ],
    passageTitle: 'Đoạn văn: Thói quen học tập hiệu quả mỗi ngày',
    passageTopic: 'Học tập & Phát triển bản thân',
    passageSentences: [
      {
        simp: '学习任何一门外语都需要循序渐进，不能急于求成。',
        trad: '學習任何一門外語都需要循序漸進，不能急於求成。',
        pinyin: 'Xuéxí rènhé yì mén wàiyǔ dōu xūyào xúnxù jiànjìn, bù néng jíyú qiúchéng.',
        viet: 'Học bất kỳ ngoại ngữ nào cũng đều cần tuần tự từng bước, không thể nóng vội cầu thành.'
      },
      {
        simp: '每天早上我都会听十分钟的中文新闻或对话录音，培养语感。',
        trad: '每天早上我都會聽十分鐘的中文新聞或對話錄音，培養語感。',
        pinyin: 'Měitiān zǎoshang wǒ dōu huì tīng shí fēnzhōng de Zhōngwén xīnwén huò duìhuà lùyīn, péiyǎng yǔgǎn.',
        viet: 'Mỗi sáng tôi đều nghe 10 phút bản tin hoặc file ghi âm hội thoại tiếng Trung để nuôi dưỡng cảm giác ngôn ngữ.'
      },
      {
        simp: '遇到不懂的生词时，多读几遍短文并结合生活场景记忆，效果会比死记硬背好得多。',
        trad: '遇到不懂的生詞時，多讀幾遍短文並結合生活場景記憶，效果會比死記硬背好得多。',
        pinyin: 'Yùdào bù dǒng de shēngcí shí, duō dú jǐ biàn duǎnwén bìng jiéhé shēnghuó chǎngjǐng jìyì, xiàoguǒ huì bǐ sǐjì yìngbèi hǎo de duō.',
        viet: 'Khi gặp từ mới chưa hiểu, đọc lại đoạn văn vài lần kết hợp ghi nhớ theo tình huống đời sống sẽ hiệu quả hơn học vẹt rất nhiều.'
      }
    ],
    passageQuestions: [
      {
        question: 'Theo tác giả, mỗi sáng nên làm gì trong 10 phút để rèn cảm giác ngôn ngữ?',
        options: [
          'Nghe bản tin hoặc file ghi âm hội thoại tiếng Trung',
          'Chép mỗi chữ Hán 100 lần',
          'Làm bài thi thử 50 câu ngay lập tức',
          'Chỉ học thuộc danh sách từ đơn lẻ'
        ],
        answerIndex: 0,
        explanation: 'Câu thứ hai: "聽十分鐘的中文新聞或對話錄音，培養語感".'
      },
      {
        question: 'Phương pháp nào được khuyên dùng hơn so với việc học vẹt?',
        options: [
          'Đọc đoạn văn nhiều lần kết hợp ghi nhớ theo ngữ cảnh đời sống',
          'Chỉ xem phim phụ đề tiếng Việt',
          'Học 200 từ một lúc rồi nghỉ cả tuần',
          'Bỏ qua từ mới không cần tra cứu'
        ],
        answerIndex: 0,
        explanation: 'Câu cuối khẳng định: đọc lại đoạn văn kết hợp tình huống thực tế hiệu quả hơn "死記硬背" (học vẹt).'
      }
    ]
  },

  // 5: Khám bệnh, Thuê nhà & Sinh hoạt thực tế
  {
    scenario: '🏥 Sức khỏe & Đời sống thường nhật',
    dialogueTitle: 'Hội thoại: Đăng ký khám bệnh tại phòng khám',
    speakerA: 'Y tá (護理師)',
    speakerB: 'Bệnh nhân (病人)',
    dialogueLines: [
      {
        role: 'A',
        simp: '您好，请先出示您的健保卡或身份证件办理挂号。',
        trad: '您好，請先出示您的健保卡或身分證件辦理掛號。',
        pinyin: 'Nínhǎo, qǐng xiān chūshì nín de jiànbǎokǎ huò shēnfèn zhèngjiàn bànlǐ guàhào.',
        viet: 'Xin chào, xin vui lòng xuất trình thẻ bảo hiểm y tế hoặc giấy tờ tùy thân để làm thủ tục đăng ký khám ạ.'
      },
      {
        role: 'B',
        simp: '给你。我昨天吹到冷风，今天早上开始喉咙痛，还有点发烧。',
        trad: '給你。我昨天吹到冷風，今天早上開始喉嚨痛，還有點發燒。',
        pinyin: 'Gěi nǐ. Wǒ zuótiān chuīdào lěngfēng, jīntiān zǎoshang kāishǐ hóulóng tòng, hái yǒudiǎn fāshāo.',
        viet: 'Gửi bạn. Hôm qua tôi bị trúng gió lạnh, sáng nay bắt đầu đau họng và hơi sốt nữa.'
      },
      {
        role: 'A',
        simp: '好的，请先到旁边量一下体温，然后等叫号进诊间看医生。',
        trad: '好的，請先到旁邊量一下體溫，然後等叫號進診間看醫生。',
        pinyin: 'Hǎo de, qǐng xiān dào pángbiān liáng yíxià tǐwēn, ránhòu děng jiàohào jìn zhěnjiān kàn yīshēng.',
        viet: 'Vâng, mời bạn sang bên cạnh đo thân nhiệt trước, rồi đợi gọi số vào phòng khám gặp bác sĩ nhé.'
      },
      {
        role: 'B',
        simp: '请问前面还有几个人？谢谢你！',
        trad: '請問前面還有幾個人？謝謝你！',
        pinyin: 'Qǐngwèn qiánmiàn hái yǒu jǐ ge rén? Xièxie nǐ!',
        viet: 'Cho hỏi phía trước còn mấy người nữa ạ? Cảm ơn bạn!'
      }
    ],
    dialogueQuestions: [
      {
        question: 'Bệnh nhân đang gặp những triệu chứng gì?',
        options: [
          'Đau họng và hơi sốt từ sáng nay',
          'Đau bụng và chóng mặt suốt 3 ngày',
          'Đau chân vì chạy bộ quá sức',
          'Ho khan và mất ngủ cả tuần'
        ],
        answerIndex: 0,
        explanation: 'Bệnh nhân nói: "今天早上開始喉嚨痛，還有點發燒" (sáng nay bắt đầu đau họng và hơi sốt).'
      },
      {
        question: 'Y tá hướng dẫn bệnh nhân làm gì trước khi vào gặp bác sĩ?',
        options: [
          'Đưa thẻ bảo hiểm đăng ký khám và đo thân nhiệt trước',
          'Đi mua thuốc ở hiệu thuốc đối diện trước',
          'Về nhà nghỉ ngơi đến chiều quay lại',
          'Đóng viện phí rồi chụp X-quang ngay'
        ],
        answerIndex: 0,
        explanation: 'Y tá yêu cầu xuất trình thẻ làm thủ tục ("辦理掛號") và "量一下體溫" (đo thân nhiệt) rồi đợi gọi số.'
      }
    ],
    passageTitle: 'Đoạn văn: Giữ gìn sức khỏe khi thời tiết thay đổi',
    passageTopic: 'Chăm sóc sức khỏe & Thời tiết',
    passageSentences: [
      {
        simp: '最近早晚温差很大，中午很热，到了晚上却突然刮起冷风。',
        trad: '最近早晚溫差很大，中午很熱，到了晚上卻突然刮起冷風。',
        pinyin: 'Zuìjìn zǎowǎn wēnchā hěn dà, zhōngwǔ hěn rè, dàole wǎnshang què tūrán guāqǐ lěngfēng.',
        viet: 'Gần đây chênh lệch nhiệt độ sáng tối rất lớn, buổi trưa nóng bức nhưng đến tối lại đột nhiên nổi gió lạnh.'
      },
      {
        simp: '所以出门的时候，包里最好多带一件薄外套，免得感冒。',
        trad: '所以出門的時候，包裡最好多帶一件薄外套，免得感冒。',
        pinyin: 'Suǒyǐ chūmén de shíhou, bāolǐ zuìhǎo duō dài yí jiàn báo wàitào, miǎnde gǎnmào.',
        viet: 'Vì vậy khi ra ngoài, trong túi tốt nhất nên mang thêm một chiếc áo khoác mỏng để tránh bị cảm lạnh.'
      },
      {
        simp: '平时也要多喝温开水、早睡早起并保持运动习惯，身体才会更健康。',
        trad: '平時也要多喝溫開水、早睡早起並保持運動習慣，身體才會更健康。',
        pinyin: 'Píngshí yě yào duō hē wēnkāishuǐ, zǎoshuì zǎoqǐ bìng bǎochí yùndòng xíguàn, shēntǐ cái huì gèng jiànkāng.',
        viet: 'Bình thường cũng cần uống nhiều nước ấm, ngủ sớm dậy sớm và duy trì thói quen vận động thì cơ thể mới khỏe mạnh hơn.'
      }
    ],
    passageQuestions: [
      {
        question: 'Tại sao tác giả khuyên nên mang theo áo khoác mỏng khi ra ngoài?',
        options: [
          'Vì nhiệt độ sáng tối chênh lệch lớn, tối có gió lạnh dễ bị cảm',
          'Vì trời sắp có bão tuyết kéo dài',
          'Vì văn phòng bật điều hòa bị hỏng',
          'Để che nắng vào buổi trưa'
        ],
        answerIndex: 0,
        explanation: 'Hai câu đầu: "早晚溫差很大...到了晚上卻突然刮起冷風" nên mang áo khoác mỏng "免得感冒" (tránh bị cảm).'
      },
      {
        question: 'Những thói quen nào giúp cơ thể khỏe mạnh hơn được nhắc tới ở cuối bài?',
        options: [
          'Uống nhiều nước ấm, ngủ sớm dậy sớm và giữ thói quen tập thể dục',
          'Ăn nhiều đồ ngọt và uống cà phê mỗi tối',
          'Thức khuya làm việc rồi ngủ bù cuối tuần',
          'Uống vitamin thay cho bữa ăn chính'
        ],
        answerIndex: 0,
        explanation: 'Câu cuối nêu 3 thói quen: "多喝溫開水、早睡早起並保持運動習慣".'
      }
    ]
  }
];

/**
 * Detect semantic role so we can weave a target word from the active lesson
 * naturally into both the dialogue and the short reading passage.
 */
function detectRole(word: Vocabulary): 'food' | 'place' | 'time' | 'adj' | 'verb' | 'noun' {
  const v = word.vietnamese.toLowerCase();
  if (/(trà|cơm|mì|bánh|táo|dứa|dưa|nước|sữa|cà phê|món)/.test(v) && !/(quán|tiệm|nhà hàng)/.test(v)) return 'food';
  if (/(ga |trạm |cửa hàng|tiệm |siêu thị|bệnh viện|trường|văn phòng|thư viện|chợ|nhà hàng|quán )/.test(v)) return 'place';
  if (/(hôm nay|ngày mai|hôm qua|bây giờ|giờ|tuần|tháng|thứ |năm|buổi)/.test(v)) return 'time';
  if (/^(rất |quá |hơi )/.test(v) || /(tốt|đẹp|đắt|rẻ|nóng|lạnh|sạch|vui|khỏe|thuận tiện|đơn giản|quan trọng|khách quan|bền vững)/.test(v)) return 'adj';
  if (/(mua|bán|ăn|uống|nghe|nói|đọc|viết|xem|đi|đến|về|học|làm|giúp|chạy|du lịch|phỏng vấn|liên lạc|phân tích)/.test(v)) return 'verb';
  return 'noun';
}

function buildDynamicVocabSpotlight(word: Vocabulary, lessonId: number): {
  dialogueTurnA: { simp: string; trad: string; pinyin: string; viet: string };
  dialogueTurnB: { simp: string; trad: string; pinyin: string; viet: string };
  passageSent: { simp: string; trad: string; pinyin: string; viet: string };
  questionPrompt: string;
  correctOption: string;
  wrongOptions: string[];
  explanation: string;
} {
  const wS = word.simplified;
  const wT = word.traditional || word.simplified;
  const wP = word.pinyin;
  const wV = word.vietnamese;
  const role = detectRole(word);

  if (role === 'food') {
    return {
      dialogueTurnA: {
        simp: `对了，你今天想顺便买一点“${wS}”回去吗？`,
        trad: `對了，你今天想順便買一點「${wT}」回去嗎？`,
        pinyin: `Duìle, nǐ jīntiān xiǎng shùnbiàn mǎi yìdiǎn "${wP}" huíqù ma?`,
        viet: `À này, hôm nay bạn có muốn tiện đường mua một chút "${wV}" mang về không?`
      },
      dialogueTurnB: {
        simp: `好主意！这里的“${wS}”特别新鲜，我们买一些一起吃吧。`,
        trad: `好主意！這裡的「${wT}」特別新鮮，我們買一些一起吃吧。`,
        pinyin: `Hǎo zhǔyì! Zhèlǐ de "${wP}" tèbié xīnxiān, wǒmen mǎi yìxiē yìqǐ chī ba.`,
        viet: `Ý hay đấy! "${wV}" ở đây đặc biệt tươi ngon, mình mua một ít cùng ăn nhé.`
      },
      passageSent: {
        simp: `今天的笔记里我还记录了实用词“${wS}”（${wV}），在点餐或买东西时几乎天天用得到。`,
        trad: `今天的筆記裡我還記錄了實用詞「${wT}」（${wV}），在點餐或買東西時幾乎天天用得到。`,
        pinyin: `Jīntiān de bǐjì lǐ wǒ hái jìlùle shíyòngcí "${wP}", zài diǎncān huò mǎi dōngxi shí jīhū tiāntiān yòngdedào.`,
        viet: `Trong sổ ghi chú hôm nay tôi còn ghi lại từ thực tế "${wV}", khi gọi món hoặc mua sắm gần như ngày nào cũng dùng tới.`
      },
      questionPrompt: `Từ khóa trọng tâm nào của Bài ${lessonId} được nhắc đến trong phần gợi ý thực tế?`,
      correctOption: `${wT} / ${wS} — ${wV}`,
      wrongOptions: [
        'Một loại phương tiện giao thông công cộng mới',
        'Tên một kỳ thi chứng chỉ vào tháng sau',
        'Địa chỉ của phòng họp số 5'
      ],
      explanation: `Đoạn đọc nhắc trực tiếp đến từ khóa trọng tâm "${wT}" (${wP}), mang nghĩa là "${wV}".`
    };
  }

  if (role === 'place') {
    return {
      dialogueTurnA: {
        simp: `顺便问一下，离这里最近的“${wS}”怎么走比较方便？`,
        trad: `順便問一下，離這裡最近的「${wT}」怎麼走比較方便？`,
        pinyin: `Shùnbiàn wèn yíxià, lí zhèlǐ zuìjìn de "${wP}" zěnme zǒu bǐjiào fāngbiàn?`,
        viet: `Tiện thể cho mình hỏi, "${wV}" gần đây nhất đi đường nào thì thuận tiện nhất?`
      },
      dialogueTurnB: {
        simp: `就在前面路口右转，走三分钟就到那家“${wS}”了！`,
        trad: `就在前面路口右轉，走三分鐘就到那家「${wT}」了！`,
        pinyin: `Jiù zài qiánmiàn lùkǒu yòuzhuǎn, zǒu sān fēnzhōng jiù dào nà jiā "${wP}" le!`,
        viet: `Ngay ngã tư phía trước rẽ phải, đi bộ 3 phút là tới "${wV}" đó rồi!`
      },
      passageSent: {
        simp: `住在附近最方便的一点，就是步行几分钟就能抵达“${wS}”（${wV}）。`,
        trad: `住在附近最方便的一點，就是步行幾分鐘就能抵達「${wT}」（${wV}）。`,
        pinyin: `Zhù zài fùjìn zuì fāngbiàn de yìdiǎn, jiùshì bùxíng jǐ fēnzhōng jiù néng dǐdá "${wP}".`,
        viet: `Điểm tiện lợi nhất khi sống ở gần đây là chỉ đi bộ vài phút là có thể đến "${wV}".`
      },
      questionPrompt: `Địa điểm nào trong từ vựng Bài ${lessonId} được nhắc đến là chỉ cần đi bộ vài phút?`,
      correctOption: `${wV} (${wT})`,
      wrongOptions: [
        'Sân bay quốc tế cách trung tâm 2 tiếng',
        'Thư viện cổ ở thành phố khác',
        'Bãi biển ở phía Nam'
      ],
      explanation: `Đoạn văn và hội thoại nêu rõ chỉ đi bộ vài phút là tới "${wV}" (${wP}).`
    };
  }

  if (role === 'verb') {
    return {
      dialogueTurnA: {
        simp: `对了，今天你有空一起“${wS}”吗？我们可以顺便练练口语。`,
        trad: `對了，今天你有空一起「${wT}」嗎？我們可以順便練練口說。`,
        pinyin: `Duìle, jīntiān nǐ yǒukòng yìqǐ "${wP}" ma? Wǒmen kěyǐ shùnbiàn liànlian kǒushuō.`,
        viet: `À này, hôm nay bạn có rảnh cùng "${wV}" không? Tụi mình có thể tiện thể luyện nói luôn.`
      },
      dialogueTurnB: {
        simp: `没问题！我也正打算今天找机会好好“${wS}”一下呢。`,
        trad: `沒問題！我也正打算今天找機會好好「${wT}」一下呢。`,
        pinyin: `Méi wèntí! Wǒ yě zhèng dǎsuàn jīntiān zhǎo jīhuì hǎohāo "${wP}" yíxià ne.`,
        viet: `Được quá! Mình cũng đang định hôm nay tìm dịp "${wV}" một chút đây.`
      },
      passageSent: {
        simp: `在日常生活中多找机会实践“${wS}”（${wV}），能让我们更快掌握真实语境。`,
        trad: `在日常生活中多找機會實踐「${wT}」（${wV}），能讓我們更快掌握真實語境。`,
        pinyin: `Zài rìcháng shēnghuó zhōng duō zhǎo jīhuì shíjiàn "${wP}", néng ràng wǒmen gèng kuài zhǎngwò zhēnshí yǔjìng.`,
        viet: `Trong đời sống hàng ngày, tìm nhiều cơ hội thực hành "${wV}" sẽ giúp chúng ta nắm vững ngữ cảnh thực tế nhanh hơn.`
      },
      questionPrompt: `Hành động thực tế nào (từ vựng Bài ${lessonId}) được hai người hẹn cùng thực hiện hôm nay?`,
      correctOption: `${wV} (${wT})`,
      wrongOptions: [
        'Đi ngủ sớm từ 6 giờ tối',
        'Không nói chuyện với ai cả ngày',
        'Hủy toàn bộ kế hoạch cuối tuần'
      ],
      explanation: `Trong đoạn hội thoại và đoạn văn, từ khóa động từ "${wT}" (${wP}) mang nghĩa "${wV}".`
    };
  }

  // Default (noun / adj / time)
  return {
    dialogueTurnA: {
      simp: `对了，今天课上学的“${wS}”在生活里常见吗？`,
      trad: `對了，今天課上學的「${wT}」在生活裡常見嗎？`,
      pinyin: `Duìle, jīntiān kèshàng xué de "${wP}" zài shēnghuó lǐ chángjiàn ma?`,
      viet: `À này, từ "${wV}" hôm nay học trên lớp có hay gặp trong đời sống không?`
    },
    dialogueTurnB: {
      simp: `非常常见！聊天或看文章时经常会提到“${wS}”，一定要记住哦。`,
      trad: `非常常見！聊天或看文章時經常會提到「${wT}」，一定要記住喔。`,
      pinyin: `Fēicháng chángjiàn! Liáotiān huò kàn wénzhāng shí jīngcháng huì tídào "${wP}", yídìng yào jìzhù o.`,
      viet: `Rất hay gặp luôn! Lúc trò chuyện hay đọc bài viết thường xuyên nhắc tới "${wV}", nhất định phải nhớ kỹ nhé.`
    },
    passageSent: {
      simp: `此外，今天重点掌握的核心表达是“${wS}”（${wV}），它在实际交流中非常实用。`,
      trad: `此外，今天重點掌握的核心表達是「${wT}」（${wV}），它在實際交流中非常實用。`,
      pinyin: `Cǐwài, jīntiān zhòngdiǎn zhǎngwò de héxīn biǎodá shì "${wP}", tā zài shíjì jiāoliú zhōng fēicháng shíyòng.`,
      viet: `Ngoài ra, cách diễn đạt trọng tâm cần nắm hôm nay là "${wV}", từ này cực kỳ hữu ích trong giao tiếp thực tế.`
    },
    questionPrompt: `Từ vựng trọng tâm nào của Bài ${lessonId} được nhấn mạnh là rất hay gặp khi trò chuyện và đọc hiểu?`,
    correctOption: `${wV} (${wT})`,
    wrongOptions: [
      'Một từ cổ ít khi dùng trong đời sống hiện đại',
      'Thuật ngữ toán học chuyên sâu',
      'Tên riêng của một địa danh xa xôi'
    ],
    explanation: `Đoạn đọc nhấn mạnh từ khóa "${wT}" (${wP}) — nghĩa là "${wV}" — rất phổ biến trong giao tiếp và đọc bài.`
  };
}

function selectThemeIndex(lessonId: number, band?: TOCFLBand): number {
  if (band === TOCFLBand.A1) return [0, 2, 3, 1, 3][((lessonId - 1) % 5)];
  if (band === TOCFLBand.A2) return [3, 5, 1, 5, 2][((lessonId - 1) % 5)];
  if (band === TOCFLBand.B1) return [4, 4, 1, 5, 4][((lessonId - 1) % 5)];
  if (band === TOCFLBand.B2 || band === TOCFLBand.C) return [4, 4, 3, 5, 4][((lessonId - 1) % 5)];

  // Map 15 HSK lesson themes onto the 6 authentic multi-scenario templates cleanly
  const themeSlot = (lessonId - 1) % 15;
  const mapTable = [0, 1, 2, 3, 4, 4, 2, 5, 3, 1, 5, 3, 1, 4, 4];
  return mapTable[themeSlot] ?? 0;
}

export function generateLessonReadingContent(
  lesson: Lesson,
  tocflBand?: TOCFLBand
): { dialogue: LessonDialogue; readingPassage: LessonPassage } {
  const tplIdx = selectThemeIndex(lesson.id, tocflBand);
  const tpl = THEME_TEMPLATES[tplIdx];

  const targetWords = lesson.vocab || [];
  const spotlightWord = targetWords[(lesson.id * 3) % Math.max(1, targetWords.length)] || {
    id: 'fallback',
    simplified: '学习',
    traditional: '學習',
    pinyin: 'xuéxí',
    vietnamese: 'học tập'
  };
  const spotlight = buildDynamicVocabSpotlight(spotlightWord, lesson.id);

  // Build Dialogue Lines (base 4 realistic lines + 2 spotlight turns weaving in lesson vocab)
  const dialogueLines: DialogueLine[] = [
    ...tpl.dialogueLines.map((l, idx) => ({
      id: `dlg-${lesson.id}-${idx}`,
      speaker: l.role === 'A' ? tpl.speakerA : tpl.speakerB,
      role: l.role,
      simplified: l.simp,
      traditional: l.trad,
      pinyin: l.pinyin,
      vietnamese: l.viet
    })),
    {
      id: `dlg-${lesson.id}-spot-a`,
      speaker: tpl.speakerA,
      role: 'A',
      simplified: spotlight.dialogueTurnA.simp,
      traditional: spotlight.dialogueTurnA.trad,
      pinyin: spotlight.dialogueTurnA.pinyin,
      vietnamese: spotlight.dialogueTurnA.viet
    },
    {
      id: `dlg-${lesson.id}-spot-b`,
      speaker: tpl.speakerB,
      role: 'B',
      simplified: spotlight.dialogueTurnB.simp,
      traditional: spotlight.dialogueTurnB.trad,
      pinyin: spotlight.dialogueTurnB.pinyin,
      vietnamese: spotlight.dialogueTurnB.viet
    }
  ];

  const dialogueQuestions: ReadingQuestion[] = [
    ...tpl.dialogueQuestions.map((q, idx) => ({
      id: `dlg-q-${lesson.id}-${idx}`,
      question: q.question,
      options: q.options,
      answer: q.options[q.answerIndex],
      explanation: q.explanation
    })),
    {
      id: `dlg-q-${lesson.id}-spot`,
      question: spotlight.questionPrompt,
      options: [spotlight.correctOption, ...spotlight.wrongOptions].sort((a, b) => a.localeCompare(b)),
      answer: spotlight.correctOption,
      explanation: spotlight.explanation
    }
  ];

  // Build Short Passage Sentences (3 cohesive story sentences + 1 lesson-vocab spotlight sentence)
  const passageSentences: PassageSentence[] = [
    ...tpl.passageSentences.map((s, idx) => ({
      id: `psg-${lesson.id}-${idx}`,
      simplified: s.simp,
      traditional: s.trad,
      pinyin: s.pinyin,
      vietnamese: s.viet
    })),
    {
      id: `psg-${lesson.id}-spot`,
      simplified: spotlight.passageSent.simp,
      traditional: spotlight.passageSent.trad,
      pinyin: spotlight.passageSent.pinyin,
      vietnamese: spotlight.passageSent.viet
    }
  ];

  const passageQuestions: ReadingQuestion[] = [
    ...tpl.passageQuestions.map((q, idx) => ({
      id: `psg-q-${lesson.id}-${idx}`,
      question: q.question,
      options: q.options,
      answer: q.options[q.answerIndex],
      explanation: q.explanation
    })),
    {
      id: `psg-q-${lesson.id}-spot`,
      question: `Theo câu cuối đoạn văn, biểu đạt cốt lõi "${spotlightWord.vietnamese}" giúp ích điều gì?`,
      options: [
        'Rất hữu ích khi áp dụng vào tình huống giao tiếp thực tế hàng ngày',
        'Chỉ dùng khi viết báo cáo tài chính cuối năm',
        'Không cần thiết cho người mới bắt đầu học',
        'Chỉ xuất hiện trong văn học cổ đại'
      ],
      answer: 'Rất hữu ích khi áp dụng vào tình huống giao tiếp thực tế hàng ngày',
      explanation: `Câu cuối đoạn văn khẳng định từ "${spotlightWord.traditional || spotlightWord.simplified}" (${spotlightWord.vietnamese}) rất hữu ích trong giao tiếp thực tế.`
    }
  ];

  // Pick up to 5 key words from the lesson (starting with spotlightWord)
  const keywords = [
    spotlightWord,
    ...targetWords.filter(w => w.id !== spotlightWord.id).slice(0, 4)
  ].map(w => ({
    simplified: w.simplified,
    traditional: w.traditional || w.simplified,
    pinyin: w.pinyin,
    vietnamese: w.vietnamese
  }));

  return {
    dialogue: {
      title: tpl.dialogueTitle,
      scenario: tpl.scenario,
      lines: dialogueLines,
      questions: dialogueQuestions
    },
    readingPassage: {
      title: tpl.passageTitle,
      topic: tpl.passageTopic,
      sentences: passageSentences,
      keywords,
      questions: passageQuestions
    }
  };
}
