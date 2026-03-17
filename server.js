require("dotenv").config();
console.log("Loaded API Key:", process.env.GEMINI_API_KEY);

const express = require("express");
const cors = require("cors");

const analyzeRoute = require("./routes/analyzeRoute");
const alertRoute = require("./routes/alertRoute");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/analyze", analyzeRoute);
app.use("/alerts", alertRoute);

app.get("/", (_req, res) => {
  res.json({
    status: "ok",
    message: "Ethical AI-Powered Routine Insight Engine for IoT Care Monitoring",
  });
});

app.listen(PORT, () => {
  console.log(`Care AI Assistant running on port ${PORT}`);
});

