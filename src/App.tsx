import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Heart,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";
import { PandaAvatar, type PandaMood } from "./components/PandaAvatar";
import { WordbookView } from "./components/WordbookView";
import { HowToPlayView } from "./components/HowToPlayView";
import { CURATED_QUESTIONS } from "./data/questions";
import type {
  LearnedWordRecord,
  OptionId,
  QuizQuestion,
  TopicCategory,
  VocabOption,
} from "./types";
import {
  isSpeechSupported,
  playSuccessChime,
  playVictoryFanfare,
  playWrongBoop,
  speakChinese,
} from "./utils/sound";

type AppTab = "play" | "wordbook" | "howto";
type GameStatus = "PLAYING" | "ROUND_SUMMARY" | "GAME_OVER";

const MAX_HEARTS = 4;
const POINTS_PER_CORRECT = 10;
const ROUND_SIZE = 10;

const BEST_SCORE_STORAGE_KEY = "panda_chinese_best_score_v1";
const WORDBOOK_STORAGE_KEY = "panda_chinese_wordbook_v1";

const TOPICS: TopicCategory[] = [
  "ทั้งหมด",
  "โรงเรียน",
  "ครอบครัว",
  "สัตว์เลี้ยง",
  "อาหาร",
  "การไปเที่ยว",
];

