export type OptionId = "A" | "B" | "C" | "D";

export type TopicCategory =
  | "ทั้งหมด"
  | "โรงเรียน"
  | "ครอบครัว"
  | "สัตว์เลี้ยง"
  | "อาหาร"
  | "การไปเที่ยว";

export interface VocabOption {
  id: OptionId;
  hanzi: string;
  pinyin: string;
  emoji: string;
  thaiMeaning: string;
  wrongFeedback: string;
}

export interface QuizQuestion {
  id: string;
  category: Exclude<TopicCategory, "ทั้งหมด">;
  level: string;
  sentenceWithBlank: string;
  fullSentence: string;
  fullPinyin: string;
  thaiTranslation: string;
  praiseMessage: string;
  correctOptionId: OptionId;
  options: VocabOption[];
  isAiGenerated?: boolean;
}

export interface LearnedWordRecord {
  id: string;
  hanzi: string;
  pinyin: string;
  emoji: string;
  thaiMeaning: string;
  fullSentence: string;
  fullPinyin: string;
  thaiTranslation: string;
  category: Exclude<TopicCategory, "ทั้งหมด">;
  learnedAt: number;
}
