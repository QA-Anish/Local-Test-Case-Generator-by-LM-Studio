
export interface TestCase {
    id: string;
    scenario: string;
    preconditions: string;
    steps: string;
    expectedResult: string;
    priority: "High" | "Medium" | "Low";
}

const LM_STUDIO_API_URL = "http://localhost:1234/v1/chat/completions";

const SYSTEM_PROMPT = `
You are an expert QA Automation Engineer.
Your task is to generate detailed test cases based on the user's requirement.
Return the response strictly as a JSON array of objects. Do not explain. Do not include markdown code block syntax (like \`\`\`json). Just the raw JSON array.

Structure per test case:
- id: string (e.g., TC001)
- scenario: string
- preconditions: string
- steps: string (numbered list)
- expectedResult: string
- priority: "High" | "Medium" | "Low"
`;

export async function generateTestCases(requirement: string): Promise<TestCase[]> {
    try {
        const response = await fetch(LM_STUDIO_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "local-model", // LM Studio often ignores this or use the loaded model
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    { role: "user", content: `Requirement: ${requirement}` }
                ],
                temperature: 0.7,
                max_tokens: 2000,
                stream: false
            }),
        });

        if (!response.ok) {
            throw new Error(`LM Studio API Error: ${response.statusText}`);
        }

        const data = await response.json();
        const content = data.choices[0]?.message?.content?.trim();

        if (!content) {
            throw new Error("Received empty response from LM Studio");
        }

        // Clean up potential markdown code blocks if the model ignores the instruction
        const cleanContent = content.replace(/```json/g, "").replace(/```/g, "").trim();

        try {
            const parsed: TestCase[] = JSON.parse(cleanContent);
            return parsed;
        } catch (parseError) {
            console.error("Failed to parse JSON:", cleanContent);
            throw new Error("Failed to parse generated test cases. View console for raw output.");
        }

    } catch (error) {
        console.error("Error generating test cases:", error);
        throw error;
    }
}
