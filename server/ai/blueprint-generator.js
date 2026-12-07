import { generateAIResponse } from "./openai.js";
import { BlueprintSchema } from "./schemas/blueprint.schema.js";
import { buildBlueprintPrompt } from "./prompts/blueprint.prompt.js";

const MAX_GENERATION_ATTEMPTS = 2;

function formatValidationIssues(issues) {
  return issues.map((issue) => {
    const location = issue.path.length ? issue.path.join(".") : "blueprint";
    return `- ${location}: ${issue.message}`;
  }).join("\n");
}

function buildRepairPrompt(originalPrompt, feedback) {
  return `${originalPrompt}

REPAIR REQUIRED:
Your previous JSON response did not satisfy the blueprint validation rules.
Regenerate the COMPLETE blueprint from scratch and fix every issue below:
${feedback}

Do not merely explain the corrections. Return a complete valid JSON object only.
Preserve all category-specific requirements, stage counts, distinct challenge formats,
Arabic language, and factual grounding. Do not weaken the challenge quality to pass validation.
`;
}

export async function generateBlueprint(preferences, env = process.env) {
  const originalPrompt = buildBlueprintPrompt(preferences);
  let prompt = originalPrompt;
  let lastFailure = null;
  let lastModel = null;

  for (let attempt = 1; attempt <= MAX_GENERATION_ATTEMPTS; attempt += 1) {
    let result;
    try {
      const exploreTokens = attempt === 1 ? 2600 : 3200;
      result = await generateAIResponse(prompt, env, {
        maxOutputTokens: preferences.category === "explore" ? exploreTokens : 4000,
      });
      lastModel = result.model;
    } catch (error) {
      lastFailure = error.message;
      const retryable = ["AI_EMPTY_RESPONSE", "AI_INCOMPLETE_RESPONSE"].includes(error.message);
      console.warn(
        `[laib-experiences] generation response failed on attempt ${attempt}/${MAX_GENERATION_ATTEMPTS}: ${error.message}`
      );

      if (retryable && attempt < MAX_GENERATION_ATTEMPTS) {
        prompt = preferences.category === "explore"
          ? `${originalPrompt}

COMPACT RETRY:
Return exactly 3 concise stages. Keep each question and explanation to one short sentence, options to 2-5 words, and the closing story to one sentence. Return complete valid JSON only. Do not add details or repeat ideas.`
          : buildRepairPrompt(
              originalPrompt,
              "- The previous generation returned no complete JSON content. Generate the full blueprint and ensure the response is complete."
            );
        continue;
      }

      throw error;
    }

    let parsedResponse;
    try {
      parsedResponse = JSON.parse(result.text);
    } catch {
      lastFailure = "AI_INVALID_JSON";
      console.warn(`[laib-experiences] invalid JSON on attempt ${attempt}/${MAX_GENERATION_ATTEMPTS}`);
      if (attempt < MAX_GENERATION_ATTEMPTS) {
        prompt = buildRepairPrompt(originalPrompt, "- The response was not valid JSON. Return a syntactically valid JSON object.");
        continue;
      }
      break;
    }

    const validation = BlueprintSchema.safeParse(parsedResponse);
    if (validation.success) {
      return {
        blueprint: validation.data,
        model: lastModel,
      };
    }

    lastFailure = "AI_INVALID_BLUEPRINT";
    const feedback = formatValidationIssues(validation.error.issues);
    console.warn(
      `[laib-experiences] blueprint validation failed on attempt ${attempt}/${MAX_GENERATION_ATTEMPTS}:`,
      feedback
    );

    if (attempt < MAX_GENERATION_ATTEMPTS) {
      prompt = buildRepairPrompt(originalPrompt, feedback);
    }
  }

  throw new Error(lastFailure || "AI_INVALID_BLUEPRINT");
}
