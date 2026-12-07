import { z } from "zod";

const StageSchema = z.object({
  id: z.string().min(1).max(50),

  type: z.enum([
    "logic",
    "football",
    "molecule",
    "sequence",
    "choice",
  ]),

  title: z.string().min(2).max(100),
  content: z.string().min(5).max(500),

  options: z.array(
    z.string().min(1).max(150)
  ).min(2).max(5),

  answer: z.string().min(1).max(200),
  points: z.number().int().min(1).max(100),
  explanation: z.string().min(5).max(500),

  sequence: z.array(
    z.string().min(1).max(30)
  ).min(2).max(10).optional(),
}).strict();

const BlueprintBaseSchema = z.object({
  id: z.string().min(1).max(50),
  title: z.string().min(2).max(100),
  category: z.enum(["move", "classroom", "explore"]),
  stages: z.array(StageSchema).min(1).max(5),
}).strict();

export const BlueprintSchema = BlueprintBaseSchema.superRefine(
  (blueprint, ctx) => {
    const { category, stages } = blueprint;

    // عدد المراحل حسب نوع التجربة
    if (category === "move" && stages.length < 2) {
      ctx.addIssue({
        code: "custom",
        path: ["stages"],
        message: "Move experiences must have at least 2 stages.",
      });
    }

    if (category === "classroom") {
      const isScience = stages.every(
        (stage) => stage.type === "molecule"
      );

      if (!isScience && stages.length < 2) {
        ctx.addIssue({
          code: "custom",
          path: ["stages"],
          message: "Classroom history experiences must have at least 2 stages.",
        });
      }

      if (isScience && stages.length > 5) {
        ctx.addIssue({
          code: "custom",
          path: ["stages"],
          message: "Science experiences cannot exceed 5 stages.",
        });
      }
    }

    if (category === "explore" && stages.length < 3) {
      ctx.addIssue({
        code: "custom",
        path: ["stages"],
        message: "Explore experiences must have at least 3 stages.",
      });
    }

    // منع تكرار معرّفات المراحل
    const stageIds = stages.map((stage) => stage.id);

    if (new Set(stageIds).size !== stageIds.length) {
      ctx.addIssue({
        code: "custom",
        path: ["stages"],
        message: "Stage IDs must be unique.",
      });
    }

    // التحقق من توافق الإجابة مع نوع المرحلة
    for (const [index, stage] of stages.entries()) {
      if (stage.type === "molecule") {
        if (stage.answer !== "H,H,O") {
          ctx.addIssue({
            code: "custom",
            path: ["stages", index, "answer"],
            message: "Molecule answer must be H,H,O.",
          });
        }
      } else if (stage.type === "sequence") {
        const orderedAnswer = stage.answer.split("|");

        const isValidSequence =
          orderedAnswer.length === stage.options.length &&
          new Set(orderedAnswer).size === stage.options.length &&
          stage.options.every((option) => orderedAnswer.includes(option));

        if (!isValidSequence) {
          ctx.addIssue({
            code: "custom",
            path: ["stages", index, "answer"],
            message: "Sequence answer must contain all options exactly once.",
          });
        }
      } else if (!stage.options.includes(stage.answer)) {
        ctx.addIssue({
          code: "custom",
          path: ["stages", index, "answer"],
          message: "The answer must match one of the stage options.",
        });
      }
    }
  }
);

export { StageSchema };