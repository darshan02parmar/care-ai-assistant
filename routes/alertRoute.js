const express = require("express");
const router = express.Router();

// Mock database for Alert State Machine
const activeAlerts = new Map();

function generateAlertId() {
    return `alert-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
}

router.post("/validate", (req, res) => {
    const { alertId, approved } = req.body;

    if (alertId === undefined || typeof approved !== 'boolean') {
        return res.status(400).json({ error: "Requires 'alertId' (string) and 'approved' (boolean)." });
    }

    // Simulate state update
    if (approved) {
        activeAlerts.set(alertId, { status: "Validated", timestamp: new Date().toISOString() });
        res.json({
            status: "Alert validated by supervisor"
        });
    } else {
        activeAlerts.delete(alertId);
        res.json({
            status: "Alert dismissed by supervisor"
        });
    }
});

module.exports = router;
