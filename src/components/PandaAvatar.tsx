import { useState } from "react";

export type PandaMood = "welcome" | "cheer" | "encourage";

const PANDA_IMAGES: Record<PandaMood, { src: string; alt: string }> = {
  welcome: {
    src: "/src/assets/images/panda_teacher_welcome_1797305344075.jpg",
    alt: "พี่แพนด้า (熊猫哥哥) กำลังโบกมือทักทายน้องๆ อย่างใจดี",
  },
  cheer: {
    src: "/src/assets/images/panda_teacher_cheer_1797305345350.jpg",
    alt: "พี่แพนด้า (熊猫哥哥) กำลังชูมือดีใจและชื่นชมน้องๆ",
  },
  encourage: {
    src: "/src/assets/images/panda_teacher_encourage_1797305343314.jpg",
    alt: "พี่แพนด้า (熊猫哥哥) กำลังยกนิ้วให้กำลังใจน้องๆ",
  },
};

export function PandaAvatar({ mood }: { mood: PandaMood }) {
  const [failed, setFailed] = useState<Record<PandaMood, boolean>>({
    welcome: false,
    cheer: false,
    encourage: false,
  });

  const current = PANDA_IMAGES[mood];

  if (failed[mood]) {
    return (
      <div
        className="w-full aspect-square max-w-[260px] mx-auto rounded-2xl bg-[#EEF4EC] border border-[#DCE6D9] flex flex-col items-center justify-center p-6 text-center"
        role="img"
        aria-label={current.alt}
      >
        <svg
          viewBox="0 0 120 120"
          className="w-28 h-28 mb-2"
          aria-hidden="true"
        >
          <circle cx="30" cy="30" r="14" fill="#1E2923" />
          <circle cx="90" cy="30" r="14" fill="#1E2923" />
          <circle cx="60" cy="64" r="40" fill="#FFFFFF" stroke="#1E2923" strokeWidth="4" />
          <ellipse cx="44" cy="58" rx="10" ry="12" transform="rotate(-15 44 58)" fill="#1E2923" />
          <ellipse cx="76" cy="58" rx="10" ry="12" transform="rotate(15 76 58)" fill="#1E2923" />
          <circle cx="45" cy="56" r="3.5" fill="#FFFFFF" />
          <circle cx="75" cy="56" r="3.5" fill="#FFFFFF" />
          <ellipse cx="60" cy="70" rx="6" ry="4" fill="#1E2923" />
          <path d="M52 79 Q60 86 68 79" fill="none" stroke="#1E2923" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
        <span className="text-sm font-semibold text-[#15803D]">
          พี่แพนด้า · 熊猫哥哥
        </span>
      </div>
    );
  }

  return (
    <div className="w-full aspect-square max-w-[260px] mx-auto rounded-2xl overflow-hidden bg-[#F9FAF5]">
      <img
        src={current.src}
        alt={current.alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed((prev) => ({ ...prev, [mood]: true }))}
        className="w-full h-full object-cover transition-transform duration-200"
      />
    </div>
  );
}
