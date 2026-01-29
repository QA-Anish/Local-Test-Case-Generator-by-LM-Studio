# Project Constitution

## 1. Data Schemas

### Core Domain: Test Case
The "Payload" delivered to the user.
```typescript
interface TestCase {
  id: string;             // e.g., "TC_001"
  scenario: string;       // Short summary
  preconditions: string;  // Setup required
  steps: string;          // Executable steps
  expectedResult: string; // Success criteria
  priority: "High" | "Medium" | "Low";
}
```

### Prompt Template
The internal structure used to instruct LM Studio.
*Status: Draft (Waiting for user specific prompt)*
```text
System: You are an expert QA Engineer.
User Input: {{ requirement }}
Format Code: Return purely JSON/CSV as defined.
Structure: [ID, Scenario, Preconditions, Steps, Expected Result, Priority]
```

## 2. Behavioral Rules
- **Local Privacy**: All inference requests go strictly to `http://localhost:1234/v1` (or user defined port). No external calls.
- **Fail Gracefully**: If LM Studio is offline, show a clear error to the user in the Chat UI.
- **Template-Driven**: The system must inject the user's input into a "proper template" stored in the code before sending to the LLM.

## 3. Architectural Invariants
- **Frontend**: React/Vite (Simple Chat Interface).
- **Backend/Proxy**: Node.js (likely needed to handle CORS or API formatting if calling LM Studio directly from browser is blocked, otherwise direct client-side call if allowed). *Decision: Use Client-Side Direct if CORS allows, else simple Node proxy.*
- **Model**: Open Source Model hosted on LM Studio.
