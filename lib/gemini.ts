import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

if (!apiKey) {
  console.warn("Warning: GEMINI_API_KEY or NEXT_PUBLIC_GEMINI_API_KEY is not defined");
}

// Global scope to persist instance during development hot reloads
const globalForGemini = global as unknown as { geminiClient: GoogleGenerativeAI };

export const geminiClient =
  globalForGemini.geminiClient || new GoogleGenerativeAI(apiKey || "");

if (process.env.NODE_ENV !== "production") {
  globalForGemini.geminiClient = geminiClient;
}

export function getGeminiModel(model: string = "gemini-1.5-flash") {
  return geminiClient.getGenerativeModel({ model });
}
