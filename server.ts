import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser for JSON
  app.use(express.json());

  // API Route for Minimalist Brand Copy Generation
  app.post("/api/generate", async (req, res) => {
    try {
      const { businessName, neighborhood, industry, description } = req.body;

      if (!businessName) {
        return res.status(400).json({ error: "İşletme adı zorunludur." });
      }

      const prompt = `Lütfen İstanbul merkezli bir minimalist marka için Dieter Rams'in "Az ama daha iyi" (Less but better) felsefesine uygun web sitesi metinleri oluştur. Biz minimalist bir tasarım stüdyosuyuz (TT Studio) ve bu işletmeyi sadeleştirip özüne ulaştırmak istiyoruz. No visual noise, absolute purity.

Aşağıdaki bilgileri kullanarak Türkçe içerik üret:
Marka Adı: ${businessName}
Konum/Semt: ${neighborhood || "İstanbul"}
Sektör/Açıklama: ${industry || "Butik İşletme"}
Ekstra İpuçları: ${description || ""}

Kurallar:
1. Slogan (subheading) son derece kısa, net ve çarpıcı olmalı. Örneğin: "Moda'da taze kahve." ya da "Sadece kitap, sadece Galata."
2. Paragraf (paragraph) en fazla 1 ya da 2 kısa cümleden oluşmalı. Gösterişli kelimelerden ve pazarlama klişelerinden uzak olmalı. Sakin, odaklı ve asil olmalı.
3. Detaylar (details) listesi şunları içermelidir: Çalışma saatleri, net adres/semt ve bir iletişim e-postası (örn: markaismi@alanadi.co ya da hello@marka.co). Detaylar dizisi en fazla 3 tane minimal dize içermelidir. Çalışma saatleri formatı örn: "08:00 - 18:00" olmalıdır.

Lütfen çıktıyı verilen JSON şemasına tam olarak uyacak şekilde sağla.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              headline: {
                type: Type.STRING,
                description: "The official minimalist name of the business",
              },
              subheading: {
                type: Type.STRING,
                description: "Extremely short, pure, minimal tagline (Dieter Rams style)",
              },
              paragraph: {
                type: Type.STRING,
                description: "1-2 calm and clear sentences about the core essence of the business",
              },
              details: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "An array of up to 3 high-level minimal info points (e.g. hours, address, email)",
              },
            },
            required: ["headline", "subheading", "paragraph", "details"],
          },
        },
      });

      const resultText = response.text;
      if (!resultText) {
        throw new Error("Boş yanıt alındı.");
      }

      const parsedData = JSON.parse(resultText.trim());
      return res.json(parsedData);
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      return res.status(500).json({ error: error.message || "İçerik üretilirken hata oluştu." });
    }
  });

  // Health check API
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy" });
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
