async function generateInsight(prompt, analysis) {
  // SIMULATION-DRIVEN PROTOTYPING - Gemini API layer

  // Determine confidence based on severity
  let mockConfidence = "Low";
  if (analysis.inactivityCount >= 2 || analysis.unusualTiming) mockConfidence = "Medium";
  if (analysis.extendedInactivity || analysis.missedMeal) mockConfidence = "High";

  let alertReason = "None. Routine appears normal.";
  if (analysis.anomaly) alertReason = "Multiple inactivity or unusual signals may indicate deviation from expected routine.";

  let summary = "Routine summary: Activity patterns fall within expected normal ranges.";
  if (analysis.extendedInactivity) summary = "Routine summary: Extended afternoon/morning inactivity detected compared to normal baseline.";
  else if (analysis.unusualTiming) summary = "Routine summary: Unusual night-time activity documented.";

  let recommendedAction = "Routine monitoring continued.";
  if (analysis.anomaly) recommendedAction = "Caregiver check-in recommended within next 30 minutes.";

  // Updated mock with new field
  return JSON.stringify({
    caregiver: `Alert reason: ${alertReason}\nRecommended action: ${recommendedAction}`,
    supervisor: `Routine review. Flags: ${analysis.anomaly ? 'Anomaly' : 'Normal'}.`,
    family: "Routine summary available. A caregiver is reviewing the log for peace of mind.",
    confidence: mockConfidence,
    summary,
    alert_reason: alertReason,
    recommended_action: recommendedAction
  });
}

module.exports = { generateInsight };
