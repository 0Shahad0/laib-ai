import {handleTogether} from './ai/together.service.js';
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { testGeminiConnection } from "./ai/gemini.js";
import experienceRoutes from "./routes/experience.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/api/experiences", experienceRoutes);
app.all("/api/together/generate",(req,res)=>handleTogether(req,res,process.env));

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Laib API is running!",
    status: "healthy",
  });
});

app.get("/api/ai/test", async (req, res) => {
  try {
    const result = await testGeminiConnection();

    res.json({
      success: true,
      model: result.model,
      response: result.text,
    });
  } catch (error) {
    console.error("AI Error:", error.message);

    res.status(503).json({
      success: false,
      message: "AI service is temporarily unavailable",
    });
  }
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`Laib API running at http://localhost:${PORT}`);
});