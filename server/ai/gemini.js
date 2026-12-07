// Backward-compatible module name. AI requests are now handled by OpenAI.
export {
  generateAIResponse,
  testOpenAIConnection as testGeminiConnection,
} from "./openai.js";
