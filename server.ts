import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.post("/api/questions/generate", async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "ยังไม่ได้ตั้งค่า GEMINI_API_KEY ใน Settings > Secrets จึงยังไม่สามารถสร้างโจทย์ใหม่ด้วย AI ได้ในขณะนี้ (สามารถเล่นโจทย์หลักของพี่แพนด้าได้ตามปกติจ้า)",
      });
      return;
    }

    const topic =
      typeof req.body?.topic === "string" && req.body.topic !== "ทั้งหมด"
        ? req.body.topic
        : "ชีวิตประจำวันของเด็ก (โรงเรียน ครอบครัว สัตว์เลี้ยง อาหาร การไปเที่ยว)";

    const excludeSentences: string[] = Array.isArray(req.body?.excludeSentences)
      ? req.body.excludeSentences.slice(-15).filter((s: unknown) => typeof s === "string")
      : [];

    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `สร้างโจทย์เกมเติมคำศัพท์ภาษาจีนลงในช่องว่าง จำนวน 5 ข้อ สำหรับนักเรียนประถมศึกษา (ระดับคำศัพท์ YCT 1-2 / HSK 1)
หมวดหมู่ที่ต้องการ: ${topic}
${
  excludeSentences.length > 0
    ? `ห้ามซ้ำกับประโยคเหล่านี้:\n${excludeSentences.join("\n")}`
    : ""
}

ข้อกำหนดสำคัญ:
1. ประโยคภาษาจีนต้องสั้น เข้าใจง่าย เกี่ยวกับชีวิตประจำวันเด็กประถม และมีช่องว่าง [ ? ] เพียง 1 จุดพอดี
2. ตัวเลือกทั้ง 4 ข้อ (A, B, C, D) ต้องเป็นคำศัพท์ YCT 1-2 / HSK 1 ที่ชัดเจน มีอักษรจีน, พินอินมีวรรณยุกต์ถูกต้อง, อีโมจิ 1 ตัวที่สื่อความหมายตรงกับคำนั้น, ความหมายภาษาไทยสั้นๆ และข้อความ wrongFeedback ภาษาไทยน่ารักๆ (หากนักเรียนเลือกผิด ให้บอกความหมายของคำที่เลือกสั้นๆ และบอกว่าทำไมถึงยังไม่เข้ากับประโยค)
3. ต้องมีคำตอบที่ถูกต้องเพียง 1 ข้อเท่านั้น และประโยคเมื่อเติมแล้วต้องเป็นธรรมชาติ
4. ระบุ fullSentence (ประโยคสมบูรณ์ภาษาจีน), fullPinyin (พินอินทั้งประโยคมีวรรณยุกต์), thaiTranslation (คำแปลภาษาไทยสำหรับเด็ก), และ praiseMessage (คำชมน่ารักๆ จากพี่แพนด้าภาษาไทย)`,
        config: {
          systemInstruction:
            "คุณคือ พี่แพนด้า (熊猫哥哥) ครูสอนภาษาจีนใจดีและสนุกสนานสำหรับเด็กประถม ใช้ภาษาไทยน่ารัก เป็นกันเอง เข้าใจง่าย ถูกต้องตามหลักไวยากรณ์จีนและพินอิน 100%",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: {
                  type: Type.STRING,
                  description:
                    "หนึ่งในหมวดหมู่: โรงเรียน, ครอบครัว, สัตว์เลี้ยง, อาหาร, การไปเที่ยว",
                },
                sentenceWithBlank: {
                  type: Type.STRING,
                  description: "ประโยคภาษาจีนที่มี [ ? ] 1 จุด",
                },
                fullSentence: {
                  type: Type.STRING,
                  description: "ประโยคภาษาจีนสมบูรณ์เมื่อเติมคำตอบที่ถูกแล้ว",
                },
                fullPinyin: {
                  type: Type.STRING,
                  description: "พินอินของทั้งประโยคที่สมบูรณ์",
                },
                thaiTranslation: {
                  type: Type.STRING,
                  description: "คำแปลภาษาไทยของประโยคที่สมบูรณ์",
                },
                praiseMessage: {
                  type: Type.STRING,
                  description: "คำชมเชยอย่างกระตือรือร้นจากพี่แพนด้าเป็นภาษาไทย",
                },
                correctOptionId: {
                  type: Type.STRING,
                  description: "A, B, C, หรือ D",
                },
                options: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      hanzi: { type: Type.STRING },
                      pinyin: { type: Type.STRING },
                      emoji: { type: Type.STRING },
                      thaiMeaning: { type: Type.STRING },
                      wrongFeedback: { type: Type.STRING },
                    },
                    required: [
                      "id",
                      "hanzi",
                      "pinyin",
                      "emoji",
                      "thaiMeaning",
                      "wrongFeedback",
                    ],
                  },
                },
              },
              required: [
                "category",
                "sentenceWithBlank",
                "fullSentence",
                "fullPinyin",
                "thaiTranslation",
                "praiseMessage",
                "correctOptionId",
                "options",
              ],
            },
          },
        },
      });

      const rawText = (response.text ?? "[]").trim();
      const parsed = JSON.parse(rawText);

      if (!Array.isArray(parsed) || parsed.length === 0) {
        res.status(502).json({
          error: "พี่แพนด้าสร้างโจทย์ไม่สำเร็จ ลองกดใหม่อีกครั้งนะจ๊ะ",
        });
        return;
      }

      const validCategories = [
        "โรงเรียน",
        "ครอบครัว",
        "สัตว์เลี้ยง",
        "อาหาร",
        "การไปเที่ยว",
      ];

      const sanitized = parsed
        .filter(
          (item) =>
            item &&
            typeof item.sentenceWithBlank === "string" &&
            item.sentenceWithBlank.includes("[ ? ]") &&
            Array.isArray(item.options) &&
            item.options.length === 4 &&
            ["A", "B", "C", "D"].includes(item.correctOptionId)
        )
        .map((item, idx) => ({
          id: `ai-${Date.now()}-${idx}`,
          category: validCategories.includes(item.category)
            ? item.category
            : "โรงเรียน",
          level: "YCT 1-2 · AI",
          sentenceWithBlank: item.sentenceWithBlank,
          fullSentence: item.fullSentence,
          fullPinyin: item.fullPinyin,
          thaiTranslation: item.thaiTranslation,
          praiseMessage: item.praiseMessage,
          correctOptionId: item.correctOptionId,
          options: item.options,
          isAiGenerated: true,
        }));

      if (sanitized.length === 0) {
        res.status(502).json({
          error: "รูปแบบโจทย์ที่ได้ยังไม่สมบูรณ์ ลองกดสร้างใหม่อีกครั้งนะจ๊ะ",
        });
        return;
      }

      res.json({ questions: sanitized });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการเชื่อมต่อ AI";
      console.error("Gemini generate question error:", message);
      res.status(500).json({
        error: `ไม่สามารถสร้างโจทย์ใหม่ได้ในขณะนี้: ${message}`,
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
