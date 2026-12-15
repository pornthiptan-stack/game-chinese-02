import type { QuizQuestion } from "../types";

export const CURATED_QUESTIONS: QuizQuestion[] = [
  {
    id: "q-01",
    category: "อาหาร",
    level: "YCT 1",
    sentenceWithBlank: "我每天早上喜欢喝一杯 [ ? ]。",
    fullSentence: "我每天早上喜欢喝一杯牛奶。",
    fullPinyin: "Wǒ měitiān zǎoshang xǐhuan hē yì bēi niúnǎi.",
    thaiTranslation: "ทุกๆ เช้าฉันชอบดื่มนม 1 แก้ว",
    praiseMessage:
      "เก่งสุดๆ ไปเลยจ้า! 👏 ดื่มนมตอนเช้าช่วยให้ร่างกายแข็งแรง โตไวๆ นะ!",
    correctOptionId: "A",
    options: [
      {
        id: "A",
        hanzi: "牛奶",
        pinyin: "niúnǎi",
        emoji: "🥛",
        thaiMeaning: "นมวัว",
        wrongFeedback: "",
      },
      {
        id: "B",
        hanzi: "书包",
        pinyin: "shūbāo",
        emoji: "🎒",
        thaiMeaning: "กระเป๋านักเรียน",
        wrongFeedback:
          "คำว่า 书包 (shūbāo) แปลว่า 'กระเป๋านักเรียน' จ้า เราดื่มกระเป๋าไม่ได้น้า ลองเลือกคำที่เป็นเครื่องดื่มดูใหม่อีกที!",
      },
      {
        id: "C",
        hanzi: "铅笔",
        pinyin: "qiānbǐ",
        emoji: "✏️",
        thaiMeaning: "ดินสอ",
        wrongFeedback:
          "คำว่า 铅笔 (qiānbǐ) แปลว่า 'ดินสอ' เอาไว้เขียนหนังสือจ้า ไม่ใช่ของดื่มนะ ลองเลือกใหม่อีกครั้ง!",
      },
      {
        id: "D",
        hanzi: "小狗",
        pinyin: "xiǎogǒu",
        emoji: "🐶",
        thaiMeaning: "ลูกสุนัข",
        wrongFeedback:
          "คำว่า 小狗 (xiǎogǒu) แปลว่า 'ลูกสุนัข' น้องหมาน่ารักแต่ดื่มไม่ได้นะจ๊ะ ลองเลือกใหม่ดูอีกที!",
      },
    ],
  },
  {
    id: "q-02",
    category: "โรงเรียน",
    level: "YCT 1",
    sentenceWithBlank: "这是我的 [ ? ]，里面有很多课本。",
    fullSentence: "这是我的书包，里面有很多课本。",
    fullPinyin: "Zhè shì wǒ de shūbāo, lǐmiàn yǒu hěn duō kèběn.",
    thaiTranslation: "นี่คือกระเป๋านักเรียนของฉัน ข้างในมีหนังสือเรียนเยอะเลย",
    praiseMessage:
      "ยอดเยี่ยมมากเลย! 🎉 น้องๆ เก็บหนังสือใส่กระเป๋านักเรียนเรียบร้อยมากๆ!",
    correctOptionId: "C",
    options: [
      {
        id: "A",
        hanzi: "西瓜",
        pinyin: "xīguā",
        emoji: "🍉",
        thaiMeaning: "แตงโม",
        wrongFeedback:
          "คำว่า 西瓜 (xīguā) แปลว่า 'แตงโม' จ้า แตงโมเอาไว้กิน ไม่ใช่ที่ใส่หนังสือเรียนน้า ลองใหม่อีกครั้ง!",
      },
      {
        id: "B",
        hanzi: "小猫",
        pinyin: "xiǎomāo",
        emoji: "🐱",
        thaiMeaning: "ลูกแมว",
        wrongFeedback:
          "คำว่า 小猫 (xiǎomāo) แปลว่า 'ลูกแมว' จ้า ข้างในตัวน้องแมวไม่มีหนังสือเรียนนะ ลองเลือกใหม่อีกที!",
      },
      {
        id: "C",
        hanzi: "书包",
        pinyin: "shūbāo",
        emoji: "🎒",
        thaiMeaning: "กระเป๋านักเรียน",
        wrongFeedback: "",
      },
      {
        id: "D",
        hanzi: "面条",
        pinyin: "miàntiáo",
        emoji: "🍜",
        thaiMeaning: "ก๋วยเตี๋ยว / บะหมี่",
        wrongFeedback:
          "คำว่า 面条 (miàntiáo) แปลว่า 'ก๋วยเตี๋ยว' จ้า เอาไว้กินให้อิ่ม ไม่ได้ใส่หนังสือเรียนนะ ลองเลือกใหม่!",
      },
    ],
  },
  {
    id: "q-03",
    category: "สัตว์เลี้ยง",
    level: "YCT 1",
    sentenceWithBlank: "我家有一只可爱的 [ ? ]，它喜欢吃鱼。",
    fullSentence: "我家有一只可爱的小猫，它喜欢吃鱼。",
    fullPinyin: "Wǒ jiā yǒu yì zhī kě'ài de xiǎomāo, tā xǐhuan chī yú.",
    thaiTranslation: "บ้านฉันมีลูกแมวน่ารัก 1 ตัว มันชอบกินปลา",
    praiseMessage:
      "เก่งมากๆ เลยจ้า! 🐾 น้องแมว (小猫) ชอบกินปลาที่สุดเลย เมี้ยวๆ!",
    correctOptionId: "B",
    options: [
      {
        id: "A",
        hanzi: "飞机",
        pinyin: "fēijī",
        emoji: "✈️",
        thaiMeaning: "เครื่องบิน",
        wrongFeedback:
          "คำว่า 飞机 (fēijī) แปลว่า 'เครื่องบิน' จ้า เครื่องบินกินปลาไม่ได้น้า ลองเลือกสัตว์เลี้ยงดูสิ!",
      },
      {
        id: "B",
        hanzi: "小猫",
        pinyin: "xiǎomāo",
        emoji: "🐱",
        thaiMeaning: "ลูกแมว",
        wrongFeedback: "",
      },
      {
        id: "C",
        hanzi: "苹果",
        pinyin: "píngguǒ",
        emoji: "🍎",
        thaiMeaning: "แอปเปิล",
        wrongFeedback:
          "คำว่า 苹果 (píngguǒ) แปลว่า 'แอปเปิล' จ้า เป็นผลไม้ ไม่ใช่สัตว์เลี้ยงที่กินปลานะ ลองอีกที!",
      },
      {
        id: "D",
        hanzi: "椅子",
        pinyin: "yǐzi",
        emoji: "🪑",
        thaiMeaning: "เก้าอี้",
        wrongFeedback:
          "คำว่า 椅子 (yǐzi) แปลว่า 'เก้าอี้' เอาไว้นั่งจ้า กินปลาไม่ได้นะ ลองเลือกใหม่อีกครั้ง!",
      },
    ],
  },
  {
    id: "q-04",
    category: "ครอบครัว",
    level: "YCT 1",
    sentenceWithBlank: "每天晚上，[ ? ] 给我讲好听的故事。",
    fullSentence: "每天晚上，妈妈给我讲好听的故事。",
    fullPinyin: "Měitiān wǎnshang, māma gěi wǒ jiǎng hǎotīng de gùshi.",
    thaiTranslation: "ทุกๆ ตอนเย็น คุณแม่เล่านิทานสนุกๆ ให้ฉันฟัง",
    praiseMessage:
      "ว้าว เก่งจังเลย! 🌟 คุณแม่ (妈妈) เล่านิทานก่อนนอนให้ฟังอบอุ่นที่สุดเลย!",
    correctOptionId: "D",
    options: [
      {
        id: "A",
        hanzi: "桌子",
        pinyin: "zhuōzi",
        emoji: "🪵",
        thaiMeaning: "โต๊ะ",
        wrongFeedback:
          "คำว่า 桌子 (zhuōzi) แปลว่า 'โต๊ะ' จ้า โต๊ะเล่านิทานให้เราฟังไม่ได้น้า ลองเลือกคนในครอบครัวดูสิ!",
      },
      {
        id: "B",
        hanzi: "香蕉",
        pinyin: "xiāngjiāo",
        emoji: "🍌",
        thaiMeaning: "กล้วย",
        wrongFeedback:
          "คำว่า 香蕉 (xiāngjiāo) แปลว่า 'กล้วย' จ้า เป็นผลไม้ พูดไม่ได้นะ ลองเลือกใหม่ดูอีกที!",
      },
      {
        id: "C",
        hanzi: "眼睛",
        pinyin: "yǎnjing",
        emoji: "👀",
        thaiMeaning: "ดวงตา",
        wrongFeedback:
          "คำว่า 眼睛 (yǎnjing) แปลว่า 'ดวงตา' จ้า ดวงตาเอาไว้มองดู ไม่ใช่คนเล่านิทานนะ ลองใหม่อีกครั้ง!",
      },
      {
        id: "D",
        hanzi: "妈妈",
        pinyin: "māma",
        emoji: "👩",
        thaiMeaning: "คุณแม่",
        wrongFeedback: "",
      },
    ],
  },
  {
    id: "q-05",
    category: "การไปเที่ยว",
    level: "YCT 2",
    sentenceWithBlank: "星期天我和爸爸一起去公园 [ ? ]。",
    fullSentence: "星期天我和爸爸一起去公园散步。",
    fullPinyin: "Xīngqītiān wǒ hé bàba yìqǐ qù gōngyuán sànbù.",
    thaiTranslation: "วันอาทิตย์ฉันกับคุณพ่อไปเดินเล่นที่สวนสาธารณะด้วยกัน",
    praiseMessage:
      "เก่งมากเลยจ้า! 🌳 ไปเดินเล่น (散步) ที่สวนสาธารณะอากาศสดชื่นสุดๆ!",
    correctOptionId: "A",
    options: [
      {
        id: "A",
        hanzi: "散步",
        pinyin: "sànbù",
        emoji: "🚶‍♂️",
        thaiMeaning: "เดินเล่น",
        wrongFeedback: "",
      },
      {
        id: "B",
        hanzi: "睡觉",
        pinyin: "shuìjiào",
        emoji: "😴",
        thaiMeaning: "นอนหลับ",
        wrongFeedback:
          "คำว่า 睡觉 (shuìjiào) แปลว่า 'นอนหลับ' จ้า ปกติเรานอนที่บ้าน ไม่ได้ไปนอนที่สวนสาธารณะน้า ลองอีกที!",
      },
      {
        id: "C",
        hanzi: "洗澡",
        pinyin: "xǐzǎo",
        emoji: "🛁",
        thaiMeaning: "อาบน้ำ",
        wrongFeedback:
          "คำว่า 洗澡 (xǐzǎo) แปลว่า 'อาบน้ำ' จ้า อาบน้ำต้องทำในห้องน้ำนะ ไม่ใช่สวนสาธารณะ ลองเลือกใหม่!",
      },
      {
        id: "D",
        hanzi: "做作业",
        pinyin: "zuò zuòyè",
        emoji: "📝",
        thaiMeaning: "ทำการบ้าน",
        wrongFeedback:
          "คำว่า 做作业 (zuò zuòyè) แปลว่า 'ทำการบ้าน' จ้า ไปสวนสาธารณะทั้งที เรามาพักผ่อนกันดีกว่านะ ลองดูคำอื่น!",
      },
    ],
  },
  {
    id: "q-06",
    category: "โรงเรียน",
    level: "YCT 1",
    sentenceWithBlank: "在教室里，我们要认真听 [ ? ] 讲课。",
    fullSentence: "在教室里，我们要认真听老师讲课。",
    fullPinyin: "Zài jiàoshì lǐ, wǒmen yào rènzhēn tīng lǎoshī jiǎngkè.",
    thaiTranslation: "ในห้องเรียน พวกเราต้องตั้งใจฟังคุณครูสอนหนังสือ",
    praiseMessage:
      "ปรบมือให้เลย! 👏 ตั้งใจฟังคุณครู (老师) สอนแบบนี้ น้องๆ เก่งภาษาจีนไวแน่นอน!",
    correctOptionId: "B",
    options: [
      {
        id: "A",
        hanzi: "医生",
        pinyin: "yīshēng",
        emoji: "🩺",
        thaiMeaning: "คุณหมอ",
        wrongFeedback:
          "คำว่า 医生 (yīshēng) แปลว่า 'คุณหมอ' จ้า คุณหมออยู่โรงพยาบาลนะ ในห้องเรียนต้องเป็นใครเอ่ย?",
      },
      {
        id: "B",
        hanzi: "老师",
        pinyin: "lǎoshī",
        emoji: "👩‍🏫",
        thaiMeaning: "คุณครู",
        wrongFeedback: "",
      },
      {
        id: "C",
        hanzi: "大象",
        pinyin: "dàxiàng",
        emoji: "🐘",
        thaiMeaning: "ช้าง",
        wrongFeedback:
          "คำว่า 大象 (dàxiàng) แปลว่า 'ช้าง' จ้า ช้างตัวใหญ่เข้าห้องเรียนไม่ได้นะจ๊ะ ลองเลือกใหม่ดู!",
      },
      {
        id: "D",
        hanzi: "蛋糕",
        pinyin: "dàngāo",
        emoji: "🍰",
        thaiMeaning: "เค้ก",
        wrongFeedback:
          "คำว่า 蛋糕 (dàngāo) แปลว่า 'ขนมเค้ก' จ้า เค้กสอนหนังสือไม่ได้นะ ลองเลือกใหม่อีกที!",
      },
    ],
  },
  {
    id: "q-07",
    category: "อาหาร",
    level: "YCT 1",
    sentenceWithBlank: "我口渴了，想喝一点 [ ? ]。",
    fullSentence: "我口渴了，想喝一点水。",
    fullPinyin: "Wǒ kǒukě le, xiǎng hē yìdiǎn shuǐ.",
    thaiTranslation: "ฉันหิวน้ำแล้ว อยากดื่มน้ำนิดหน่อย",
    praiseMessage:
      "ถูกต้องนะค้าบ! 💧 หิวน้ำเมื่อไหร่ต้องรีบดื่มน้ำเปล่า (水) เยอะๆ นะ!",
    correctOptionId: "D",
    options: [
      {
        id: "A",
        hanzi: "米饭",
        pinyin: "mǐfàn",
        emoji: "🍚",
        thaiMeaning: "ข้าวสวย",
        wrongFeedback:
          "คำว่า 米饭 (mǐfàn) แปลว่า 'ข้าวสวย' จ้า ข้าวสวยเอาไว้เคี้ยวและกิน ไม่ได้ใช้ดื่มแก้หิวน้ำนะ ลองอีกที!",
      },
      {
        id: "B",
        hanzi: "面包",
        pinyin: "miànbāo",
        emoji: "🍞",
        thaiMeaning: "ขนมปัง",
        wrongFeedback:
          "คำว่า 面包 (miànbāo) แปลว่า 'ขนมปัง' จ้า กินแล้วอาจยิ่งคอแห้งนะ เราอยากดื่มอะไรเอ่ย?",
      },
      {
        id: "C",
        hanzi: "足球",
        pinyin: "zúqiú",
        emoji: "⚽",
        thaiMeaning: "ลูกฟุตบอล",
        wrongFeedback:
          "คำว่า 足球 (zúqiú) แปลว่า 'ลูกฟุตบอล' เอาไว้เตะเล่นจ้า ดื่มไม่ได้น้า ลองเลือกใหม่!",
      },
      {
        id: "D",
        hanzi: "水",
        pinyin: "shuǐ",
        emoji: "💧",
        thaiMeaning: "น้ำ",
        wrongFeedback: "",
      },
    ],
  },
  {
    id: "q-08",
    category: "ครอบครัว",
    level: "YCT 1",
    sentenceWithBlank: "我的 [ ? ] 今年五岁了，她很喜欢画画。",
    fullSentence: "我的妹妹今年五岁了，她很喜欢画画。",
    fullPinyin: "Wǒ de mèimei jīnnián wǔ suì le, tā hěn xǐhuan huàhuà.",
    thaiTranslation: "น้องสาวของฉันปีนี้อายุ 5 ขวบแล้ว เธอชอบวาดรูปมาก",
    praiseMessage:
      "เก่งสุดยอด! 🎨 คำว่า 她 (tā) ใช้กับผู้หญิง แสดงว่าคือน้องสาว (妹妹) นั่นเอง!",
    correctOptionId: "C",
    options: [
      {
        id: "A",
        hanzi: "哥哥",
        pinyin: "gēge",
        emoji: "👦",
        thaiMeaning: "พี่ชาย",
        wrongFeedback:
          "คำว่า 哥哥 (gēge) แปลว่า 'พี่ชาย' จ้า แต่ในประโยคมีคำว่า 她 (ผู้หญิง) และอายุ 5 ขวบนะ ลองดูใหม่!",
      },
      {
        id: "B",
        hanzi: "爷爷",
        pinyin: "yéye",
        emoji: "👴",
        thaiMeaning: "คุณปู่",
        wrongFeedback:
          "คำว่า 爷爷 (yéye) แปลว่า 'คุณปู่' จ้า คุณปู่อายุมากกว่า 5 ขวบเยอะเลยนะ ลองเลือกใหม่อีกที!",
      },
      {
        id: "C",
        hanzi: "妹妹",
        pinyin: "mèimei",
        emoji: "👧",
        thaiMeaning: "น้องสาว",
        wrongFeedback: "",
      },
      {
        id: "D",
        hanzi: "公共汽车",
        pinyin: "gōnggòng qìchē",
        emoji: "🚌",
        thaiMeaning: "รถเมล์",
        wrongFeedback:
          "คำว่า 公共汽车 (gōnggòng qìchē) แปลว่า 'รถเมล์' จ้า รถเมล์วาดรูปไม่ได้นะ ลองเลือกคนในครอบครัว!",
      },
    ],
  },
  {
    id: "q-09",
    category: "สัตว์เลี้ยง",
    level: "YCT 2",
    sentenceWithBlank: "小鸟有两只翅膀，可以在天上 [ ? ]。",
    fullSentence: "小鸟有两只翅膀，可以在天上飞。",
    fullPinyin: "Xiǎoniǎo yǒu liǎng zhī chìbǎng, kěyǐ zài tiānshàng fēi.",
    thaiTranslation: "นกน้อยมีปีก 2 ข้าง สามารถบินบนท้องฟ้าได้",
    praiseMessage:
      "ว้าว เยี่ยมมาก! 🐦 นกน้อยบิน (飞) สูงขึ้นไปบนท้องฟ้าเลย!",
    correctOptionId: "B",
    options: [
      {
        id: "A",
        hanzi: "游泳",
        pinyin: "yóuyǒng",
        emoji: "🏊",
        thaiMeaning: "ว่ายน้ำ",
        wrongFeedback:
          "คำว่า 游泳 (yóuyǒng) แปลว่า 'ว่ายน้ำ' จ้า ว่ายน้ำต้องอยู่ในน้ำ ไม่ใช่บนท้องฟ้านะ ลองอีกที!",
      },
      {
        id: "B",
        hanzi: "飞",
        pinyin: "fēi",
        emoji: "🕊️",
        thaiMeaning: "บิน",
        wrongFeedback: "",
      },
      {
        id: "C",
        hanzi: "写字",
        pinyin: "xiězì",
        emoji: "✍️",
        thaiMeaning: "เขียนหนังสือ",
        wrongFeedback:
          "คำว่า 写字 (xiězì) แปลว่า 'เขียนหนังสือ' จ้า นกน้อยมีปีกเอาไว้ทำอะไรบนท้องฟ้าเอ่ย?",
      },
      {
        id: "D",
        hanzi: "唱歌",
        pinyin: "chànggē",
        emoji: "🎤",
        thaiMeaning: "ร้องเพลง",
        wrongFeedback:
          "คำว่า 唱歌 (chànggē) แปลว่า 'ร้องเพลง' จ้า แม้นกจะร้องเพลงเก่ง แต่ประโยคพูดถึง 'มีปีก 2 ข้าง' นะ ลองดูใหม่!",
      },
    ],
  },
  {
    id: "q-10",
    category: "การไปเที่ยว",
    level: "YCT 1",
    sentenceWithBlank: "今天去动物园，我看到了很大的 [ ? ]。",
    fullSentence: "今天去动物园，我看到了很大的熊猫。",
    fullPinyin: "Jīntiān qù dòngwùyuán, wǒ kàndào le hěn dà de xióngmāo.",
    thaiTranslation: "วันนี้ไปสวนสัตว์ ฉันได้เห็นหมีแพนด้าตัวใหญ่มาก",
    praiseMessage:
      "เย้ๆ! 🐼 น้องๆ เจอพี่แพนด้า (熊猫) ที่สวนสัตว์ด้วย เก่งที่สุดเลย!",
    correctOptionId: "C",
    options: [
      {
        id: "A",
        hanzi: "电脑",
        pinyin: "diànnǎo",
        emoji: "💻",
        thaiMeaning: "คอมพิวเตอร์",
        wrongFeedback:
          "คำว่า 电脑 (diànnǎo) แปลว่า 'คอมพิวเตอร์' จ้า ไม่ใช่สัตว์ในสวนสัตว์น้า ลองเลือกใหม่!",
      },
      {
        id: "B",
        hanzi: "雨伞",
        pinyin: "yǔsǎn",
        emoji: "☂️",
        thaiMeaning: "ร่ม",
        wrongFeedback:
          "คำว่า 雨伞 (yǔsǎn) แปลว่า 'ร่ม' เอาไว้กางกันฝนจ้า ไม่ใช่สัตว์ในสวนสัตว์นะ ลองเลือกใหม่อีกที!",
      },
      {
        id: "C",
        hanzi: "熊猫",
        pinyin: "xióngmāo",
        emoji: "🐼",
        thaiMeaning: "หมีแพนด้า",
        wrongFeedback: "",
      },
      {
        id: "D",
        hanzi: "饼干",
        pinyin: "bǐnggān",
        emoji: "🍪",
        thaiMeaning: "คุกกี้ / ขนมปังกรอบ",
        wrongFeedback:
          "คำว่า 饼干 (bǐnggān) แปลว่า 'ขนมคุกกี้' จ้า น่ากินแต่ไม่ใช่สัตว์ในสวนสัตว์นะ ลองเลือกใหม่!",
      },
    ],
  },
  {
    id: "q-11",
    category: "โรงเรียน",
    level: "YCT 1",
    sentenceWithBlank: "小朋友用 [ ? ] 在本子上写汉字。",
    fullSentence: "小朋友用铅笔在本子上写汉字。",
    fullPinyin: "Xiǎopéngyou yòng qiānbǐ zài běnzi shàng xiě Hànzì.",
    thaiTranslation: "เด็กๆ ใช้ดินสอเขียนอักษรจีนลงบนสมุด",
    praiseMessage:
      "เก่งมากๆ จ้า! ✏️ ใช้ดินสอ (铅笔) คัดอักษรจีนสวยๆ กันเลยนะ!",
    correctOptionId: "A",
    options: [
      {
        id: "A",
        hanzi: "铅笔",
        pinyin: "qiānbǐ",
        emoji: "✏️",
        thaiMeaning: "ดินสอ",
        wrongFeedback: "",
      },
      {
        id: "B",
        hanzi: "草莓",
        pinyin: "cǎoméi",
        emoji: "🍓",
        thaiMeaning: "สตรอว์เบอร์รี",
        wrongFeedback:
          "คำว่า 草莓 (cǎoméi) แปลว่า 'สตรอว์เบอร์รี' จ้า เอาไว้กิน ไม่ได้ใช้เขียนหนังสือนะ ลองอีกที!",
      },
      {
        id: "C",
        hanzi: "鞋子",
        pinyin: "xiézi",
        emoji: "👟",
        thaiMeaning: "รองเท้า",
        wrongFeedback:
          "คำว่า 鞋子 (xiézi) แปลว่า 'รองเท้า' เอาไว้สวมเดินจ้า เขียนบนสมุดไม่ได้นะ ลองเลือกใหม่!",
      },
      {
        id: "D",
        hanzi: "太阳",
        pinyin: "tàiyáng",
        emoji: "☀️",
        thaiMeaning: "พระอาทิตย์",
        wrongFeedback:
          "คำว่า 太阳 (tàiyáng) แปลว่า 'พระอาทิตย์' จ้า อยู่บนฟ้า จับมาเขียนไม่ได้น้า ลองเลือกใหม่!",
      },
    ],
  },
  {
    id: "q-12",
    category: "อาหาร",
    level: "YCT 1",
    sentenceWithBlank: "红红的 [ ? ] 又甜又好吃。",
    fullSentence: "红红的苹果又甜又好吃。",
    fullPinyin: "Hónghóng de píngguǒ yòu tián yòu hǎochī.",
    thaiTranslation: "แอปเปิลสีแดงๆ ทั้งหวานทั้งอร่อย",
    praiseMessage:
      "น่าอร่อยจังเลย! 🍎 แอปเปิล (苹果) สีแดงหวานกรอบ มีประโยชน์มาก!",
    correctOptionId: "D",
    options: [
      {
        id: "A",
        hanzi: "白兔",
        pinyin: "báitù",
        emoji: "🐰",
        thaiMeaning: "กระต่ายขาว",
        wrongFeedback:
          "คำว่า 白兔 (báitù) แปลว่า 'กระต่ายขาว' จ้า น้องกระต่ายสีขาวและไม่ได้เอาไว้กินนะ ลองดูผลไม้สีแดงสิ!",
      },
      {
        id: "B",
        hanzi: "黑板",
        pinyin: "hēibǎn",
        emoji: "🏫",
        thaiMeaning: "กระดานดำ",
        wrongFeedback:
          "คำว่า 黑板 (hēibǎn) แปลว่า 'กระดานดำ' จ้า อยู่ในห้องเรียน กินไม่ได้น้า ลองเลือกใหม่!",
      },
      {
        id: "C",
        hanzi: "汽车",
        pinyin: "qìchē",
        emoji: "🚗",
        thaiMeaning: "รถยนต์",
        wrongFeedback:
          "คำว่า 汽车 (qìchē) แปลว่า 'รถยนต์' จ้า รถยนต์ไม่หวานและกินไม่ได้นะ ลองเลือกใหม่อีกที!",
      },
      {
        id: "D",
        hanzi: "苹果",
        pinyin: "píngguǒ",
        emoji: "🍎",
        thaiMeaning: "แอปเปิล",
        wrongFeedback: "",
      },
    ],
  },
  {
    id: "q-13",
    category: "สัตว์เลี้ยง",
    level: "YCT 1",
    sentenceWithBlank: "水里有三条红色的 [ ? ] 在游来游去。",
    fullSentence: "水里有三条红色的金鱼在游来游去。",
    fullPinyin: "Shuǐ lǐ yǒu sān tiáo hóngsè de jīnyú zài yóuláiyóuqù.",
    thaiTranslation: "ในน้ำมีปลาทองสีแดง 3 ตัวกำลังว่ายไปว่ายมา",
    praiseMessage:
      "สุดยอดไปเลย! 🐠 ปลาทอง (金鱼) ว่ายน้ำป๋อมแป๋มอยู่ในน้ำน่ารักมาก!",
    correctOptionId: "B",
    options: [
      {
        id: "A",
        hanzi: "小羊",
        pinyin: "xiǎoyáng",
        emoji: "🐑",
        thaiMeaning: "ลูกแกะ",
        wrongFeedback:
          "คำว่า 小羊 (xiǎoyáng) แปลว่า 'ลูกแกะ' จ้า ลูกแกะเดินบนบก ไม่ได้ว่ายอยู่ในน้ำนะ ลองอีกที!",
      },
      {
        id: "B",
        hanzi: "金鱼",
        pinyin: "jīnyú",
        emoji: "🐠",
        thaiMeaning: "ปลาทอง",
        wrongFeedback: "",
      },
      {
        id: "C",
        hanzi: "帽子",
        pinyin: "màozi",
        emoji: "🧢",
        thaiMeaning: "หมวก",
        wrongFeedback:
          "คำว่า 帽子 (màozi) แปลว่า 'หมวก' เอาไว้ใส่บนหัวจ้า ว่ายน้ำไม่ได้นะ ลองเลือกใหม่!",
      },
      {
        id: "D",
        hanzi: "尺子",
        pinyin: "chǐzi",
        emoji: "📏",
        thaiMeaning: "ไม้บรรทัด",
        wrongFeedback:
          "คำว่า 尺子 (chǐzi) แปลว่า 'ไม้บรรทัด' เอาไว้วัดความยาวจ้า ไม่ใช่สัตว์ในน้ำนะ ลองใหม่อีกครั้ง!",
      },
    ],
  },
  {
    id: "q-14",
    category: "ครอบครัว",
    level: "YCT 1",
    sentenceWithBlank: "今天是 [ ? ] 的生日，我们送给他一个蛋糕。",
    fullSentence: "今天是爸爸的生日，我们送给他一个蛋糕。",
    fullPinyin: "Jīntiān shì bàba de shēngrì, wǒmen sòng gěi tā yí gè dàngāo.",
    thaiTranslation: "วันนี้เป็นวันเกิดของคุณพ่อ พวกเรามอบเค้กให้ท่าน 1 ก้อน",
    praiseMessage:
      "น่ารักที่สุดเลย! 🎂 สุขสันต์วันเกิดคุณพ่อ (爸爸) ด้วยนะจ๊ะ!",
    correctOptionId: "A",
    options: [
      {
        id: "A",
        hanzi: "爸爸",
        pinyin: "bàba",
        emoji: "👨",
        thaiMeaning: "คุณพ่อ",
        wrongFeedback: "",
      },
      {
        id: "B",
        hanzi: "电视",
        pinyin: "diànshì",
        emoji: "📺",
        thaiMeaning: "โทรทัศน์",
        wrongFeedback:
          "คำว่า 电视 (diànshì) แปลว่า 'โทรทัศน์' จ้า ทีวีไม่มีวันเกิดและกินเค้กไม่ได้น้า ลองเลือกใหม่!",
      },
      {
        id: "C",
        hanzi: "鸡蛋",
        pinyin: "jīdàn",
        emoji: "🥚",
        thaiMeaning: "ไข่ไก่",
        wrongFeedback:
          "คำว่า 鸡蛋 (jīdàn) แปลว่า 'ไข่ไก่' จ้า ไข่ไก่ไม่ใช่คนในครอบครัวนะ ลองเลือกคนในครอบครัวดูสิ!",
      },
      {
        id: "D",
        hanzi: "月亮",
        pinyin: "yuèliang",
        emoji: "🌙",
        thaiMeaning: "พระจันทร์",
        wrongFeedback:
          "คำว่า 月亮 (yuèliang) แปลว่า 'พระจันทร์' จ้า เราส่งเค้กให้พระจันทร์ไม่ได้นะ ลองเลือกใหม่อีกที!",
      },
    ],
  },
  {
    id: "q-15",
    category: "การไปเที่ยว",
    level: "YCT 2",
    sentenceWithBlank: "今年暑假，我坐 [ ? ] 去北京旅游。",
    fullSentence: "今年暑假，我坐飞机去北京旅游。",
    fullPinyin: "Jīnnián shǔjià, wǒ zuò fēijī qù Běijīng lǚyóu.",
    thaiTranslation: "ปิดเทอมหน้าร้อนปีนี้ ฉันนั่งเครื่องบินไปเที่ยวปักกิ่ง",
    praiseMessage:
      "ว้าว น่าตื่นเต้นจัง! ✈️ นั่งเครื่องบิน (飞机) ไปเที่ยวปักกิ่งสนุกแน่นอน!",
    correctOptionId: "C",
    options: [
      {
        id: "A",
        hanzi: "书桌",
        pinyin: "shūzhuō",
        emoji: "🖥️",
        thaiMeaning: "โต๊ะเขียนหนังสือ",
        wrongFeedback:
          "คำว่า 书桌 (shūzhuō) แปลว่า 'โต๊ะเขียนหนังสือ' จ้า โต๊ะบินพาเราไปเที่ยวไม่ได้นะ ลองเลือกยานพาหนะดู!",
      },
      {
        id: "B",
        hanzi: "橡皮",
        pinyin: "xiàngpí",
        emoji: "🧽",
        thaiMeaning: "ยางลบ",
        wrongFeedback:
          "คำว่า 橡皮 (xiàngpí) แปลว่า 'ยางลบ' เอาไว้ลบดินสอจ้า นั่งไปเที่ยวไม่ได้นะ ลองเลือกใหม่!",
      },
      {
        id: "C",
        hanzi: "飞机",
        pinyin: "fēijī",
        emoji: "✈️",
        thaiMeaning: "เครื่องบิน",
        wrongFeedback: "",
      },
      {
        id: "D",
        hanzi: "饺子",
        pinyin: "jiǎozi",
        emoji: "🥟",
        thaiMeaning: "เกี๊ยว",
        wrongFeedback:
          "คำว่า 饺子 (jiǎozi) แปลว่า 'เกี๊ยว' จ้า เอาไว้กินให้อร่อย ไม่ใช่ยานพาหนะน้า ลองเลือกใหม่!",
      },
    ],
  },
  {
    id: "q-16",
    category: "โรงเรียน",
    level: "YCT 2",
    sentenceWithBlank: "下课了，同学们在操场上打 [ ? ]。",
    fullSentence: "下课了，同学们在操场上打篮球。",
    fullPinyin: "Xiàkè le, tóngxuémen zài cāochǎng shàng dǎ lánqiú.",
    thaiTranslation: "เลิกเรียนแล้ว เพื่อนๆ เล่นบาสเกตบอลกันที่สนามกีฬา",
    praiseMessage:
      "เก่งสุดๆ! 🏀 ออกกำลังกายเล่นบาสเกตบอล (篮球) หลังเลิกเรียนสนุกมาก!",
    correctOptionId: "D",
    options: [
      {
        id: "A",
        hanzi: "牛奶",
        pinyin: "niúnǎi",
        emoji: "🥛",
        thaiMeaning: "นมวัว",
        wrongFeedback:
          "คำว่า 牛奶 (niúnǎi) แปลว่า 'นมวัว' จ้า เอาไว้ดื่ม ไม่ใช่กีฬาที่สนามนะ ลองเลือกกีฬาดูสิ!",
      },
      {
        id: "B",
        hanzi: "雨衣",
        pinyin: "yǔyī",
        emoji: "🧥",
        thaiMeaning: "เสื้อกันฝน",
        wrongFeedback:
          "คำว่า 雨衣 (yǔyī) แปลว่า 'เสื้อกันฝน' เอาไว้สวมเวลาฝนตกจ้า ไม่ใช่กีฬานะ ลองอีกที!",
      },
      {
        id: "C",
        hanzi: "眼镜",
        pinyin: "yǎnjìng",
        emoji: "👓",
        thaiMeaning: "แว่นตา",
        wrongFeedback:
          "คำว่า 眼镜 (yǎnjìng) แปลว่า 'แว่นตา' เอาไว้ใส่ช่วยให้มองชัดจ้า ไม่ใช่กีฬาที่ตีหรือโยนนะ ลองใหม่!",
      },
      {
        id: "D",
        hanzi: "篮球",
        pinyin: "lánqiú",
        emoji: "🏀",
        thaiMeaning: "บาสเกตบอล",
        wrongFeedback: "",
      },
    ],
  },
  {
    id: "q-17",
    category: "อาหาร",
    level: "YCT 2",
    sentenceWithBlank: "早饭我吃了一个热乎乎的 [ ? ]。",
    fullSentence: "早饭我吃了一个热乎乎的包子。",
    fullPinyin: "Zǎofàn wǒ chī le yí gè rèhūhū de bāozi.",
    thaiTranslation: "มื้อเช้าฉันกินซาลาเปาร้อนๆ ไป 1 ลูก",
    praiseMessage:
      "อ้ามม อร่อยจัง! 🥟 ซาลาเปา (包子) ร้อนๆ ตอนเช้าอิ่มท้องเลย!",
    correctOptionId: "B",
    options: [
      {
        id: "A",
        hanzi: "自行车",
        pinyin: "zìxíngchē",
        emoji: "🚲",
        thaiMeaning: "รถจักรยาน",
        wrongFeedback:
          "คำว่า 自行车 (zìxíngchē) แปลว่า 'รถจักรยาน' จ้า ปั่นได้แต่กินเป็นอาหารเช้าไม่ได้นะ ลองอีกที!",
      },
      {
        id: "B",
        hanzi: "包子",
        pinyin: "bāozi",
        emoji: "🥟",
        thaiMeaning: "ซาลาเปา",
        wrongFeedback: "",
      },
      {
        id: "C",
        hanzi: "铅笔盒",
        pinyin: "qiānbǐhé",
        emoji: "🧰",
        thaiMeaning: "กล่องดินสอ",
        wrongFeedback:
          "คำว่า 铅笔盒 (qiānbǐhé) แปลว่า 'กล่องดินสอ' จ้า กินเป็นอาหารเช้าไม่ได้น้า ลองเลือกของกินดู!",
      },
      {
        id: "D",
        hanzi: "窗户",
        pinyin: "chuānghu",
        emoji: "🪟",
        thaiMeaning: "หน้าต่าง",
        wrongFeedback:
          "คำว่า 窗户 (chuānghu) แปลว่า 'หน้าต่าง' จ้า เอาไว้เปิดรับลม ไม่ใช่ของกินนะ ลองใหม่อีกครั้ง!",
      },
    ],
  },
  {
    id: "q-18",
    category: "ครอบครัว",
    level: "YCT 2",
    sentenceWithBlank: "周末我经常去 [ ? ] 家看望她。",
    fullSentence: "周末我经常去奶奶家看望她。",
    fullPinyin: "Zhōumò wǒ jīngcháng qù nǎinai jiā kànwàng tā.",
    thaiTranslation: "วันหยุดสุดสัปดาห์ฉันมักจะไปบ้านคุณย่าเพื่อเยี่ยมท่าน",
    praiseMessage:
      "น่ารักและกตัญญูมากๆ จ้า! 👵 ไปเยี่ยมคุณย่า (奶奶) ท่านต้องดีใจมากแน่ๆ!",
    correctOptionId: "C",
    options: [
      {
        id: "A",
        hanzi: "弟弟",
        pinyin: "dìdi",
        emoji: "👦",
        thaiMeaning: "น้องชาย",
        wrongFeedback:
          "คำว่า 弟弟 (dìdi) แปลว่า 'น้องชาย' จ้า แต่ประโยคใช้คำว่า 她 (ผู้หญิง) นะ ลองดูคนที่ใช้ 她 ได้สิ!",
      },
      {
        id: "B",
        hanzi: "书店",
        pinyin: "shūdiàn",
        emoji: "📚",
        thaiMeaning: "ร้านหนังสือ",
        wrongFeedback:
          "คำว่า 书店 (shūdiàn) แปลว่า 'ร้านหนังสือ' จ้า เราไม่เรียกแทนร้านว่า 她 (เธอ) นะ ลองเลือกคนในครอบครัว!",
      },
      {
        id: "C",
        hanzi: "奶奶",
        pinyin: "nǎinai",
        emoji: "👵",
        thaiMeaning: "คุณย่า",
        wrongFeedback: "",
      },
      {
        id: "D",
        hanzi: "西瓜",
        pinyin: "xīguā",
        emoji: "🍉",
        thaiMeaning: "แตงโม",
        wrongFeedback:
          "คำว่า 西瓜 (xīguā) แปลว่า 'แตงโม' จ้า แตงโมไม่มีบ้านให้เราไปเยี่ยมนะ ลองเลือกใหม่ดู!",
      },
    ],
  },
  {
    id: "q-19",
    category: "สัตว์เลี้ยง",
    level: "YCT 2",
    sentenceWithBlank: "这只 [ ? ] 的耳朵长长的，很喜欢吃胡萝卜。",
    fullSentence: "这只兔子的耳朵长长的，很喜欢吃胡萝卜。",
    fullPinyin: "Zhè zhī tùzi de ěrduo chángcháng de, hěn xǐhuan chī húluóbo.",
    thaiTranslation: "กระต่ายตัวนี้หูยาวๆ ชอบกินแครอทมาก",
    praiseMessage:
      "ถูกต้องเป๊ะเลย! 🐰 กระต่าย (兔子) หูยาวชอบกินแครอทที่สุดเลย!",
    correctOptionId: "A",
    options: [
      {
        id: "A",
        hanzi: "兔子",
        pinyin: "tùzi",
        emoji: "🐰",
        thaiMeaning: "กระต่าย",
        wrongFeedback: "",
      },
      {
        id: "B",
        hanzi: "小鸡",
        pinyin: "xiǎojī",
        emoji: "🐥",
        thaiMeaning: "ลูกเจี๊ยบ",
        wrongFeedback:
          "คำว่า 小鸡 (xiǎojī) แปลว่า 'ลูกเจี๊ยบ' จ้า ลูกเจี๊ยบไม่มีหูยาวๆ และไม่ได้ชอบกินแครอทนะ ลองอีกที!",
      },
      {
        id: "C",
        hanzi: "电话",
        pinyin: "diànhuà",
        emoji: "☎️",
        thaiMeaning: "โทรศัพท์",
        wrongFeedback:
          "คำว่า 电话 (diànhuà) แปลว่า 'โทรศัพท์' จ้า ไม่มีหูยาวและไม่กินแครอทนะ ลองเลือกสัตว์เลี้ยงดู!",
      },
      {
        id: "D",
        hanzi: "牛奶",
        pinyin: "niúnǎi",
        emoji: "🥛",
        thaiMeaning: "นมวัว",
        wrongFeedback:
          "คำว่า 牛奶 (niúnǎi) แปลว่า 'นมวัว' จ้า เป็นเครื่องดื่ม ไม่ใช่สัตว์นะ ลองเลือกใหม่อีกครั้ง!",
      },
    ],
  },
  {
    id: "q-20",
    category: "การไปเที่ยว",
    level: "YCT 2",
    sentenceWithBlank: "我们去海边玩，看到了蓝蓝的 [ ? ]。",
    fullSentence: "我们去海边玩，看到了蓝蓝的大海。",
    fullPinyin: "Wǒmen qù hǎibiān wán, kàndào le lánlán de dàhǎi.",
    thaiTranslation: "พวกเราไปเที่ยวริมทะเล ได้เห็นทะเลสีฟ้ากว้างใหญ่",
    praiseMessage:
      "เยี่ยมมากเลยจ้า! 🌊 ทะเล (大海) สีฟ้าสวยสดใส เหมาะกับวันหยุดมากๆ!",
    correctOptionId: "D",
    options: [
      {
        id: "A",
        hanzi: "米饭",
        pinyin: "mǐfàn",
        emoji: "🍚",
        thaiMeaning: "ข้าวสวย",
        wrongFeedback:
          "คำว่า 米饭 (mǐfàn) แปลว่า 'ข้าวสวย' จ้า ข้าวสวยสีขาว ไม่ใช่สีฟ้าที่ริมทะเลนะ ลองอีกที!",
      },
      {
        id: "B",
        hanzi: "书包",
        pinyin: "shūbāo",
        emoji: "🎒",
        thaiMeaning: "กระเป๋านักเรียน",
        wrongFeedback:
          "คำว่า 书包 (shūbāo) แปลว่า 'กระเป๋านักเรียน' จ้า ไปเที่ยวริมทะเลต้องมองเห็นอะไรสีฟ้าเอ่ย?",
      },
      {
        id: "C",
        hanzi: "小狗",
        pinyin: "xiǎogǒu",
        emoji: "🐶",
        thaiMeaning: "ลูกสุนัข",
        wrongFeedback:
          "คำว่า 小狗 (xiǎogǒu) แปลว่า 'ลูกสุนัข' จ้า น้องหมาไม่ได้ตัวสีฟ้าน้า ลองเลือกใหม่อีกที!",
      },
      {
        id: "D",
        hanzi: "大海",
        pinyin: "dàhǎi",
        emoji: "🌊",
        thaiMeaning: "ทะเลกว้างใหญ่",
        wrongFeedback: "",
      },
    ],
  },
];
