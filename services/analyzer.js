function analyzeRoutine(logs) {
  let inactivityCount = 0;
  let maxConsecutiveInactivity = 0;
  let currentConsecutiveInactivity = 0;
  let missedMeal = false;
  let unusualTiming = false;

  logs.forEach((log) => {
    // Check for inactivity
    if (log.event === "no_activity") {
      inactivityCount += 1;
      currentConsecutiveInactivity += 1;
      if (currentConsecutiveInactivity > maxConsecutiveInactivity) {
        maxConsecutiveInactivity = currentConsecutiveInactivity;
      }
    } else {
      currentConsecutiveInactivity = 0;
    }

    // Check for missed meal
    if (log.event === "meal_missed") missedMeal = true;
    
    // Check for unusual timing (e.g., between 22:00 and 05:00)
    if (log.time) {
      const [hours] = log.time.split(":").map(Number);
      if (hours >= 22 || hours < 5) {
        // Exclude 'no_activity' from unusual timing during the night
        if (log.event !== 'no_activity') {
            unusualTiming = true;
        }
      }
    }
  });

  const extendedInactivity = maxConsecutiveInactivity >= 3;
  
  return {
    anomaly: extendedInactivity || missedMeal || unusualTiming,
    inactivityCount,
    extendedInactivity,
    missedMeal,
    unusualTiming
  };
}

module.exports = { analyzeRoutine };

