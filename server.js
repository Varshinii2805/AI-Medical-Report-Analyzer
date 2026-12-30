const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const OpenAI = require("openai");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
    res.send("MediScan AI Backend is Running!");
});

app.post("/api/analyze", async (req, res) => {

    try {

        const { reportText } = req.body;

        if (!reportText || typeof reportText !== "string") {
            return res.status(400).json({
                error: "Please provide medical report text."
            });
        }

        if (reportText.length > 20000) {
            return res.status(400).json({
                error: "Report text is too long."
            });
        }

        const response = await client.responses.create({

            model: "gpt-6-luna",

            instructions: `
You are MediScan AI.

Analyze the complete medical laboratory report.

Always provide these sections:

1. Medical Report Summary

2. Test Results
Create a Markdown table:
| Test | Result | Interpretation |

3. Abnormal Values
Identify high, low and borderline results.

4. Possible Health Significance
Explain possible meanings without diagnosing diseases.

5. Diet and Nutrition Suggestions

THIS SECTION MUST ALWAYS BE INCLUDED.

Create a table:
| Nutrient | Food Suggestions | Why It Helps |

Suggest practical foods based on the report.

If no nutritional concern is identified,
provide general balanced-diet suggestions.

Consider medical conditions and dietary restrictions.
Do not recommend medicines or supplement dosages.

6. Medical Advice

IMPORTANT:
- Never invent reference ranges.
- Never diagnose diseases.
- Do not claim food can cure diseases.
- Mention when information is insufficient.
- This is educational information, not a diagnosis.
`,

            input: reportText

        });

        let analysis = response.output_text || "";

        // Ensure diet section is always available
        if (!/Diet and Nutrition Suggestions/i.test(analysis)) {

            analysis += `

## 5. Diet and Nutrition Suggestions

General balanced-diet suggestions:

| Nutrient | Food Suggestions | Why It Helps |
|---|---|---|
| Protein | Lentils, beans, eggs, milk | Supports normal body functions and tissue maintenance. |
| Iron | Spinach, beans, lentils | Provides dietary iron for normal red blood cell production. |
| Vitamin B12 | Milk, eggs, fortified foods | Supports normal blood cell and nerve function. |
| Vitamin C | Guava, oranges, amla | Supports iron absorption and normal immune function. |
| Folate | Green leafy vegetables, beans | Supports normal cell and blood formation. |

These are general food suggestions, not treatment for abnormal test results. Dietary needs depend on medical history and other conditions. Discuss abnormal results with a healthcare professional.
`;
        }

        res.json({
            success: true,
            analysis: analysis
        });

    }

    catch (error) {

        console.error("AI Analysis Error:", error);

        res.status(500).json({
            error: "Unable to analyze the report. Please try again."
        });

    }

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`MediScan AI server running on port ${PORT}`);
});