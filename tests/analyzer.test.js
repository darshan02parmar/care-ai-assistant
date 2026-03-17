const { analyzeRoutine } = require("../services/analyzer");

describe("Routine Analyzer", () => {
  it("should detect no anomalies for a normal routine", () => {
    const logs = [
      { time: "08:00", event: "woke_up" },
      { time: "09:00", event: "meal_eaten" },
      { time: "10:00", event: "activity" }
    ];
    const result = analyzeRoutine(logs);
    expect(result.anomaly).toBe(false);
    expect(result.inactivityCount).toBe(0);
    expect(result.extendedInactivity).toBe(false);
    expect(result.missedMeal).toBe(false);
    expect(result.unusualTiming).toBe(false);
  });

  it("should detect extended inactivity", () => {
    const logs = [
      { time: "10:00", event: "no_activity" },
      { time: "11:00", event: "no_activity" },
      { time: "12:00", event: "no_activity" }
    ];
    const result = analyzeRoutine(logs);
    expect(result.anomaly).toBe(true);
    expect(result.inactivityCount).toBe(3);
    expect(result.extendedInactivity).toBe(true);
  });

  it("should detect missed meal", () => {
    const logs = [
      { time: "12:00", event: "meal_missed" }
    ];
    const result = analyzeRoutine(logs);
    expect(result.anomaly).toBe(true);
    expect(result.missedMeal).toBe(true);
  });

  it("should detect unusual timing", () => {
    const logs = [
      { time: "03:00", event: "wandering" }
    ];
    const result = analyzeRoutine(logs);
    expect(result.anomaly).toBe(true);
    expect(result.unusualTiming).toBe(true);
  });
  
  it("should ignore no_activity during unusual timing hours", () => {
    const logs = [
      { time: "03:00", event: "no_activity" }
    ];
    const result = analyzeRoutine(logs);
    expect(result.unusualTiming).toBe(false);
  });
});
