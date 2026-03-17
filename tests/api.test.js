const request = require("supertest");
const express = require("express");
const analyzeRoute = require("../routes/analyzeRoute");
const alertRoute = require("../routes/alertRoute");

const app = express();
app.use(express.json());
app.use("/analyze", analyzeRoute);
app.use("/alerts", alertRoute);

describe("POST /analyze", () => {
  it("should process normal logs and return a response for caregiver", async () => {
    const res = await request(app)
      .post("/analyze")
      .send({
        logs: [{ time: "08:00", event: "woke_up" }],
        role: "caregiver",
      });

    expect(res.statusCode).toEqual(200);
    expect(res.body.requires_validation).toBe(false);
    expect(res.body.confidence).toBeDefined();
    expect(res.body.summary).toContain("Routine summary");
    expect(res.body.role_specific_insight).toContain("Status: Info only");
  });

  it("should process anomalous logs and require validation", async () => {
    const res = await request(app)
      .post("/analyze")
      .send({
        logs: [{ time: "12:00", event: "meal_missed" }],
        role: "family",
      });

    expect(res.statusCode).toEqual(200);
    expect(res.body.requires_validation).toBe(true);
    expect(res.body.role_specific_insight).toContain("Status: Pending validation"); 
  });
  
  it("should return 400 if logs is missing", async () => {
      const res = await request(app)
        .post("/analyze")
        .send({});
      expect(res.statusCode).toEqual(400);
  });
});

describe("POST /alerts/validate", () => {
    it("should process state machine transition to Approved", async () => {
        const res = await request(app)
          .post("/alerts/validate")
          .send({
            alertId: "alert-101",
            action: "Approve"
          });
        expect(res.statusCode).toEqual(200);
        expect(res.body.currentState).toBe("Approved");
        expect(res.body.notified).toContain("Supervisor");
    });

    it("should process state machine transition to Ignore", async () => {
        const res = await request(app)
          .post("/alerts/validate")
          .send({
            action: "Ignore"
          });
        expect(res.statusCode).toEqual(200);
        expect(res.body.currentState).toBe("Ignore");
    });
});
