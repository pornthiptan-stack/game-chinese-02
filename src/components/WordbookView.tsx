import { BookOpen, Trash2, Volume2 } from "lucide-react";
import type { LearnedWordRecord } from "../types";
import { isSpeechSupported, speakChinese } from "../utils/sound";

interface WordbookViewProps {
  records: LearnedWordRecord[];
  onClear: () => void;
  onBackToPlay: () => void;
}

export function WordbookView({
  records,
  onClear,
  onBackToPlay,
}: WordbookViewProps) {
  const canSpeak = isSpeechSupported();

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#E2E8E0]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E2923] tracking-tight">
            สมุดคำศัพท์ของน้องๆ
          </h1>
          <p className="mt-1 text-sm text-[#526058]">
            รวมคำศัพท์และประโยคภาษาจีนที่ตอบถูกแล้วทั้งหมด {records.length} ข้อ
          </p>
        </div>

        <div className="flex items-center gap-3">
          {records.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#9F1239] bg-white border border-[#FECDD3] rounded-xl hover:bg-[#FFF1F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              ล้างสมุดคำศัพท์
            </button>
          )}
          <button
            type="button"
            onClick={onBackToPlay}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#15803D] rounded-xl hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            กลับไปเล่นเกม
          </button>
        </div>
      </div>

      {records.length === 0 ? (
        <div className="mt-10 bg-white border border-[#E2E8E0] rounded-2xl p-10 text-center">
          <BookOpen className="w-10 h-10 text-[#15803D] mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-[#1E2923]">
            ยังไม่มีคำศัพท์ในสมุดบันทึกเลยจ้า
          </h2>
          <p className="mt-2 text-sm text-[#526058] max-w-md mx-auto">
            ลองกลับไปเล่นเกมทายคำศัพท์กับพี่แพนด้าดูสิ
            เมื่อน้องๆ ตอบถูกแต่ละข้อ คำศัพท์และประโยคจะถูกเก็บไว้ที่นี่ให้อ่านทบทวนนะ!
          </p>
          <button
            type="button"
            onClick={onBackToPlay}
            className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-[#15803D] rounded-xl hover:bg-[#166534] transition-colors whitespace-nowrap cursor-pointer"
          >
            เริ่มตอบคำถามข้อแรก
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {records.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#E2E8E0] rounded-2xl p-5 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-[#526058]">
                    หมวด: {item.category} · คำศัพท์หลัก
                  </span>
                  {canSpeak && (
                    <button
                      type="button"
                      onClick={() => speakChinese(item.fullSentence)}
                      aria-label={`ฟังเสียงประโยค ${item.fullSentence}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg hover:bg-[#DCFCE7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      ฟังเสียง
                    </button>
                  )}
                </div>

                <div className="mt-3 flex items-baseline gap-2.5">
                  <span className="text-2xl" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <span className="font-chinese text-2xl font-bold text-[#1E2923]">
                    {item.hanzi}
                  </span>
                  <span className="text-sm font-medium text-[#15803D]">
                    ({item.pinyin})
                  </span>
                  <span className="text-sm text-[#526058]">
                    · {item.thaiMeaning}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EFF3EE]">
                <p className="font-chinese text-base font-medium text-[#1E2923]">
                  {item.fullSentence}
                </p>
                <p className="text-xs text-[#526058] mt-1">{item.fullPinyin}</p>
                <p className="text-sm text-[#2F3E35] mt-1">
                  แปลว่า: {item.thaiTranslation}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
