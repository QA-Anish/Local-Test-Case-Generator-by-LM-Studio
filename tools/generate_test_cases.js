/**
 * TOOL: generate_test_cases.js
 * * Description:
 * Connects to LM Studio to generate test cases based on an input requirement.
 * Adheres to SOP-101 with enhanced JSON sanitization.
 */

const http = require('http');

const LM_STUDIO_API_URL = {
    hostname: 'localhost',
    port: 1234,
    path: '/v1/chat/completions',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    }
};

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

function generateTestCases(requirement) {
    return new Promise((resolve, reject) => {
        if (!requirement) {
            return reject(new Error("Requirement cannot be empty"));
        }

        const payload = JSON.stringify({
            model: "llama-3-groq-8b-tool-use:3",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `Requirement: ${requirement}` }
            ],
            temperature: 0.7,
            stream: false
        });

        const req = http.request(LM_STUDIO_API_URL, (res) => {
            let data = '';

            res.on('data', (chunk) => {
                data += chunk;
            });

            res.on('end', () => {
                if (res.statusCode !== 200) {
                    return reject(new Error(`API Error: ${res.statusCode} - ${res.statusMessage}`));
                }

                try {
                    const parsed = JSON.parse(data);
                    let content = parsed.choices[0]?.message?.content || "";

                    // --- STEP 1: robust JSON Array extraction ---
                    const start = content.indexOf('[');
                    const end = content.lastIndexOf(']');

                    if (start === -1 || end === -1) {
                        throw new Error("No JSON array found in response");
                    }

                    let cleanContent = content.substring(start, end + 1);

                    // --- STEP 2: Final Parsing ---
                    const testCases = JSON.parse(cleanContent);
                    resolve(testCases);
                } catch (e) {
                    // Agar abhi bhi fail ho, toh console mein raw data dikhayega taaki hum debug kar sakein
                    console.error("--- PARSING ERROR DEBUG ---");
                    console.error("Raw Content from AI:", data);
                    reject(new Error(`Parsing Error: ${e.message}`));
                }
            });
        });

        req.on('error', (e) => {
            reject(new Error(`Connection Refused. Is LM Studio running? (${e.message})`));
        });

        req.write(payload);
        req.end();
    });
}

// CLI Execution Wrapper
if (require.main === module) {
    const args = process.argv.slice(2);
    const requirement = args.join(" ");

    if (!requirement) {
        console.error("Please provide a requirement string.");
        process.exit(1);
    }

    console.log(`Generating test cases for: "${requirement}"...`);

    generateTestCases(requirement)
        .then(cases => {
            console.log(JSON.stringify(cases, null, 2));
        })
        .catch(err => {
            console.error("❌ Error:", err.message);
            process.exit(1);
        });
}

module.exports = { generateTestCases };