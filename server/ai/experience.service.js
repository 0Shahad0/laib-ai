import { z } from "zod";
import { generateBlueprint } from "./blueprint-generator.js";
import { readBody } from "../assistant/service.js";

const GenerateRequestSchema = z.object({
  category: z.enum(["move", "classroom", "explore"]),
  interest: z.string().trim().min(1).max(100).default("general"),
  topic: z.string().trim().max(2000).default(""),
  difficulty: z.enum(["easy", "medium", "hard"]).default("medium"),
}).strict();

export async function handleExperienceGeneration(req, res, env) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.statusCode = 405;
    res.end(JSON.stringify({ success: false, message: "Method not allowed" }));
    return;
  }

  try {
    const body = await readBody(req);
    const validation = GenerateRequestSchema.safeParse(body);

    if (!validation.success) {
      res.statusCode = 400;
      res.end(JSON.stringify({
        success: false,
        message: "Invalid experience preferences",
        errors: validation.error.issues,
      }));
      return;
    }

    const result = await generateBlueprint(validation.data, env);
    res.statusCode = 200;
    res.end(JSON.stringify({
      success: true,
      blueprint: result.blueprint,
      model: result.model,
    }));
  } catch (error) {
    const unavailable = [
      "AI_SERVICE_UNAVAILABLE",
      "AI_RATE_LIMITED",
      "AI_CONFIGURATION_ERROR",
      "OPENAI_API_KEY_MISSING",
    ].includes(error.message);
    const invalid = ["AI_INVALID_JSON", "AI_INVALID_BLUEPRINT", "AI_EMPTY_RESPONSE", "AI_INCOMPLETE_RESPONSE"].includes(error.message);

    console.error("[laib-experiences] generation failed:", error.message);
    res.statusCode = unavailable ? 503 : invalid ? 502 : 500;
    res.end(JSON.stringify({
      success: false,
      message: unavailable
        ? "AI service is temporarily unavailable"
        : invalid
          ? "AI returned an invalid experience. Please try again."
          : "Failed to generate experience",
    }));
  }
}
