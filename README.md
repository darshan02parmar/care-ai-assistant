## Ethical AI-Powered Routine Insight Engine for IoT Care Monitoring

### Overview

Prototype converts IoT activity logs into role-aware summaries with ethical safeguards and human-in-loop validation.

### Architecture

```
IoT Logs → Rule Analyzer → AI Insight → Role Filter → Alert State Machine
```

### Alert State Machine (NEW)

```
Detected (anomaly=true)
    ↓ /analyze
Pending (requires_validation=true)
    ↓ POST /alerts/validate {approved: true}
Validated → Notified (supervisor/family)
    ↓ {approved: false}
Dismissed
```

**Transitions:**

- **Detected → Pending**: Anomaly flagged in analysis.
- **Pending → Validated/Notified**: Supervisor approves → notify stakeholders.
- **Pending → Dismissed**: False positive, log for learning.

### Setup

```bash
npm install
npm start  # http://localhost:5000
```

### Endpoints

**POST /analyze**

```json
{ "logs": [...], "role": "caregiver" }
```

Response:

```json
{
  "role": "caregiver",
  "insight": {
    "summary": "...",
    "alert_reason": "...",
    "recommended_action": "...",
    "confidence": "Medium",
    "requires_validation": true
  }
}
```

**POST /alerts/validate**

```json
{ "alertId": "alert-123", "approved": true }
```

Response:

```json
{ "status": "Alert validated by supervisor" }
```

### Ethical Safeguards

- No diagnostics.
- Confidence + human oversight notes.
- Role-appropriate tone.

### Folder Structure

```
├── server.js
├── routes/ (analyzeRoute.js, alertRoute.js)
├── services/
├── utils/roleFilter.js
├── sample/logs.json
└── tests/
```
