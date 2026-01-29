# SOP 101: Test Case Generation Workflow

## **Goal**
Receive a user requirement string and produce a structured list of test cases in JSON format using a local LLM.

## **Inputs**
- `requirement`: String (User's raw input description)
- `model`: String (Optional, defaults to LM Studio loaded model)

## **Logic Flow**
1. **Validate Input**: Ensure `requirement` is not empty.
2. **Inject Prompt**: Wrap the requirement into the defined system prompt template.
3. **Call LM Studio API**:
    - Endpoint: `POST http://localhost:1234/v1/chat/completions`
    - Parameters: `temperature=0.7`, `stream=false`
    - Format: Ask for **JSON Array** specifically.
4. **Clean Response**:
    - Strip markdown code blocks (```json ... ```).
    - Trim whitespace.
5. **Parse JSON**: Attempt to parse the cleaned string into a JS Object.
    - *Fallback*: If parsing fails, return a "Raw Text" error object so the user can see what happened.
6. **Return**: Array of `TestCase` objects.

## **Edge Cases**
- **LM Studio Offline**: Catch fetch error -> Return user-friendly "Connection Failed" message.
- **Model Hallucination**: Model returns text instead of JSON -> Regex extractor or fallback to displaying raw text.
- **Empty Requirement**: Return empty array immediately.
