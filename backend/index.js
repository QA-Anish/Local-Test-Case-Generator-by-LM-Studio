const express = require('express');
const cors = require('cors');
// Ye path aapke project structure ke hisaab se hai
const { generateTestCases } = require('../tools/generate_test_cases');

const app = express();
app.use(cors());
app.use(express.json());

// API Endpoint
app.post('/api/generate', async (req, res) => {
    const { requirement } = req.body;
    try {
        console.log("Generating for:", requirement);
        const result = await generateTestCases(requirement);
        res.json({ success: true, data: result });
    } catch (error) {
        console.error("Backend Error:", error);
        res.status(500).json({ success: false, error: "AI logic fail ho gayi!" });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`✅ Backend server running on http://localhost:${PORT}`);
});