
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { AI_CONFIG } from "./config.js";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing from .env");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

function isRetryable(error) {
  const message = String(error?.message || "").toUpperCase();
  const status = Number(error?.status ?? error?.code);

  return (
    [429, 500, 502, 503, 504].includes(status) ||
    /429|500|502|503|504|RESOURCE_EXHAUSTED|UNAVAILABLE|OVERLOADED/.test(message)
  );
}

async function generateWithRetry(model, prompt) {
  let lastError;

  for (let attempt = 0; attempt < AI_CONFIG.maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });

      return {
        text: response.text,
        model,
      };
    } catch (error) {
      lastError = error;

      if (!isRetryable(error)) {
        throw error;
      }

      if (attempt < AI_CONFIG.maxRetries - 1) {
        await delay(AI_CONFIG.retryDelay * (attempt + 1));
      }
    }
  }

  throw lastError;
}

export async function generateAIResponse(prompt) {
  try {
    return await generateWithRetry(
      AI_CONFIG.primaryModel,
      prompt
    );
  } catch (primaryError) {
    console.warn(
      `Primary model failed: ${AI_CONFIG.primaryModel}`
    );

    try {
      return await generateWithRetry(
        AI_CONFIG.fallbackModel,
        prompt
      );
    } catch (fallbackError) {
      console.error("Both Gemini models failed.");

      throw new Error("AI_SERVICE_UNAVAILABLE");
    }
  }
}

export async function testGeminiConnection() {
  return generateAIResponse(
    "Reply with exactly: LAIB AI CONNECTED"
  );
}
