import { generateAIResponse } from "./gemini.js";
import { BlueprintSchema } from "./schemas/blueprint.schema.js";
import { buildBlueprintPrompt } from "./prompts/blueprint.prompt.js";

export async function generateBlueprint(preferences) {
  // 1. إنشاء تعليمات Gemini
  const prompt = buildBlueprintPrompt(preferences);

  // 2. طلب إنشاء التجربة
  const result = await generateAIResponse(prompt);

  // 3. استخراج JSON من استجابة Gemini
  let parsedResponse;

  try {
    parsedResponse = JSON.parse(result.text);
  } catch {
    throw new Error("AI_INVALID_JSON");
  }

  // 4. التحقق من بنية التجربة
  const validation = BlueprintSchema.safeParse(parsedResponse);

  if (!validation.success) {
    console.error(
      "Blueprint validation failed:",
      validation.error.issues
    );

    throw new Error("AI_INVALID_BLUEPRINT");
  }

  // 5. إرجاع التجربة المعتمدة
  return {
    blueprint: validation.data,
    model: result.model,
  };
}