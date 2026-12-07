import { generateAIResponse } from "./openai.js";
import { BlueprintSchema } from "./schemas/blueprint.schema.js";
import { buildBlueprintPrompt } from "./prompts/blueprint.prompt.js";

export async function generateBlueprint(preferences, env = process.env) {
  const prompt = buildBlueprintPrompt(preferences);
  const result = await generateAIResponse(prompt, env);

  let parsedResponse;

  try {
    parsedResponse = JSON.parse(result.text);
  } catch {
    throw new Error("AI_INVALID_JSON");
  }

  const validation = BlueprintSchema.safeParse(parsedResponse);

  if (!validation.success) {
    console.error(
      "Blueprint validation failed:",
      validation.error.issues
    );
    throw new Error("AI_INVALID_BLUEPRINT");
  }

  return {
    blueprint: validation.data,
    model: result.model,
  };
}
