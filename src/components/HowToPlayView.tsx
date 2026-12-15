import { Heart, RotateCcw, Star, Volume2 } from "lucide-react";

interface HowToPlayViewProps {
  onBackToPlay: () => void;
}

export function HowToPlayView({ onBackToPlay }: HowToPlayViewProps) {
  const rules = [
    {
      icon: Heart,
      iconColor: "text-[#E11D48]",
      title: "เริ่มต้นด้วยพลังชีวิต 4 ดวง",
      desc: "น้องๆ จะมีพลังชีวิต 4 ดวง และคะแนนเริ่มต้น 0 คะแนน ค่อยๆ อ่านประโยคแล้วเลือกคำที่เข้ากับความหมายมากที่สุดนะ",
    },
    {
      icon: Star,
      iconColor: "text-[#D97706]",
      title: "ตอบถูกปุ๊บ รับเลย +10 คะแนน",
      desc: "เมื่อเลือกคำตอบถูกต้อง พี่แพนด้าจะปรบมือให้ พร้อมบอกคำแปลภาษาไทยและพินอินทั้งประโยค แล้วเก็บคำศัพท์ลงสมุดให้อัตโนมัติ",
    },
    {
      icon: RotateCcw,
      iconColor: "text-[#15803D]",
      title: "ตอบผิดไม่เป็นไร ลองใหม่ได้ทันที",
      desc: "หากเลือกผิด พลังชีวิตจะลดลง 1 ดวง พี่แพนด้าจะช่วยอธิบายความหมายของคำที่น้องเลือก และเปิดโอกาสให้น้องลองตอบข้อเดิมอีกครั้ง",
    },
    {
      icon: Volume2,
      iconColor: "text-[#0284C7]",
      title: "ฟังเสียงภาษาจีนฝึกออกเสียงตาม",
      desc: "กดปุ่มฟังเสียงเพื่อฟังสำเนียงภาษาจีนกลางแท้ๆ ทั้งตอนทำโจทย์และตอนทบทวนคำศัพท์ในสมุดบันทึก",
    },
  ];

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#E2E8E0]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E2923] tracking-tight">
            กติกาห้องเรียนพี่แพนด้า
          </h1>
          <p className="mt-1 text-sm text-[#526058]">
            วิธีเล่นเกมทายคำศัพท์จีนเติมลงในช่องว่าง (ระดับ YCT 1-2 / HSK 1)
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToPlay}
          className="px-4 py-2 text-sm font-semibold text-white bg-[#15803D] rounded-xl hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          กลับไปเล่นเกม
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {rules.map((rule, idx) => {
          const Icon = rule.icon;
          return (
            <div
              key={rule.title}
              className="bg-white border border-[#E2E8E0] rounded-2xl p-6"
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 shrink-0 ${rule.iconColor}`} />
                <h2 className="text-base font-semibold text-[#1E2923]">
                  0{idx + 1}. {rule.title}
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#526058]">
                {rule.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
