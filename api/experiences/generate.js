import { handleExperienceGeneration } from "../../server/ai/experience.service.js";

export default function handler(req, res) {
  return handleExperienceGeneration(req, res, process.env);
}
