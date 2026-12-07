import { Router } from "express";
import { z } from "zod";
import { generateBlueprint } from "../ai/blueprint-generator.js";

const router = Router();

const GenerateRequestSchema = z.object({
  category: z.enum(["move", "classroom", "explore"]),
  interest: z.string().trim().min(1).max(100).default("general"),
  topic: z.string().trim().max(500).default(""),
  difficulty: z.enum(["easy", "medium", "hard"]).default("medium"),
}).strict();

router.post("/generate", async (req, res) => {
  const validation = GenerateRequestSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid experience preferences",
      errors: validation.error.issues,
    });
  }

  try {
    const result = await generateBlueprint(validation.data, process.env);
    return res.status(200).json({
      success: true,
      blueprint: result.blueprint,
      model: result.model,
    });
  } catch (error) {
    console.error("Experience generation failed:", error.message);
    const unavailable = [
      "AI_SERVICE_UNAVAILABLE",
      "AI_RATE_LIMITED",
      "AI_CONFIGURATION_ERROR",
      "OPENAI_API_KEY_MISSING",
    ].includes(error.message);
    const invalid = ["AI_INVALID_JSON", "AI_INVALID_BLUEPRINT"].includes(error.message);

    return res.status(unavailable ? 503 : invalid ? 502 : 500).json({
      success: false,
      message: unavailable
        ? "AI service is temporarily unavailable"
        : invalid
          ? "AI returned an invalid experience. Please try again."
          : "Failed to generate experience",
    });
  }
});

export default router;