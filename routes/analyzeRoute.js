const express = require("express");
const router = express.Router();

const { analyzeRoutine } = require("../services/analyzer");
const { buildEthicalPrompt } = require("../services/promptService");
const { generateInsight } = require("../services/geminiService");
const { filterByRole } = require("../utils/roleFilter");

router.post("/", async (req, res) => {
  try {
    const { logs, role = "caregiver", approvalStatus } = req.body || {};

    if (!Array.isArray(logs)) {
      return res
        .status(400)
        .json({ error: "Invalid payload: 'logs' must be an array." });
    }

    const analysis = analyzeRoutine(logs);
    const prompt = buildEthicalPrompt(logs, analysis);

    let aiResponse;
    try {
      console.log("Calling Mock Gemini...");
      // Pass analysis into the mock generator to allow it to build realistic output
      aiResponse = await generateInsight(prompt, analysis); 
      console.log("Mock Gemini responded");
    } catch (aiError) {
      console.log("Gemini Error:", aiError);
      console.error("Gemini generateInsight error (using fallback):", aiError.message || aiError);
      aiResponse = JSON.stringify({
        caregiver: `AI interpretation is temporarily unavailable. Rule-based summary: Inactivity count: ${analysis.inactivityCount}, Extended inactivity: ${analysis.extendedInactivity}, Missed meal: ${analysis.missedMeal}, Unusual timing: ${analysis.unusualTiming}. Consider a brief caregiver check-in. This is not a medical or diagnostic conclusion.`,
        supervisor: `AI unavailable. Rule-based summary - Anomaly detected: ${analysis.anomaly}.`,
        family: "Routine summary temporarily unavailable. A caregiver will review the active logs.",
        confidence: "Low",
        summary: "Fallback Rule-Based Summary",
        alert_reason: "AI Service Offline"
      });
    }

    // Role filtering still applies to format a readable string if the client wants it
    // Remove legacy filtered string (now filterByRole returns full structured response)
    
    // Parse the inner JSON for the strict structural root response
    const parsedData = JSON.parse(aiResponse);

    // New structured response
    const structuredInsight = filterByRole(role, aiResponse, analysis);
    
    res.json(structuredInsight);
  } catch (e) {
    console.error("Error in /analyze:", e);
    res
      .status(500)
      .json({ error: e && e.message ? e.message : String(e) || "Internal server error" });
  }
});

module.exports = router;

