import { Router } from "express";
import { z } from "zod";
import { generateBlueprint } from "../ai/blueprint-generator.js";

const router = Router();

const GenerateRequestSchema = z.object({
  category: z.enum(["move", "classroom", "explore"]),
  interest: z.string().trim().min(1).max(100).default("general"),
  topic: z.string().trim().max(150).default(""),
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
    const result = await generateBlueprint(validation.data);

    return res.status(200).json({
      success: true,
      blueprint: result.blueprint,
      model: result.model,
    });
  } catch (error) {
    console.error("Experience generation failed:", error.message);

    const isAIUnavailable =
      error.message === "AI_SERVICE_UNAVAILABLE";

    return res.status(isAIUnavailable ? 503 : 500).json({
      success: false,
      message: isAIUnavailable
        ? "AI service is temporarily unavailable"
        : "Failed to generate experience",
    });
  }
});

export default router;