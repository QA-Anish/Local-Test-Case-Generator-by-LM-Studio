# Findings & Constraints

## Project Context
- **Goal**: Local Test Case Generator via Chat UI.
- **Engine**: LM Studio (User mentioned version 0.4.0).
- **Protocol**: BLAST.

## Technical Context
- **LM Studio API**: `http://localhost:1234/v1` (OpenAI Compatible).
- **Cross-Origin (CORS)**: Browsers might block requests to localhost:1234 directly. 
  - *Mitigation*: We might need a tiny Express proxy, OR user connects LM Studio with CORS enabled (if supported). 
  - *Current Plan*: Try direct Vite proxy or client call first.

## User Requirements
- "Proper template which we are going to store in our code".
- Interface: Chat UI.
- Input: User requirement text.
- Output: Generated Test Cases.
