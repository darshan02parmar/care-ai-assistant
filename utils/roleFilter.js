function filterByRole(role, aiText, analysis) {
  // Parse the structured AI JSON response
  let aiInsights;
  try {
    aiInsights = JSON.parse(aiText);
  } catch (e) {
    // Fallback if AI didn't return valid JSON
    aiInsights = {
      caregiver: "Error parsing AI insight.",
      supervisor: "Error parsing AI insight.",
      family: "Error parsing AI insight.",
      confidence: "unknown",
      summary: "Error generating summary.",
      alert_reason: "Parse error",
      recommended_action: "Check logs manually."
    };
  }

  const requires_validation = analysis.anomaly;

  // Role-specific tailored content logic preserved but structured
  let statusLabel = requires_validation ? "Pending validation" : "Info only";
  let confidenceLevel = aiInsights.confidence || "unknown";

  // New clean API contract schema
  return {
    role,
    insight: {
      summary: aiInsights.summary || "Routine summary generated.",
      alert_reason: aiInsights.alert_reason || "None detected.",
      recommended_action: aiInsights.recommended_action || (requires_validation ? "Caregiver check-in suggested." : "Routine monitoring continued."),
      confidence: confidenceLevel,
      requires_validation
    }
  };
}

module.exports = { filterByRole };