function buildRoundQuestions(
  pool: QuizQuestion[],
  topic: TopicCategory,
  preserveFirst?: boolean
): QuizQuestion[] {
  const filtered =
    topic === "ทั้งหมด"
      ? pool
      : pool.filter((q) => q.category === topic);

  if (preserveFirst && topic === "ทั้งหมด" && filtered.length > 0) {
    const [first, ...rest] = filtered;
    const shuffledRest = [...rest].sort(() => Math.random() - 0.5);
    return [first, ...shuffledRest].slice(0, Math.min(ROUND_SIZE, filtered.length));
  }

  return [...filtered]
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(ROUND_SIZE, filtered.length));
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>("play");
  const [selectedTopic, setSelectedTopic] = useState<TopicCategory>("ทั้งหมด");
  const [questionPool, setQuestionPool] = useState<QuizQuestion[]>(CURATED_QUESTIONS);
  const [roundQuestions, setRoundQuestions] = useState<QuizQuestion[]>(() =>
    buildRoundQuestions(CURATED_QUESTIONS, "ทั้งหมด", true)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(BEST_SCORE_STORAGE_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [wordbook, setWordbook] = useState<LearnedWordRecord[]>(() => {
    try {
      const saved = localStorage.getItem(WORDBOOK_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as LearnedWordRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [gameStatus, setGameStatus] = useState<GameStatus>("PLAYING");
  const [triedWrongIds, setTriedWrongIds] = useState<OptionId[]>([]);
  const [lastWrongOption, setLastWrongOption] = useState<VocabOption | null>(null);
  const [isQuestionSolved, setIsQuestionSolved] = useState(false);
  const [solvedCountInRound, setSolvedCountInRound] = useState(0);
  const [muted, setMuted] = useState(false);

  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const canSpeak = useMemo(() => isSpeechSupported(), []);

  useEffect(() => {
    try {
      localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(bestScore));
    } catch {
      // Ignore storage write errors
    }
  }, [bestScore]);

  useEffect(() => {
    try {
      localStorage.setItem(WORDBOOK_STORAGE_KEY, JSON.stringify(wordbook));
    } catch {
      // Ignore storage write errors
    }
  }, [wordbook]);

  const currentQuestion = roundQuestions[currentIndex];

  const pandaMood: PandaMood = useMemo(() => {
    if (gameStatus === "ROUND_SUMMARY" || isQuestionSolved) return "cheer";
    if (gameStatus === "GAME_OVER" || lastWrongOption !== null) return "encourage";
    return "welcome";
  }, [gameStatus, isQuestionSolved, lastWrongOption]);

  const startNewRound = useCallback(
    (topic: TopicCategory = selectedTopic, customPool?: QuizQuestion[]) => {
      const sourcePool = customPool ?? questionPool;
      const nextRound = buildRoundQuestions(
        sourcePool,
        topic,
        topic === "ทั้งหมด" && !customPool
      );
      setRoundQuestions(nextRound);
      setCurrentIndex(0);
      setHearts(MAX_HEARTS);
      setScore(0);
      setGameStatus("PLAYING");
      setTriedWrongIds([]);
      setLastWrongOption(null);
      setIsQuestionSolved(false);
      setSolvedCountInRound(0);
      setAiError(null);
      setActiveTab("play");
    },
    [questionPool, selectedTopic]
  );

  const handleTopicChange = (topic: TopicCategory) => {
    setSelectedTopic(topic);
    startNewRound(topic);
  };

  const handleSelectOption = (option: VocabOption) => {
    if (!currentQuestion || gameStatus !== "PLAYING" || isQuestionSolved) return;
    if (triedWrongIds.includes(option.id)) return;

    if (option.id === currentQuestion.correctOptionId) {
      const newScore = score + POINTS_PER_CORRECT;
      const isLast = currentIndex + 1 >= roundQuestions.length;

      setScore(newScore);
      setBestScore((prev) => Math.max(prev, newScore));
      setIsQuestionSolved(true);
      setLastWrongOption(null);
      setSolvedCountInRound((prev) => prev + 1);

      if (isLast) {
        playVictoryFanfare(muted);
      } else {
        playSuccessChime(muted);
      }

      setWordbook((prev) => {
        if (prev.some((item) => item.id === currentQuestion.id)) return prev;
        const record: LearnedWordRecord = {
          id: currentQuestion.id,
          hanzi: option.hanzi,
          pinyin: option.pinyin,
          emoji: option.emoji,
          thaiMeaning: option.thaiMeaning,
          fullSentence: currentQuestion.fullSentence,
          fullPinyin: currentQuestion.fullPinyin,
          thaiTranslation: currentQuestion.thaiTranslation,
          category: currentQuestion.category,
          learnedAt: Date.now(),
        };
        return [record, ...prev];
      });
    } else {
      const nextHearts = Math.max(0, hearts - 1);
      setHearts(nextHearts);
      setTriedWrongIds((prev) => [...prev, option.id]);
      setLastWrongOption(option);
      playWrongBoop(muted);

      if (nextHearts === 0) {
        setGameStatus("GAME_OVER");
      }
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 >= roundQuestions.length) {
      setGameStatus("ROUND_SUMMARY");
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setTriedWrongIds([]);
    setLastWrongOption(null);
    setIsQuestionSolved(false);
  };

  const handleGenerateAiQuestions = async () => {
    setIsGeneratingAi(true);
    setAiError(null);
    try {
      const response = await fetch("/api/questions/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: selectedTopic,
          excludeSentences: questionPool.map((q) => q.fullSentence),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setAiError(
          typeof data?.error === "string"
            ? data.error
            : "ไม่สามารถสร้างโจทย์ใหม่ได้ในขณะนี้"
        );
        return;
      }
      const generated: QuizQuestion[] = Array.isArray(data?.questions)
        ? data.questions
        : [];
      if (generated.length === 0) {
        setAiError("ไม่พบโจทย์ที่สร้างใหม่ ลองกดอีกครั้งนะจ๊ะ");
        return;
      }

      const updatedPool = [...generated, ...questionPool];
      setQuestionPool(updatedPool);
      setRoundQuestions(generated);
      setCurrentIndex(0);
      setHearts(MAX_HEARTS);
      setScore(0);
      setGameStatus("PLAYING");
      setTriedWrongIds([]);
      setLastWrongOption(null);
      setIsQuestionSolved(false);
      setSolvedCountInRound(0);
      setActiveTab("play");
    } catch {
      setAiError("เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ กรุณาลองใหม่อีกครั้งจ้า");
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const sentenceParts = useMemo(() => {
    if (!currentQuestion) return ["", ""];
    const parts = currentQuestion.sentenceWithBlank.split("[ ? ]");
    return parts.length >= 2 ? parts : [currentQuestion.sentenceWithBlank, ""];
  }, [currentQuestion]);

  const correctOption = useMemo(() => {
    if (!currentQuestion) return undefined;
    return currentQuestion.options.find(
      (opt) => opt.id === currentQuestion.correctOptionId
    );
  }, [currentQuestion]);

  return (
    <div className="min-h-screen bg-[#F9FAF5] text-[#1E2923] flex flex-col">
      {/* Three-Zone Top Navigation Bar */}
      <header className="bg-white border-b border-[#E2E8E0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveTab("play")}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#1E2923] whitespace-nowrap shrink-0 cursor-pointer"
          >
            พี่แพนด้า · 熊猫哥哥
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#526058]">
            <button
              type="button"
              onClick={() => setActiveTab("play")}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === "play"
                  ? "text-[#15803D] font-semibold border-b-2 border-[#15803D]"
                  : "hover:text-[#1E2923]"
              }`}
            >
              เล่นเกม
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("wordbook")}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === "wordbook"
                  ? "text-[#15803D] font-semibold border-b-2 border-[#15803D]"
                  : "hover:text-[#1E2923]"
              }`}
            >
              สมุดคำศัพท์ ({wordbook.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("howto")}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === "howto"
                  ? "text-[#15803D] font-semibold border-b-2 border-[#15803D]"
                  : "hover:text-[#1E2923]"
              }`}
            >
              วิธีเล่น
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => startNewRound()}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#15803D] rounded-xl hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              เริ่มรอบใหม่
            </button>
          </div>
        </div>

        {/* Mobile Tab Strip */}
        <div className="md:hidden border-t border-[#EFF3EE] px-4 py-2 flex items-center justify-center gap-6 text-xs font-medium text-[#526058]">
          <button
            type="button"
            onClick={() => setActiveTab("play")}
            className={`whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "play" ? "text-[#15803D] font-semibold" : ""
            }`}
          >
            เล่นเกม
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("wordbook")}
            className={`whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "wordbook" ? "text-[#15803D] font-semibold" : ""
            }`}
          >
            สมุดคำศัพท์ ({wordbook.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("howto")}
            className={`whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "howto" ? "text-[#15803D] font-semibold" : ""
            }`}
          >
            วิธีเล่น
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === "wordbook" && (
          <WordbookView
            records={wordbook}
            onClear={() => setWordbook([])}
            onBackToPlay={() => setActiveTab("play")}
          />
        )}

        {activeTab === "howto" && (
          <HowToPlayView onBackToPlay={() => setActiveTab("play")} />
        )}

        {activeTab === "play" && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
            {/* Workspace Toolbar: Topic Filter + AI Generator */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#E2E8E0]">
              <div
                className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EEF2EB] rounded-xl"
                role="group"
                aria-label="เลือกหมวดหมู่คำศัพท์"
              >
                {TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleTopicChange(topic)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedTopic === topic
                        ? "bg-white text-[#1E2923] shadow-sm"
                        : "text-[#526058] hover:text-[#1E2923]"
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleGenerateAiQuestions}
                  disabled={isGeneratingAi}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#15803D] bg-white border border-[#BBF7D0] rounded-xl hover:bg-[#F0FDF4] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 shrink-0" />
                  {isGeneratingAi
                    ? "พี่แพนด้ากำลังคิดโจทย์..."
                    : "ขอโจทย์ใหม่จาก AI (5 ข้อ)"}
                </button>
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "เปิดเสียงเอฟเฟกต์" : "ปิดเสียงเอฟเฟกต์"}
                  className="p-2 bg-white border border-[#E2E8E0] rounded-xl text-[#526058] hover:text-[#1E2923] transition-colors cursor-pointer"
                >
                  {muted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {aiError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-3 p-4 bg-[#FFF1F2] border border-[#FECDD3] rounded-xl text-sm text-[#9F1239]"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{aiError}</span>
              </div>
            )}

            {/* Game Status HUD Row */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6">
                {/* Hearts Meter */}
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`พลังชีวิต ${hearts} จาก ${MAX_HEARTS} ดวง`}
                  >
                    {Array.from({ length: MAX_HEARTS }).map((_, idx) => {
                      const active = idx < hearts;
                      return (
                        <Heart
                          key={idx}
                          className={`w-6 h-6 transition-transform duration-200 ${
                            active
                              ? "fill-[#E11D48] text-[#E11D48] scale-100"
                              : "fill-transparent text-[#CBD5CE] scale-90"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <span className="text-sm font-semibold text-[#1E2923] tabular-nums">
                    พลังชีวิต {hearts}/{MAX_HEARTS}
                  </span>
                </div>

                {/* Score Meter */}
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-[#F59E0B] text-[#D97706]" />
                  <span className="text-sm font-semibold text-[#1E2923] tabular-nums">
                    คะแนน {score}
                  </span>
                  <span className="text-xs text-[#526058] tabular-nums">
                    · สูงสุด {bestScore}
                  </span>
                </div>
              </div>

              {gameStatus === "PLAYING" && currentQuestion && (
                <div className="text-xs sm:text-sm text-[#526058] tabular-nums">
                  ข้อที่ {currentIndex + 1} / {roundQuestions.length} · หมวด:{" "}
                  {currentQuestion.category} · {currentQuestion.level}
                </div>
              )}
            </div>

            {/* Active Gameplay Two-Column Stage */}
            {gameStatus === "PLAYING" && currentQuestion && (
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left Column: Brother Panda Character & Speech Dialogue */}
                <div className="lg:col-span-5 bg-white border border-[#E2E8E0] rounded-2xl p-6 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EFF3EE]">
                      <span className="font-semibold text-base text-[#1E2923]">
                        พี่แพนด้า (熊猫哥哥)
                      </span>
                      <span className="text-xs text-[#526058]">
                        คุณครูภาษาจีนใจดี
                      </span>
                    </div>

                    <div className="mt-4">
                      <PandaAvatar mood={pandaMood} />
                    </div>
                  </div>

                  {/* Panda Dialogue Area */}
                  <div className="pt-4 border-t border-[#EFF3EE]">
                    {isQuestionSolved && correctOption ? (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-[#15803D] font-semibold text-base">
                          <CheckCircle2 className="w-5 h-5 shrink-0" />
                          <span>{currentQuestion.praiseMessage}</span>
                        </div>
                        <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#15803D]">
                              รับเพิ่ม +{POINTS_PER_CORRECT} คะแนน
                            </span>
                            {canSpeak && (
                              <button
                                type="button"
                                onClick={() =>
                                  speakChinese(currentQuestion.fullSentence)
                                }
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#15803D] bg-white border border-[#BBF7D0] rounded-lg hover:bg-[#DCFCE7] transition-colors cursor-pointer"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                ฟังทั้งประโยค
                              </button>
                            )}
                          </div>
                          <p className="font-chinese text-lg font-bold text-[#1E2923]">
                            {currentQuestion.fullSentence}
                          </p>
                          <p className="text-sm font-medium text-[#166534]">
                            พินอิน: {currentQuestion.fullPinyin}
                          </p>
                          <p className="text-sm text-[#1E2923]">
                            คำแปล: {currentQuestion.thaiTranslation}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] rounded-xl hover:bg-[#166534] transition-colors cursor-pointer"
                        >
                          {currentIndex + 1 >= roundQuestions.length
                            ? "ดูสรุปคะแนนรอบนี้"
                            : "ไปข้อต่อไปเลย"}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    ) : lastWrongOption ? (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[#BE123C] font-semibold text-sm">
                          <XCircle className="w-5 h-5 shrink-0" />
                          <span>ยังไม่ใช่น้า สู้ๆ ลองใหม่อีกครั้ง! (พลังชีวิต -1)</span>
                        </div>
                        <p className="text-sm leading-relaxed text-[#2F3E35] p-3.5 bg-[#FFF1F2] border border-[#FECDD3] rounded-xl">
                          {lastWrongOption.wrongFeedback}
                        </p>
                      </div>
                    ) : currentIndex === 0 && score === 0 && triedWrongIds.length === 0 ? (
                      <div className="space-y-1.5">
                        <p className="text-base font-semibold text-[#15803D]">
                          สวัสดีจ้าน้องๆ! ยินดีต้อนรับสู่ห้องเรียนพี่แพนด้า 🎋
                        </p>
                        <p className="text-sm leading-relaxed text-[#526058]">
                          วันนี้เรามาเล่นเกมทายคำศัพท์จีน (YCT 1-2) เติมลงในช่องว่าง [ ? ]
                          กันนะจ๊ะ น้องๆ มีพลังชีวิต 4 ดวง เริ่มข้อที่ 1 กันเลย!
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <p className="text-sm font-semibold text-[#1E2923]">
                          มาดูประโยคข้อที่ {currentIndex + 1} กันเถอะ!
                        </p>
                        <p className="text-sm text-[#526058]">
                          อ่านประโยคภาษาจีนทางขวา แล้วเลือกคำศัพท์ A, B, C หรือ D
                          ที่เข้ากับช่องว่าง [ ? ] มากที่สุดนะจ๊ะ
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Question Prompt & 4 Choices */}
                <div className="lg:col-span-7 bg-white border border-[#E2E8E0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs sm:text-sm font-medium text-[#526058]">
                        จงเติมคำศัพท์ลงในช่องว่างให้ถูกต้อง
                      </span>
                      {canSpeak && (
                        <button
                          type="button"
                          onClick={() =>
                            speakChinese(
                              isQuestionSolved
                                ? currentQuestion.fullSentence
                                : currentQuestion.sentenceWithBlank
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg hover:bg-[#DCFCE7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                          ฟังเสียงประโยค
                        </button>
                      )}
                    </div>

                    {/* Chinese Sentence Display */}
                    <div className="mt-5 py-7 px-5 bg-[#F9FAF5] border border-[#E2E8E0] rounded-2xl text-center">
                      <p className="font-chinese text-2xl sm:text-3xl font-bold leading-relaxed text-[#1E2923] tracking-wide">
                        <span>{sentenceParts[0]}</span>
                        {isQuestionSolved && correctOption ? (
                          <span className="inline-flex items-center gap-1.5 mx-2 px-3 py-0.5 rounded-xl bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]">
                            <span>{correctOption.hanzi}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center mx-2 px-3.5 py-0.5 rounded-xl bg-white text-[#15803D] border-2 border-dashed border-[#15803D] font-display text-xl sm:text-2xl">
                            [ ? ]
                          </span>
                        )}
                        <span>{sentenceParts[1]}</span>
                      </p>

                      {isQuestionSolved && (
                        <p className="mt-3 text-sm sm:text-base font-medium text-[#15803D]">
                          {currentQuestion.fullPinyin}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 4 Choices Grid (A, B, C, D) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {currentQuestion.options.map((option) => {
                      const isTriedWrong = triedWrongIds.includes(option.id);
                      const isCorrectWinner =
                        isQuestionSolved &&
                        option.id === currentQuestion.correctOptionId;
                      const isDisabled =
                        isTriedWrong || isQuestionSolved || gameStatus !== "PLAYING";

                      let cardStyles =
                        "bg-white border-[#D6E0D4] hover:border-[#15803D] hover:bg-[#F4FAF3] text-[#1E2923]";
                      if (isCorrectWinner) {
                        cardStyles =
                          "bg-[#F0FDF4] border-[#16A34A] text-[#14532D] ring-2 ring-[#16A34A]/20";
                      } else if (isTriedWrong) {
                        cardStyles =
                          "bg-[#FFF1F2] border-[#FECDD3] text-[#881337] opacity-80";
                      } else if (isQuestionSolved) {
                        cardStyles =
                          "bg-[#F9FAF5] border-[#E2E8E0] text-[#526058] opacity-60";
                      }

                      return (
                        <button
                          key={option.id}
                          type="button"
                          disabled={isDisabled}
                          onClick={() => handleSelectOption(option)}
                          className={`min-h-[84px] p-4 rounded-2xl border-2 text-left transition-all duration-150 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] ${
                            isDisabled ? "cursor-default" : "cursor-pointer active:scale-[0.99]"
                          } ${cardStyles}`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-display text-lg font-bold text-[#15803D] shrink-0 w-6">
                              {option.id}.
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-baseline gap-2 flex-wrap">
                                <span className="font-chinese text-xl sm:text-2xl font-bold">
                                  {option.hanzi}
                                </span>
                                <span className="text-sm font-medium text-[#526058]">
                                  ({option.pinyin})
                                </span>
                              </div>
                              {(isTriedWrong || isCorrectWinner) && (
                                <p className="text-xs mt-1 font-medium">
                                  แปลว่า: {option.thaiMeaning}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-3xl" aria-hidden="true">
                              {option.emoji}
                            </span>
                            {isCorrectWinner && (
                              <CheckCircle2 className="w-5 h-5 text-[#15803D]" />
                            )}
                            {isTriedWrong && (
                              <XCircle className="w-5 h-5 text-[#E11D48]" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Game Over State (0 Hearts Left) */}
            {gameStatus === "GAME_OVER" && (
              <div className="mt-8 bg-white border border-[#E2E8E0] rounded-2xl p-8 sm:p-10 max-w-2xl mx-auto text-center">
                <PandaAvatar mood="encourage" />
                <h2 className="mt-5 text-2xl sm:text-3xl font-bold text-[#1E2923]">
                  พลังชีวิตหมดแล้ว ไม่เป็นไรนะคนเก่ง!
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#526058] max-w-md mx-auto">
                  น้องๆ ทำได้ดีมากแล้วจ้า รอบนี้ตอบถูกไปทั้งหมด {solvedCountInRound} ข้อ
                  ได้คะแนนรวม <strong className="text-[#D97706] tabular-nums">{score} คะแนน</strong>!
                  มาลองเล่นใหม่อีกครั้งกับพี่แพนด้านะ
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => startNewRound()}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#15803D] rounded-xl hover:bg-[#166534] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    เล่นใหม่อีกครั้ง
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("wordbook")}
                    className="px-5 py-3 text-sm font-medium text-[#1E2923] bg-[#F9FAF5] border border-[#E2E8E0] rounded-xl hover:bg-[#EEF2EB] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    ทบทวนสมุดคำศัพท์
                  </button>
                </div>
              </div>
            )}

            {/* Round Summary / Victory State */}
            {gameStatus === "ROUND_SUMMARY" && (
              <div className="mt-8 bg-white border border-[#E2E8E0] rounded-2xl p-8 sm:p-10 max-w-2xl mx-auto text-center">
                <PandaAvatar mood="cheer" />
                <h2 className="mt-5 text-2xl sm:text-3xl font-bold text-[#15803D]">
                  เย้! น้องๆ ผ่านด่านครบทั้ง {roundQuestions.length} ข้อแล้ว!
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#526058] max-w-md mx-auto">
                  เก่งมากๆ เลยจ้า! รอบนี้น้องๆ สะสมได้ทั้งหมด{" "}
                  <strong className="text-[#D97706] tabular-nums">{score} คะแนน</strong>{" "}
                  และเหลือพลังชีวิตอีก {hearts} ดวง พี่แพนด้าภูมิใจในตัวน้องๆ ที่สุดเลย!
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => startNewRound()}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#15803D] rounded-xl hover:bg-[#166534] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    เล่นรอบใหม่อีกครั้ง
                  </button>
                  <button
                    type="button"
                    onClick={handleGenerateAiQuestions}
                    disabled={isGeneratingAi}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl hover:bg-[#DCFCE7] disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    {isGeneratingAi
                      ? "กำลังสร้างโจทย์..."
                      : "ขอโจทย์ชุดใหม่จาก AI"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
