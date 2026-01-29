# Local Test Case Generator by LM Studio

A privacy-focused, local AI-powered test case generator that runs offline using **LM Studio** and a local LLM. This tool generates structured test cases (CSV/JSON) based on user requirements without sending data to the cloud.

---

## 🏗️ Architecture

The system follows a simple client-server architecture with a local inference engine.

```mermaid
graph TD
    User[User] -->|Inputs Requirement| Frontend[Frontend (React/Vite)]
    Frontend -->|POST /api/generate| Backend[Backend (Node.js/Express)]
    
    subgraph Local Environment
        Backend -->|JSON Payload| LM_Studio[LM Studio Server]
        LM_Studio -->|Inference (Llama/Mistral)| LM_Studio
        LM_Studio -->|Test Cases (JSON)| Backend
    end
    
    Backend -->|Formatted Data| Frontend
    Frontend -->|Displays Table| User
```

### Components
1. **Frontend**: React + Vite + TailwindCSS. Provides a chat-like interface for inputting requirements and displaying generated test cases.
2. **Backend**: Node.js + Express. Acts as a middleware to format requests, handle CORS, and ensure the LLM output is strictly sanitized JSON.
3. **AI Engine**: LM Studio (running locally on port `1234`). It serves an open-source model (e.g., Llama 3, Mistral) via an OpenAI-compatible API.

---

## 🚀 Features
- **100% Local & Private**: No data leaves your machine.
- **structured Output**: Generates test cases with ID, Scenario, Preconditions, Steps, Expected Result, and Priority.
- **Customizable**: Works with any model loaded in LM Studio that supports tool usage or structured output.
- **Modern UI**: Clean, dark-mode interface built with React.

---

## 📋 Prerequisites

1. **Node.js**: [Download Here](https://nodejs.org/) (v16 or higher).
2. **LM Studio**: [Download Here](https://lmstudio.ai/).
3. **An LLM Model**: Download a model inside LM Studio (Recommended: `Llama-3-8B-Instruct` or `Mistral-7B`).

---

## 🛠️ Installation & Setup

### 1. Configure LM Studio
1. Open LM Studio.
2. Go to the **Local Server** tab (double-arrow icon).
3. Select a loaded model from the top dropdown.
4. **Start the Server**.
5. Ensure the **Server Port** is set to `1234` (default).

### 2. Setup the Repository
```bash
git clone https://github.com/QA-Anish/Local-Test-Case-Generator-by-LM-Studio.git
cd Local-Test-Case-Generator-by-LM-Studio
```

### 3. Install Dependencies
**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd ../web
npm install
```

---

## ▶️ Usage

### Step 1: Start the Backend
Open a terminal in the `backend` folder:
```bash
node index.js
# Should say: ✅ Backend server running on http://localhost:5000
```

### Step 2: Start the Frontend
Open another terminal in the `web` folder:
```bash
npm run dev
# Open the URL shown (usually http://localhost:5173)
```

### Step 3: Generate Test Cases
1. Open the web app in your browser.
2. Type a requirement (e.g., *"Login page with username and password"*).
3. Click **Generate**.
4. The AI will create detailed test cases in a table format.

---

## 📂 Project Structure
```
├── backend/            # Express server & AI integration logic
│   ├── index.js        # API Entry point
│   └── tools/          # Helper scripts for LM Studio API
├── web/                # React Frontend
│   ├── src/            # UI Components & Logic
│   └── public/         # Static assets
└── gemini.md           # Project Constitution & Rules
```
